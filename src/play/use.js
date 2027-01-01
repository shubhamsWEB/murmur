import { useEffect, useMemo, useRef, useState } from "react";
import { resting } from "./player";
import { show } from "./show";

/** Runs a part of the page that plays. `make(draw)` is its player, `start` how it stands before. Gives the component what to
 * draw (`state`), the player, what its key needs, and two refs: `el` for the whole part, `stage` for where the bird is. */
export function usePlayed(make, start) {
  const el = useRef(null), stage = useRef(null), player = useRef(null), making = useRef(make);
  const [state, draw] = useState({ ...resting, ...start });

  useEffect(() => {
    const p = making.current(draw);
    player.current = p;
    p.attach(stage.current, el.current);
    const leave = show.join(p);
    return () => { leave(); p.detach(); };
  }, []);

  const keyProps = useMemo(() => ({ "data-key": "", onClick: () => show.press(player.current) }), []);
  return { state, player, el, stage, keyProps };
}
