import { useEffect, useRef, useState } from "react";
import { useToday } from "../play/day";
import { Starling as Bird } from "../play/starling";
import { Starling } from "./Key";

// The reminder asked for further up the page, finding its visitor: the starling flies in with the note to the corner of
// the window, whatever they're looking at by then, and goes back to its wire when it's been thanked.

export default function Reminder() {
  const { due, thanks, keeper } = useToday();
  const layer = useRef(null), bird = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!due) return undefined;
    const b = new Bird({ waits: 0.56, perch: () => { const card = b.at("lid"); return [card.x + 78, card.y + 1]; } });
    bird.current = b;
    b.attach(layer.current);
    const from = due.from ?? { x: window.innerWidth * 0.53, y: -40, size: 0.5 };
    Object.assign(b, from, { settled: false, carrying: true });
    let frame = requestAnimationFrame(function draw(time) { b.draw(time); frame = requestAnimationFrame(draw); });
    b.toPerch(1150, due.from ? 150 : 20).then(() => { b.carrying = false; b.left = false; b.do("done"); setOpen(true); });
    return () => { cancelAnimationFrame(frame); b.stop(); setOpen(false); };
  }, [due]);

  const close = async () => {
    setOpen(false);
    const to = keeper.current?.home() ?? { x: window.innerWidth * 0.5, y: -60, size: 0.5 };
    await bird.current.fly([to.x, to.y], 1000, 80, to.size);
    thanks();
  };
  if (!due) return null;
  return (
    <div className="reminder" ref={layer}>
      <div className={`reminder-card ${open ? "open" : ""}`} data-at="lid" role="status">
        {open && <><p>Time to leave<br />for the station.</p><button type="button" onClick={close}>Thanks</button></>}
      </div>
      <Starling load={<i className="slip"><i /><i /><i /></i>} />
    </div>
  );
}
