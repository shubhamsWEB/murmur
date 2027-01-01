// The small drawings in the day's moments, in the same ink line as the Mac around them.

const Ink = ({ box, children, ...props }) => (
  <svg viewBox={box} aria-hidden="true" {...props}><g fill="none" stroke="#171614" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{children}</g></svg>
);

/** A paneer roll, half out of its paper. */
export const Roll = () => (
  <Ink box="0 0 172 92">
    <path d="M24 62 128 18q14-5 21 7t-6 20L44 90Q30 95 22 84T24 62Z" fill="#f0cf94" />
    <path d="M128 18q-8 6-3 19t18 8q13-7 6-20t-21-7Z" fill="#f7e6bf" />
    <path d="M131 24q6-4 11 3t1 12-9-1-3-14Z" fill="#fbfaf8" />
    <path d="M134 29l5 7M139 27l3 8" stroke="#7d9a4b" strokeWidth="2.4" />
    <path d="M58 47l9-4M78 52l8-4M98 42l8-3M70 66l7-3M52 72l6-3" stroke="#b9854a" strokeWidth="2.6" />
    <path d="M24 62 78 39 96 67 44 90Q30 95 22 84T24 62Z" fill="#fbfaf8" />
    <path d="M36 64l38-16M40 76l44-19" stroke="#c9c6bf" strokeWidth="1.6" />
  </Ink>
);

/** The cat, asleep on the blue sofa. */
export const CatOnSofa = () => (
  <Ink box="0 0 236 150" preserveAspectRatio="xMidYMid slice">
    <rect width="236" height="150" fill="#dfe8ea" stroke="none" />
    <rect y="112" width="236" height="38" fill="#c9b597" stroke="none" />
    <rect x="150" y="14" width="58" height="44" fill="#a9cbe6" stroke="#fbfaf8" strokeWidth="4" />
    <path d="M22 126V76q0-14 14-14H200q14 0 14 14v50Z" fill="#335f97" />
    <path d="M34 70q0-22 22-22H180q22 0 22 22V96H34Z" fill="#3f74b5" />
    <path d="M118 50V94" />
    <path d="M14 84q0-10 11-10t11 10V128H14ZM200 84q0-10 11-10t11 10V128H200Z" fill="#3f74b5" />
    <path d="M36 94H200V116H36Z" fill="#4c86cc" />
    <path d="M118 94V116" />
    <path d="M30 128V136M206 128V136" />
    <path d="M62 95q-4-28 28-31 34-2 42 16 5 15-4 15Z" fill="#e59a4f" />
    <path d="M131 92q14 4 16-6 1-8-7-8" stroke="#e59a4f" strokeWidth="8" />
    <path d="M133 96q16 3 18-9 1-9-8-10" />
    <path d="M58 83q-3-16 4-21l7 6q5-2 10 0l7-6q6 7 3 20-5 12-16 12T58 83Z" fill="#edaa62" />
    <path d="M66 82q3 3 6 0M76 82q3 3 6 0M74 87v2" />
    <path d="M96 68q3 9 1 20M108 67q4 10 2 22M120 70q4 9 3 20" stroke="#b96f2c" strokeWidth="2.4" />
    <path d="M146 60h7l-7 8h7M122 42h6l-6 7h6" />
  </Ink>
);

/** The cat again, on another evening, in the blanket on the same sofa. */
export const CatInBlanket = () => (
  <Ink box="0 0 236 150" preserveAspectRatio="xMidYMid slice">
    <rect width="236" height="150" fill="#f1d9c4" stroke="none" />
    <rect y="112" width="236" height="38" fill="#b98d6d" stroke="none" />
    <path d="M150 0 236 0 236 66 176 66Z" fill="#ffb98a" opacity=".5" stroke="none" />
    <path d="M-10 128V62q0-16 18-16H228q18 0 18 16v66Z" fill="#456a9c" />
    <path d="M-10 92H246V122H-10Z" fill="#4f7fb8" />
    <path d="M48 92q-8-34 4-40H150q12 6 4 40Z" fill="#f3e9d8" />
    <path d="M84 92q-10-4-8-24 2-16 20-18l2-12 9 7q7-2 13 0l9-7 3 13q12 8 11 24-1 14-10 17Z" fill="#8d8a83" />
    <path d="M100 61q3-4 6 0M116 61q3-4 6 0M109 67l2 2 2-2M111 69v3" />
    <path d="M140 88q22 6 26-8 2-12-9-13" stroke="#8d8a83" strokeWidth="9" />
    <path d="M140 93q28 6 31-12 1-14-13-18" />
    <path d="M90 66l-16-3M90 70l-16 2M132 66l16-3M132 70l16 2" />
  </Ink>
);

