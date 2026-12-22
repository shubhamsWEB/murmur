// The site's few icons, drawn in the text's colour.
const Icon = ({ children, box = 16, ...props }) => <svg viewBox={`0 0 ${box} ${box}`} aria-hidden="true" {...props}>{children}</svg>;
const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export const Down = () => <Icon><path d="M8 2v11M3.5 8.8 8 13.3l4.5-4.5" {...line} /></Icon>;
export const Out = () => <Icon><path d="M4 12 12 4M5.5 4H12v6.5" {...line} /></Icon>;
export const Star = () => <Icon box={24}><path fill="currentColor" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></Icon>;
export const Apple = () => <Icon box={24} className="os"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.9-.8-3-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.6zM14.1 5.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" /></Icon>;
export const Windows = () => <Icon box={24} className="os"><path fill="currentColor" d="M3 5.3 10.4 4.3v7.1H3zm8.3-1.1L21 2.8v8.6h-9.7zM3 12.4h7.4v7.2L3 18.6zm8.3 0H21v8.7l-9.7-1.4z" /></Icon>;
export const Terminal = () => <Icon box={24} className="os"><path d="M4 6l6 6-6 6M12.5 18H20" {...line} strokeWidth="2.2" /></Icon>;
export const Face = () => <Icon box={60} className="face"><circle cx="30" cy="22" r="11" {...line} strokeWidth="2" /><path d="M9 56c2-15 11-20 21-20s19 5 21 20" {...line} strokeWidth="2" /></Icon>;

/** A pen ring round some words. It draws itself in when its section comes into view. */
export function Ringed({ children }) {
  return (
    <b className="ringed">
      {children}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M12 22C10 6 60 1 84 9s14 27-24 29S4 34 9 17" /></svg>
    </b>
  );
}
