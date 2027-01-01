// The starlings, drawn on canvas: the specks on the paper that rise as a flock, take the shape of a voice and land as a
// typed line; and the ones in the footer that settle into stars. Everything here
// only draws a moment (`progress`, 0 to 1, and `time`, in seconds); motion.js says when.

export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
/** How far `x` is through [a, b], from 0 to 1. */
export const part = (x, a, b) => clamp((x - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);
export const mix = (a, b, t) => a + (b - a) * t;

const FONT = '"Host Grotesk", "Helvetica Neue", Arial, sans-serif';
const FULL = Math.PI * 2;

// The same numbers every time, so a flock looks the same on every visit.
function random(seed) {
  let a = seed * 9301 + 49297;
  return () => (a = (a * 1664525 + 1013904223) % 4294967296) / 4294967296;
}

function birds(count, seed) {
  const r = random(seed);
  return Array.from({ length: count }, () => ({ u: r(), v: r(), jitter: r() * 2 - 1, x: r(), y: r(), delay: r(), size: r() }));
}

// Where a bird is in a turning flock: a ribbon that folds over itself, centred on (cx, cy).
function wheel(bird, time, cx, cy, width, height) {
  const angle = bird.u * FULL + 0.5 * Math.sin(time * 0.31);
  const reach = bird.v ** 0.6;
  const x = Math.cos(angle) * reach;
  const y = Math.sin(angle) * reach;
  const fold = 0.5 + 0.5 * Math.sin(x * 2.1 + time * 0.47);
  return [
    cx + x * width * (1 + 0.18 * Math.sin(time * 0.37)) + y * height * 0.55,
    cy + y * height * (0.22 + 0.78 * fold) + Math.sin(x * 2.7 + time * 0.55) * height * 0.52 + bird.jitter * 7,
  ];
}

function dot(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, FULL);
  ctx.fill();
}

/** Sizes a canvas to its box, sharp on dense screens: [context, width, height]. */
export function fit(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  const density = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * density;
  canvas.height = height * density;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(density, 0, 0, density, 0, 0);
  return [ctx, width, height];
}

const LINE = "Let’s meet at 6.";
// What's said on the way to it: [words, from, to (across the voice), dropped]
const SAID = [["um,", 0, 0.12, true], ["let’s meet at", 0.16, 0.52, false], ["5,", 0.55, 0.62, true], ["no,", 0.68, 0.77, true], ["6", 0.83, 0.93, false]];