/** A block behind trees, by day. */
export const Koramangala = () => (
  <Ink box="0 0 430 66" preserveAspectRatio="xMidYMid slice">
    <rect width="430" height="66" fill="#bcd6ea" stroke="none" />
    <path d="M130 70V14H300V70Z" fill="#f4ead6" />
    <path d="M122 14H308" strokeWidth="3" />
    <path d="M130 42H300" />
    <rect rx="1.5" x="144" y="21" width="18" height="14" fill="#8fb3cf" />
    <rect rx="1.5" x="144" y="49" width="18" height="16" fill="#8fb3cf" />
    <rect rx="1.5" x="186" y="21" width="18" height="14" fill="#8fb3cf" />
    <rect rx="1.5" x="186" y="49" width="18" height="16" fill="#8fb3cf" />
    <rect rx="1.5" x="228" y="21" width="18" height="14" fill="#8fb3cf" />
    <rect rx="1.5" x="228" y="49" width="18" height="16" fill="#8fb3cf" />
    <rect rx="1.5" x="270" y="21" width="18" height="14" fill="#8fb3cf" />
    <rect rx="1.5" x="270" y="49" width="18" height="16" fill="#8fb3cf" />
    <path d="M180 42V34H254V42M190 34v8M200 34v8M210 34v8M220 34v8M230 34v8M240 34v8" />
    <path d="M74 84V34" strokeWidth="4" />
    <path d="M29.0 38q-4-30 27-30 6-24 27-15 27-9 30 18 24 9 12 30Z" fill="#5f8f45" />
    <path d="M53 24q12-12 27-6" stroke="#8fb56a" strokeWidth="2" />
    <path d="M350 84V30" strokeWidth="4" />
    <path d="M299.0 34q-4-34 31-34 7-27 31-17 31-10 34 20 27 10 14 34Z" fill="#4f7f3b" />
    <path d="M326 18q14-14 31-7" stroke="#86ad5f" strokeWidth="2" />
    <path d="M404 84V44" strokeWidth="4" />
    <path d="M374.0 48q-4-20 18-20 4-16 18-10 18-6 20 12 16 6 8 20Z" fill="#6a9a4e" />
    <path d="M390 37q8-8 18-4" stroke="#9abf74" strokeWidth="2" />
    <path d="M18 86V46" strokeWidth="4" />
    <path d="M-12.0 50q-4-20 18-20 4-16 18-10 18-6 20 12 16 6 8 20Z" fill="#4f7f3b" />
    <path d="M4 39q8-8 18-4" stroke="#86ad5f" strokeWidth="2" />
  </Ink>
);

/** Towers at sunset. */
export const HsrLayout = () => (
  <Ink box="0 0 430 66" preserveAspectRatio="xMidYMid slice">
    <rect width="430" height="66" fill="#ffb083" stroke="none" />
    <circle cx="92" cy="46" r="18" fill="#ffe0a8" stroke="none" />
    <path d="M24 70V34H76V22H120V70Z" fill="#a5688f" />
    <path d="M150 70V6H232V70Z" fill="#5b3f7c" />
    <path d="M232 70V20H300V70Z" fill="#734f92" />
    <path d="M324 70V30H368V16H412V70Z" fill="#a5688f" />
    <rect rx="1.5" x="160" y="14" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="160" y="30" width="9" height="9" fill="#3a2856" />
    <rect rx="1.5" x="160" y="46" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="178" y="14" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="178" y="30" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="178" y="46" width="9" height="9" fill="#3a2856" />
    <rect rx="1.5" x="196" y="14" width="9" height="9" fill="#3a2856" />
    <rect rx="1.5" x="196" y="30" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="196" y="46" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="214" y="14" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="214" y="30" width="9" height="9" fill="#3a2856" />
    <rect rx="1.5" x="214" y="46" width="9" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="242" y="28" width="10" height="9" fill="#3a2856" />
    <rect rx="1.5" x="242" y="44" width="10" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="260" y="28" width="10" height="9" fill="#ffd68a" />
    <rect rx="1.5" x="260" y="44" width="10" height="9" fill="#3a2856" />
    <rect rx="1.5" x="278" y="28" width="10" height="9" fill="#3a2856" />
    <rect rx="1.5" x="278" y="44" width="10" height="9" fill="#ffd68a" />
  </Ink>
);

