import { useEffect, useState } from "react";
import { clamp, duskFlock, mix, part, smooth, starFlock, voiceFlock } from "./flocks";

// All the scroll motion on the site. The components only draw what's there; this moves it, once a frame, while it's on
// screen. index.html puts "moving" on <html> before the page is drawn, unless the visitor asked for less motion (or has
// no JavaScript): then nothing is pinned, every scene is laid out in full, and each flock is drawn once.

/** How far a pinned section has scrolled, from 0 (just pinned) to 1 (about to let go). */
const pinned = (el) => {
  const { top, height } = el.getBoundingClientRect();
  return -top / Math.max(1, height - window.innerHeight);
};
const onScreen = ({ top, bottom }) => top < window.innerHeight && bottom > 0;

/** Fetches each painting well before its place is on the screen. loading="lazy" does that by itself, except inside another
 * page's frame: there it waits until the place can be seen, and the painting pops in while you scroll. */
function usePaintingsAhead() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    // `root: document`, and not left out: in a frame, a margin only counts around the frame's own page.
    const near = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) { target.loading = "eager"; near.unobserve(target); }
    }, { root: document, rootMargin: "250% 0px" });
    const watch = () => document.querySelectorAll('.world img[loading="lazy"]').forEach((img) => near.observe(img));
    if (document.readyState === "complete") watch(); else window.addEventListener("load", watch, { once: true });
    return () => { window.removeEventListener("load", watch); near.disconnect(); };
  }, []);
}

/** Runs every page's motion. */
export function usePageMotion() {
  usePaintingsAhead();
  useEffect(() => {
    const root = document.documentElement;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];

    const bar = $(".bar");
    const line = $(".progress");
    const flight = $(".flight");
    const voice = $(".voice");
    const skies = $$(".on-marsh");
    const footer = $(".foot");
    const dusk = $(".at-dusk");
    const sections = $$(".sec");
    const grows = $$("[data-grow]");

    let still = query.matches;
    let flocks = {};
    let frame = 0;
    let gone = false;
    let width = window.innerWidth;
    let was = window.scrollY;
    let read = "";

    const tick = (now) => {
      const vh = window.innerHeight;
      const time = still ? 8 : now / 1000;
      const scrolled = window.scrollY;
      // Written on the line itself: a number on <html> would have the whole page styled again on every frame.
      const along = clamp(scrolled / Math.max(1, root.scrollHeight - vh)).toFixed(4);
      if (line && along !== read) { read = along; line.style.transform = `scaleX(${along})`; }

      // On a phone the bar gets out of the way going down the page, and comes back going up.
      if (Math.abs(scrolled - was) > 6) { bar.classList.toggle("tucked", scrolled > was && scrolled > 240); was = scrolled; }

      if (flight && onScreen(flight.getBoundingClientRect())) {
        flocks.voice?.draw(clamp(1 - voice.getBoundingClientRect().top / vh), still ? 0.95 : clamp(pinned(voice)), time, !still);
        if (!still) {
          const p = pinned(voice);
          voice.dataset.step = p < 0.3 ? 0 : p < 0.52 ? 1 : p < 0.76 ? 2 : 3;
        }
      }

      for (const el of sections) {
        const box = el.getBoundingClientRect();
        if (onScreen(box)) el.style.setProperty("--drawn", still ? 1 : smooth(part(vh - box.top, vh * 0.02, vh * 0.55)).toFixed(4));
      }
      for (const el of grows) {
        const box = el.getBoundingClientRect();
        if (onScreen(box)) el.style.setProperty("--grown", still ? 1 : mix(0.84, 1, smooth(part(vh - box.top, 0, vh * 0.75))).toFixed(4));
      }

      if (dusk && onScreen(dusk.getBoundingClientRect())) flocks.dusk?.draw(time);
      const night = footer?.getBoundingClientRect();
      if (night && night.top < vh) flocks.stars?.draw(still ? 1 : clamp((vh - night.top) / Math.min(night.height, vh * 1.05)), time);
      const overSky = skies.some((el) => { const { top, bottom } = el.getBoundingClientRect(); return top < -20 && bottom > 40; });
      bar.classList.toggle("on-sky", overSky || Boolean(night && night.top < 30));
    };

    const loop = (now) => {
      tick(now);
      frame = requestAnimationFrame(loop);
    };
    const once = () => tick(performance.now());
    const start = () => {
      cancelAnimationFrame(frame);
      root.classList.toggle("moving", !still);
      Object.values(flocks).forEach((f) => f.size());
      if (still) once();
      else frame = requestAnimationFrame(loop);
    };

    let waiting = 0;
    const resized = () => {
      clearTimeout(waiting);
      waiting = setTimeout(() => {
        // A phone's address bar sliding away changes only the height: not worth redrawing the flocks for.
        if (window.innerWidth === width && width <= 860) return;
        width = window.innerWidth;
        Object.values(flocks).forEach((f) => f.size());
        if (still) once();
      }, 120);
    };
    const changed = () => { still = query.matches; start(); };
    const scrolledStill = () => { if (still) once(); };

    // The typed line is drawn in the page's own font, so it has to be there first.
    const font = document.fonts?.load ? document.fonts.load('500 80px "Host Grotesk"').catch(() => {}) : Promise.resolve();
    font.then(() => {
      if (gone) return;
      const canvas = (id) => document.getElementById(id);
      if (canvas("voice-flock")) flocks.voice = voiceFlock(canvas("voice-flock"), $(".voice .pin"));
      if (canvas("star-flock")) flocks.stars = starFlock(canvas("star-flock"));
      if (canvas("dusk-flock")) flocks.dusk = duskFlock(canvas("dusk-flock"));
      start();
    });

    window.addEventListener("resize", resized);
    window.addEventListener("scroll", scrolledStill, { passive: true });
    query.addEventListener("change", changed);
    return () => {
      gone = true;
      flocks = {};
      cancelAnimationFrame(frame);
      clearTimeout(waiting);
      window.removeEventListener("resize", resized);
      window.removeEventListener("scroll", scrolledStill);
      query.removeEventListener("change", changed);
    };
  }, []);
}

/** True once the element has come into view (at once, with reduced motion or no observer). */
export function useSeen(ref) {
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (ref.current.getBoundingClientRect().top < window.innerHeight) return undefined;
    setSeen(false);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}
