import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

// What the visitor did on the page today: each thing they played, for the list at the end of the day; and the reminder
// they asked for, which finds them wherever they've scrolled to.

const Today = createContext({ did: [], note: () => {}, remind: () => {}, due: null, thanks: () => {}, keeper: { current: null } });
export const useToday = () => useContext(Today);

export function TodayProvider({ children }) {
  const [did, setDid] = useState([]);
  const [due, setDue] = useState(null);
  // Whoever keeps the note until it's due (play/later.js): take() hands over the bird, back() gets it back.
  const keeper = useRef(null);
  const timer = useRef(0);

  /** Something was played, and how (the scrawl that was picked, the language, and so on). */
  const note = useCallback((id, how = "") => setDid((list) => [...list.filter((d) => d.id !== id), { id, how }]), []);
  /** Brings the note in `ms`, or when the visitor is back at the page, whichever is later. */
  const remind = useCallback((ms) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(async function ring() {
      if (document.hidden || document.querySelector(".key.down")) { timer.current = setTimeout(ring, 1000); return; }
      setDue({ from: (await keeper.current?.take()) ?? null });
    }, ms);
  }, []);
  const thanks = useCallback(() => { setDue(null); note("later"); keeper.current?.back(); }, [note]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ did, note, remind, due, thanks, keeper }), [did, note, remind, due, thanks]);
  return <Today.Provider value={value}>{children}</Today.Provider>;
}