/** The hero's flock. `box` is the element whose padding the typed line keeps to. */
export function voiceFlock(canvas, box) {
  let ctx, width, height, flock, left, across, type, baseline;

  function size() {
    [ctx, width, height] = fit(canvas);
    const style = getComputedStyle(box);
    left = parseFloat(style.paddingLeft);
    across = width - left - parseFloat(style.paddingRight);
    type = Math.min(across / 6.7, height * 0.24, 170);
    baseline = height * 0.62;
    flock = birds(width < 700 ? 900 : 1900, 5);

    // The voice: each bird in a column, the columns as tall as the words are loud.
    for (const b of flock) {
      const word = SAID.find(([, from, to]) => b.x >= from - 0.02 && b.x <= to + 0.02);
      b.dropped = Boolean(word?.[3]);
      b.loud = word
        ? Math.sin(Math.PI * clamp((b.x - word[1] + 0.02) / (word[2] - word[1] + 0.04))) ** 0.6 * (0.45 + 0.55 * Math.abs(Math.sin(b.x * 61) * Math.cos(b.x * 23)))
        : 0.04;
      b.voiceX = left + (Math.round(b.x * 110) / 110) * across * 0.96;
    }

    // The line: where its ink is, shared out among the birds that stay, left to right.
    const page = document.createElement("canvas");
    page.width = Math.max(1, Math.floor(width));
    page.height = Math.max(1, Math.floor(type * 1.5));
    const pen = page.getContext("2d", { willReadFrequently: true });
    write(pen, left, type * 1.05);
    const { data } = pen.getImageData(0, 0, page.width, page.height);
    const ink = [];
    for (let y = 0; y < page.height; y += 2) {
      for (let x = 0; x < page.width; x += 2) if (data[(y * page.width + x) * 4 + 3] > 120) ink.push([x, y]);
    }
    const r = random(11);
    for (let i = ink.length - 1; i > 0; i -= 1) {
      const k = Math.floor(r() * (i + 1));
      [ink[i], ink[k]] = [ink[k], ink[i]];
    }
    const staying = flock.filter((b) => !b.dropped).sort((a, b) => a.x - b.x);
    const places = ink.slice(0, staying.length).sort((a, b) => a[0] - b[0]);
    staying.forEach((b, i) => {
      const [x, y] = places[i % places.length] ?? [left, 0];
      b.lineX = x;
      b.lineY = baseline - type * 1.05 + y;
    });
  }

  /** Writes the line, and says how wide it is. */
  function write(pen, x, y) {
    pen.font = `500 ${type}px ${FONT}`;
    pen.letterSpacing = `${-type * 0.04}px`;
    pen.fillText(LINE, x, y);
    const w = pen.measureText(LINE).width;
    pen.letterSpacing = "0px";
    return w;
  }

  /** `lift`: how far the hero has scrolled away. `progress`: how far through the pinned story. */
  function draw(lift, progress, time, blink = true) {
    ctx.clearRect(0, 0, width, height);
    const gather = smooth(part(progress, 0, 0.17));
    const speak = part(progress, 0.29, 0.45);
    const drop = part(progress, 0.55, 0.68);
    const land = part(progress, 0.66, 0.83);
    const typed = smooth(part(progress, 0.86, 0.93));
    const voiceY = baseline - type * 0.32;

    for (const b of flock) {
      // At rest, only a few specks show; the rest appear as they join the flock.
      let x = b.x * width;
      let y = (((b.y * 1.2 - lift * (0.05 + b.delay * 0.35)) % 1.2) + 1.2) % 1.2 * height - 0.1 * height;
      let r = 0.7 + b.size * b.size * 1.5;
      let alpha = b.size < 0.05 ? 0.34 : b.size < 0.14 ? 0.3 * smooth(lift) : 0;
      let colour = "23, 22, 20";

      const joined = smooth(clamp(gather * 1.5 - b.delay * 0.5));
      if (joined > 0) {
        const [fx, fy] = wheel(b, time, width * 0.6, height * 0.56, Math.min(width * 0.3, 430), height * 0.17);
        x = mix(x, fx, joined);
        y = mix(y, fy, joined);
        r = mix(r, 1 + b.size * 1.1, joined);
        alpha = mix(alpha, 0.85, joined);
      }
      const voiced = smooth(clamp(speak * 1.6 - b.delay * 0.6));
      if (voiced > 0) {
        x = mix(x, b.voiceX, voiced);
        y = mix(y, voiceY + b.jitter * b.loud * height * 0.17 * (1 + 0.16 * Math.sin(time * 3.2 + b.x * 40)), voiced) - Math.sin(voiced * Math.PI) * 40 * b.delay;
        r = mix(r, 1.45, voiced);
      }
      if (b.dropped && voiced > 0.5) {
        const fallen = clamp(drop * 1.5 - b.delay * 0.5);
        if (progress > 0.49) colour = "226, 85, 74";
        x += fallen * b.jitter * 50;
        y += fallen * fallen * height * 0.55;
        alpha *= 1 - fallen;
      } else if (!b.dropped) {
        const landed = smooth(clamp(land * 1.5 - b.delay * 0.5));
        x = mix(x, b.lineX, landed);
        y = mix(y, b.lineY, landed) - Math.sin(landed * Math.PI) * 34 * b.delay;
        r = mix(r, Math.max(1.2, type / 92), landed);
        alpha = mix(alpha, 0.95, landed) * (1 - typed);
      }
      if (alpha < 0.02) continue;
      ctx.fillStyle = `rgba(${colour}, ${alpha})`;
      dot(ctx, x, y, r);
    }

    // The words under the voice.
    const words = smooth(part(progress, 0.42, 0.48)) * (1 - smooth(part(progress, 0.64, 0.7)));
    if (words > 0) {
      ctx.font = `400 ${width < 700 ? 14 : 18}px ${FONT}`;
      ctx.textAlign = "center";
      for (const [text, from, to, dropped] of SAID) {
        const fallen = dropped ? drop : 0;
        ctx.fillStyle = dropped && progress > 0.49 ? `rgba(178, 56, 44, ${words * (1 - fallen)})` : `rgba(23, 22, 20, ${words})`;
        ctx.fillText(text, left + ((from + to) / 2) * across * 0.96, voiceY + height * 0.2 + fallen * fallen * 120);
      }
      ctx.textAlign = "left";
    }

    // The line, typed, and the cursor after it.
    if (typed > 0) {
      ctx.fillStyle = `rgba(23, 22, 20, ${typed})`;
      const end = left + write(ctx, left, baseline) + type * 0.05;
      if (!blink || (time * 1.1) % 1 < 0.6) {
        ctx.fillStyle = "#ff6f61";
        ctx.fillRect(end, baseline - type * 0.78, Math.max(3, type * 0.035), type * 0.98);
      }
    }
  }

  size();
  return { size, draw };
}

