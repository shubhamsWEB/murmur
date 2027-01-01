import { Dusk, DuskReeds, GetIt, Torn } from "../Parts";
import { didHere } from "../content";
import { useToday } from "../play/day";

// Dusk over the marsh, and the download, with what this visitor has tried so far.

/** "saved your lunch, found the cat and sent the right resume" */
const list = (parts) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0]);

export default function Get(downloads) {
  const { did } = useToday();
  const done = did.map((d) => didHere[d.id]?.(d.how)).filter(Boolean).slice(-3);
  return (
    <section className="on-marsh at-dusk" id="install" aria-labelledby="install-title">
      <div className="world" aria-hidden="true"><Dusk /><DuskReeds /></div>
      <canvas id="dusk-flock" aria-hidden="true" />
      <Torn seed={11} />
      <h2 id="install-title">Now try it<br />for real.</h2>
      <p>{done.length ? `On this page you’ve already ${list(done)}.` : "It’s free and open source, and there’s no account to make."}</p>
      <div className="buttons"><GetIt {...downloads} light /></div>
      <p className="small">Macs need Apple silicon and macOS 14 or later. PCs need 64-bit Windows 10 or 11.</p>
      <Torn seed={14} up />
    </section>
  );
}