/** A house with a roof terrace and washing out. */
export const Indiranagar = () => (
  <Ink box="0 0 430 66" preserveAspectRatio="xMidYMid slice">
    <rect width="430" height="66" fill="#dcebf3" stroke="none" />
    <path d="M96 70V40H336V70Z" fill="#d8835a" />
    <path d="M88 40H344" strokeWidth="3" />
    <path d="M250 40V12H318V40Z" fill="#e6a27d" />
    <path d="M244 12H324" strokeWidth="3" />
    <rect rx="1.5" x="272" y="20" width="20" height="20" fill="#8b4f33" />
    <path d="M116 40V22M214 40V22" />
    <path d="M116 23Q165 31 214 23" />
    <path d="M132 26h15v13q-8 3-15 0ZM176 27l7-1 7 1 3 5-4 2v7h-12v-7l-4-2Z" fill="#fbfaf8" />
    <path d="M152 27h16l-2 11h-12Z" fill="#ff6f61" />
    <path d="M352 42q-2-12 1-22h22q3 10 1 22Z" fill="#33312d" />
    <path d="M350 20h28" strokeWidth="3" />
    <path d="M344 70V42H386V70" fill="#c9734c" />
    <path d="M222 40v-7h16v7ZM226 33q-6-8-1-13M230 33q0-10 3-15M234 33q6-5 7-11" fill="#6a9a4e" />
    <path d="M44 86V42" strokeWidth="4" />
    <path d="M8.0 46q-4-24 22-24 5-19 22-12 22-7 24 14 19 7 10 24Z" fill="#6a9a4e" />
    <path d="M27 34q10-10 22-5" stroke="#9abf74" strokeWidth="2" />
    <path d="M410 84V46" strokeWidth="4" />
    <path d="M383.0 50q-4-18 16-18 4-14 16-9 16-5 18 11 14 5 7 18Z" fill="#6a9a4e" />
    <path d="M397 40q7-7 16-4" stroke="#9abf74" strokeWidth="2" />
  </Ink>
);

/** An empty plate, with the last crumbs of a jalebi. */
export const Jalebi = () => (
  <Ink box="0 0 150 54">
    <path d="M4 22Q75 62 146 22" fill="#fbfaf8" />
    <ellipse cx="75" cy="21" rx="71" ry="14" fill="#fbfaf8" />
    <ellipse cx="75" cy="21" rx="46" ry="7.5" stroke="#a9a59c" strokeWidth="1.5" />
    <path d="M57 20q3-8 10-5t4 8q-4 3-7 0" stroke="#e5862f" strokeWidth="5" />
    <path d="M84 17h.01M92 22h.01M101 18h.01M88 26h.01M49 24h.01" stroke="#e5862f" strokeWidth="4" />
  </Ink>
);

/** A page with a folded corner. */
export const Sheet = ({ small = false }) => (
  <Ink box={small ? "0 0 52 67" : "0 0 68 88"}>
    <path fill="#fbfaf8" d={small ? "M3 1H36L51 16V64q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Z" : "M3 1H52L67 16V85q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Z"} />
    <path d={small ? "M36 1V14q0 2 2 2H51" : "M52 1V14q0 2 2 2H67"} /><circle cx="15" cy="23" r="5.5" />
    <path stroke="#a19e96" d={small ? "M8 36H36M8 43H42M8 50H40M8 57H32" : "M8 36H52M8 43H58M8 50H56M8 57H48"} />
  </Ink>
);

/** Someone on the call. `eyes`: where they look, in their own 60-unit square. */
export const Person = ({ eyes = [0, 0], nodding = false }) => (
  <svg className="person" viewBox="0 0 60 60" aria-hidden="true">
    <g style={{ transform: nodding ? "translateY(5px)" : "none" }}>
      <circle cx="30" cy="22" r="11" />
      <g style={{ transform: `translate(${eyes[0]}px, ${eyes[1]}px)` }}><path className="eyes" d="M26 21v.01M34 21v.01" /></g>
    </g>
    <path d="M9 56c2-15 11-20 21-20s19 5 21 20" />
  </svg>
);
