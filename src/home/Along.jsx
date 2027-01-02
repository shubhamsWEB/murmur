import { useEffect, useRef } from "react";
import { along } from "../play/along";
import { Starling } from "./Key";

/** Where else it can sit than in the parts' own places: on an edge, that far along, or on those letters. Nowhere that
 * puts it in front of words, whatever the size of the window. */
const spots = [
  ["#top .key", 0.87], ["#later .key", 0.87], ["#languages .key", 0.87], ["#privacy .key", 0.87],
  ["#live .torn", 0.5], ["#live .torn.up", 0.12], ["#install .torn", 0.86], ["#install h2", "it"], ["#install .torn.up", 0.88],
  [".before details", 0.9], [".before details:nth-child(4)", 0.82], [".foot .torn", 0.9], [".foot h2", "hi"], ["#foot-guides", 0.6], [".foot-end", 0.84],
];

/** The starling between one part and the next. With less motion asked for, every part just has its own. */
export default function Along() {
  const layer = useRef(null);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = null;
    const begin = () => {
      stop?.();
      stop = calm.matches ? null : along.start(layer.current, spots.map(([which, at]) => [document.querySelector(which), at]).filter(([el]) => el));
    };
    begin();
    calm.addEventListener("change", begin);
    return () => { calm.removeEventListener("change", begin); stop?.(); };
  }, []);
  return <div className="along" ref={layer}><Starling /></div>;
}
