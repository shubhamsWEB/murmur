import { createContext, useCallback, useContext, useEffect, useRef } from "react";

// The page is used the way the app is: hold the key and talk, let go and it happens. Here the key is the coral one under
// each scene, with the words on it, or the space bar. Nobody has to speak: pressing it says the words.
//
// Several scenes want the space bar; the one filling most of the screen has it. With none in view, the space bar scrolls the
// page as it always does, and it never takes a space typed into a box or meant for a button.

const Keys = createContext(null);

/** Something the space bar already does a job for. */
const busy = (el) => Boolean(el?.closest?.("input, textarea, select, button, summary, [contenteditable], [role='button']"));

export function KeyProvider({ children }) {
  const scenes = useRef(new Map());
  const held = useRef(null);

  const join = useCallback((id, scene) => {
    scenes.current.set(id, scene);
    return () => { scenes.current.delete(id); if (held.current === scene) held.current = null; };
  }, []);

  useEffect(() => {
    /** The scene that fills most of the screen, if one fills enough of it. */
    const inFront = () => {
      let best = null, most = window.innerHeight * 0.4;
      for (const scene of scenes.current.values()) {
        const box = scene.el.current?.getBoundingClientRect();
        if (!box) continue;
        const shown = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
        if (shown > most) { most = shown; best = scene; }
      }
      return best;
    };
    const down = (event) => {
      if (event.code !== "Space" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (held.current) { event.preventDefault(); return; }   // the key repeating while it's held
      if (event.repeat || (busy(event.target) && !event.target.closest("[data-key]"))) return;
      const scene = inFront();
      if (!scene || !scene.press.current) return;
      event.preventDefault();
      held.current = scene;
      scene.press.current();
    };
    const up = (event) => {
      if (event.type === "keyup" && event.code !== "Space") return;
      if (!held.current) return;
      if (event.type === "keyup") event.preventDefault();
      const scene = held.current;
      held.current = null;
      scene.release.current?.();
    };
    // A button clicked with a mouse doesn't keep the keyboard, or the next space would press it again.
    const click = (event) => { if (event.target.closest?.("button")) event.preventDefault(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", up);
    window.addEventListener("mousedown", click);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", up);
      window.removeEventListener("mousedown", click);
    };
  }, []);

  return <Keys.Provider value={join}>{children}</Keys.Provider>;
}

/** Gives a scene the key while it's in front. Returns the ref for the scene and what the drawn key needs. */
export function useKey(id, press, release) {
  const join = useContext(Keys);
  const el = useRef(null), pressing = useRef(press), releasing = useRef(release);
  pressing.current = press;
  releasing.current = release;
  useEffect(() => join?.(id, { el, press: pressing, release: releasing }), [join, id]);

  const down = useRef(false);
  const let_go = () => { if (down.current) { down.current = false; releasing.current?.(); } };
  const keyProps = {
    "data-key": "",
    onPointerDown: (event) => {
      if (event.button) return;
      event.currentTarget.setPointerCapture?.(event.pointerId);   // a thumb that slides off still counts
      down.current = true;
      pressing.current?.();
    },
    onPointerUp: let_go,
    onPointerCancel: let_go,
    onContextMenu: (event) => event.preventDefault(),   // a long press on a phone
    // Enter on the key, and a screen reader's click: the whole thing at once.
    onClick: (event) => { if (event.detail === 0 && !down.current) { pressing.current?.(); releasing.current?.(); } },
  };
  return { el, keyProps };
}
