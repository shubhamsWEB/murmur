import { show, useShow } from "../play/show";

/** Turns the home page's voices off and on. It's there once something has been played. */
export default function SoundSwitch() {
  const { begun, sound } = useShow();
  if (!begun) return null;
  return (
    <button type="button" className="sound" aria-pressed={sound} aria-label="Sound" title={sound ? "Sound off (M)" : "Sound on (M)"} onClick={() => show.hear(!sound)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.4l4.6 4V5.5l-4.6 4H4Z" fill="currentColor" />{sound ? <path d="M15.4 9a4.2 4.2 0 0 1 0 6M18 6.6a7.7 7.7 0 0 1 0 10.8" /> : <path d="m16 9.6 4.8 4.8M20.8 9.6 16 14.4" />}</svg>
    </button>
  );
}
