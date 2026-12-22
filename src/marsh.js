import { mix, part, smooth } from "./flocks";

const art = (name) => `${import.meta.env.BASE_URL}art/${name}.webp`;

// The marsh, painted on the day's one canvas, the size of the screen. As pictures of their own, its layers (each far
// larger than the screen, scaled and faded as you scroll) took more memory than a graphics card gives a page, and
// Chrome left dark blocks where it ran out.
const names = ["sky-dawn", "sky-day", "sky-dusk", "far-day", "far-dusk", "near-day", "near-dusk", "reeds-day", "reeds-dusk"];

export function marshPainter() {
  const pictures = {};
  let asked = false;

  function load() {
    if (asked) return;
    asked = true;
    for (const name of names) {
      const img = new Image();
      img.src = art(name);
      // As a bitmap it's decoded once, here, and not again while you scroll.
      img.decode().then(() => (window.createImageBitmap ? createImageBitmap(img) : img)).then((picture) => { pictures[name] = picture; }, () => {});
    }
  }

  // The layers fill a 16:9 frame that always covers the screen and stands on its bottom edge. `top` is where a layer
  // starts in the frame, `x` and `y` the point it grows from, `down` how far it moves (a share of its own height).
  function layer(ctx, width, height, name, alpha, { top, x = 0.5, y, scale, inside = 0, down = 0 }) {
    const picture = pictures[name];
    if (!picture || alpha <= 0) return;
    const w = Math.max(width, (height * 16) / 9);
    const h = (w * picture.height) / picture.width;
    const frame = (w * 9) / 16;
    const from = height - frame + (top === undefined ? frame - h : frame * top);
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.drawImage(picture, (width - w) / 2 + x * w * (1 - scale), from + y * h + (inside - y) * h * scale + down * h, w * scale, h * scale);
    ctx.globalAlpha = 1;
  }

  /** A pair of layers, one fading in over the other; what's fully covered isn't painted. */
  function fade(ctx, width, height, under, over, share, place) {
    if (share < 1 || !pictures[over]) layer(ctx, width, height, under, 1, place);
    layer(ctx, width, height, over, share, place);
  }

  return {
    load,
    /** Everything behind the birds. */
    behind(ctx, width, height, p) {
      const noon = smooth(part(p, 0.22, 0.4));
      const dusk = smooth(part(p, 0.62, 0.82));
      const sky = { top: 0, y: 0.5, scale: 1.04 + p * 0.1, inside: -p * 0.02 };
      if (dusk < 1) fade(ctx, width, height, "sky-dawn", "sky-day", noon, sky);
      layer(ctx, width, height, "sky-dusk", dusk, sky);
      fade(ctx, width, height, "far-day", "far-dusk", dusk, { top: 0.5067, y: 0.3, scale: 1 + p * 0.16 });
      fade(ctx, width, height, "near-day", "near-dusk", dusk, { top: 0.5296, x: 0.52, y: 0.26, scale: 1 + p * 0.42 });
    },
    /** The reeds in front of them, and the night. */
    before(ctx, width, height, p) {
      const dusk = smooth(part(p, 0.62, 0.82));
      fade(ctx, width, height, "reeds-day", "reeds-dusk", dusk, { y: 0.78, scale: 1.02 + p * 0.75, down: p * 0.16 });
      const night = mix(0, 0.42, smooth(part(p, 0.86, 0.97)));
      if (night) {
        ctx.fillStyle = `rgba(13, 11, 34, ${night})`;
        ctx.fillRect(0, 0, width, height);
      }
    },
  };
}
