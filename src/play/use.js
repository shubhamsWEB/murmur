import { useCallback, useEffect, useRef, useState } from "react";
import { useKey } from "./key";
import { useToday } from "./day";

/** Runs a played part of the page. `make(show)` is its player. Gives the component what to draw (`state`), the player,
 * the key, and two refs: `el` for the whole part (it has the key while it's in front) and `stage`, where the bird is. */
export function usePlayed(id, make, start) {
  const stage = useRef(null), player = useRef(null);
  const [state, show] = useState(start);
  const { note, remind } = useToday();
  const making = useRef(make);

  useEffect(() => {
    const p = making.current(show);
    Object.assign(p, { note, remind });
    player.current = p;
    p.attach(stage.current);
    return () => p.detach();
  }, [note, remind]);

  const press = useCallback(() => player.current?.press(), []);
  const release = useCallback(() => player.current?.release(), []);
  const { el, keyProps } = useKey(id, press, release);
  return { state, player, el, stage, keyProps };
}
