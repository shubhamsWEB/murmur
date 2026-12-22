// The Starling, from the app icon's 100-unit grid. Its beak and legs take the text's colour, so it reads on the paper
// and over the marsh alike.
export function Bird({ className = "bird" }) {
  return (
    <svg className={className} viewBox="10 26 82 62" aria-hidden="true">
      <path d="M30 58 L12 47 L16 67 Z" fill="#E2554A" />
      <ellipse cx="48" cy="60" rx="24" ry="19" fill="#ff6f61" />
      <circle cx="66" cy="42" r="13" fill="#ff6f61" />
      <path d="M78 40.5 L89 44 L78 47.5 Z" fill="currentColor" />
      <circle cx="69" cy="39" r="2.6" fill="#221E1C" />
      <path d="M44 78.5 v6 M53 78.5 v6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M31 60 q4.5 -8 9 0 t9 0 t9 0" stroke="#FFF6EF" strokeWidth="3.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
