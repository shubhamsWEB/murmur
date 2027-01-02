import { useEffect, useRef, useState } from "react";
import { Clock } from "../play/clock";
import { lines } from "../play/lines";
import { show, useShow } from "../play/show";
import { Starling as Bird } from "../play/starling";
import { voice } from "../play/voice";
import { Starling } from "./Key";

// The reminder asked for further up the page, finding its visitor: the starling brings the note to the corner of the
// window, whatever they're looking at by then, says it's time, and comes along again (play/along.js).

export default function Reminder() {
  const { due } = useShow();
  const layer = useRef(null), leave = useRef(() => {});
  const [open, setOpen] = useState(false);
  const from = due?.from, here = Boolean(due && from !== null);

  useEffect(() => {
    if (!here) return undefined;
    const clock = new Clock(), b = new Bird({ waits: 0.56, perch: () => { const card = b.at("lid"); return [card.x + 78, card.y + 1]; } }, clock);
    const { loud, length } = lines["later-due"];
    let began = null, left = false;
    b.attach(layer.current);
    Object.assign(b, from, { size: from.size / b.zoom, settled: false, carrying: true });
    b.draw();
    let frame = requestAnimationFrame(function draw(time) {
      clock.tick(time);
      if (began !== null) { const at = (clock.now - began) / 1000; b.loud = at < length ? Number(loud[Math.floor(at * 20)] ?? 0) : null; }
      b.draw();
      frame = requestAnimationFrame(draw);
    });

    leave.current = async () => {
      if (left) return;
      left = true;
      setOpen(false);
      if (show.company) { show.thanks(b.seen); return; }
      const to = show.keeper?.home() ?? { x: window.innerWidth * 0.5, y: -60, size: 0.5 };
      await b.fly([to.x, to.y], 1000, 80, to.size / b.zoom);
      show.thanks();
    };
    (async () => {
      const heard = voice.ready("later-due", 1200);
      await b.toPerch(1150, from.near ? 150 : 20);
      b.carrying = false;
      b.left = false;
      setOpen(true);
      await b.stay(200);
      voice.play(await heard);
      began = clock.now;
      await b.stay(length * 1000 + 200);
      b.do("done");
      // Nobody has to thank it: the page goes on by itself.
      await b.stay(4200);
      if (show.on) leave.current();
    })();
    return () => { cancelAnimationFrame(frame); b.stop(); setOpen(false); };
  }, [here]);

  if (!here) return null;
  return (
    <div className="reminder" ref={layer}>
      <div className={`reminder-card ${open ? "open" : ""}`} data-at="lid" role="status">
        {open && <><p>Time to leave<br />for the station.</p><button type="button" onClick={() => leave.current()}>Thanks</button></>}
      </div>
      <Starling load={<i className="slip"><i /><i /><i /></i>} />
    </div>
  );
}
