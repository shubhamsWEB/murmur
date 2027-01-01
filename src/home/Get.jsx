import { Dusk, DuskReeds, GetIt, Torn } from "../Parts";

/** Dusk over the marsh, and the download. */
export default function Get(downloads) {
  return (
    <section className="on-marsh at-dusk" id="install" aria-labelledby="install-title">
      <div className="world" aria-hidden="true"><Dusk /><DuskReeds /></div>
      <canvas id="dusk-flock" aria-hidden="true" />
      <Torn seed={11} />
      <h2 id="install-title">Now try it<br />for real.</h2>
      <p>It’s free and open source, and there’s no account to make.</p>
      <div className="buttons"><GetIt {...downloads} light /></div>
      <p className="small">Macs need Apple silicon and macOS 14 or later. PCs need 64-bit Windows 10 or 11.</p>
      <Torn seed={14} up />
    </section>
  );
}