/** The footer's flock, which settles into stars. */
export function starFlock(canvas) {
  const flock = birds(420, 13);
  let ctx, width, height;
  const size = () => { [ctx, width, height] = fit(canvas); };
  function draw(progress, time) {
    ctx.clearRect(0, 0, width, height);
    const settle = smooth(part(progress, 0.25, 0.95));
    for (const b of flock) {
      const still = smooth(clamp(settle * 1.5 - b.delay * 0.5));
      const [fx, fy] = wheel(b, time, width * 0.55, height * 0.3, Math.min(width * 0.24, 330), height * 0.09);
      const twinkle = still > 0.9 ? 0.75 + 0.25 * Math.sin(time * 2 + b.u * 40) : 1;
      ctx.fillStyle = `rgba(255, 250, 240, ${mix(0.95, 0.35 + 0.6 * b.size, still) * twinkle})`;
      dot(ctx, mix(fx, b.x * width, still), mix(fy, b.y ** 1.3 * height * 0.56, still), 0.7 + b.size * 1.1);
    }
  }
  size();
  return { size, draw };
}

// The flock over the marsh at dusk. Each bird has its place along the ribbon they fly in, across it, and its own small
// differences, the same on every visit.
export function duskFlock(canvas) {
  const flock = birds(200, 41).map((b, i) => ({ u: b.x, v: b.y * 2 - 1, n: b.u, z: ((i * 0.618) % 1) * 2 - 1, k: 0.6 + b.size * 0.8 }));
  let ctx, width, height;
  const size = () => { [ctx, width, height] = fit(canvas); };
  function draw(time) {
    const scale = Math.min(1.25, Math.max(0.62, width / 1440)), long = 760 * scale, deep = 92 * scale;
    const cx = width * (width < 700 ? 0.6 : 0.68), cy = height * (width < 700 ? 0.6 : 0.34);
    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    for (const b of flock) {
      const u = (b.u + time * 0.014 * b.k) % 1, turn = time * 0.42 + u * 5.4;
      const across = (b.v * Math.cos(turn) + b.z * 0.55 * Math.sin(turn)) * deep * Math.sin(Math.PI * u) ** 0.72;
      const x = cx + (u - 0.5) * long + 20 * Math.sin(time * 0.8 + b.n * 9), y = cy + 52 * scale * Math.sin(u * 6.6 + time * 0.5) + across;
      const s = (2.4 + 3 * b.n) * Math.max(0.8, scale), flap = (0.25 + 0.55 * Math.sin(time * 7.5 + b.n * 60)) * s;
      ctx.moveTo(x - s * 1.6, y - flap);
      ctx.lineTo(x, y);
      ctx.lineTo(x + s * 1.6, y - flap * 0.85);
    }
    ctx.lineWidth = 1.9;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = "#1d1430";
    ctx.stroke();
  }
  size();
  return { size, draw };
}
