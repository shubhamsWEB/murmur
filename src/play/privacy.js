import { secret } from "../content";
import { Player } from "./player";

// Privacy, to try: turn the Wi-Fi off and talk, and the words still land.

export const privacyStart = { talking: false, heard: 0, busy: false, wifi: true, tried: false, typed: 0 };

export class PrivacyPlay extends Player {
  constructor(show) { super(privacyStart, show, { along: 0.16 }); }

  line() { return secret; }
  ready() { if (this.state.typed) this.draw({ typed: 0 }); return true; }

  /** Nothing to fetch and nowhere to go: the words land where you are. */
  async said() {
    const { bird } = this, line = bird.at("line"), count = secret.split(" ").length, y = line.y + 1;
    const step = Math.min(38, (line.wide - 60) / count);
    this.set({ busy: true });
    await bird.fly([line.x + 24, y], 620, 60, 0.34);
    bird.left = false;
    for (let i = 1; i <= count; i += 1) {
      this.draw({ typed: i });
      await bird.fly([line.x + 24 + i * step, y], 115, 9);
    }
    bird.do("done");
    this.note?.("privacy", this.state.wifi ? "on" : "off");
    await this.wait(1100);
    this.set({ busy: false });
    await bird.toPerch(620, 50);
    bird.do("idle");
  }

  /** The Wi-Fi switch. */
  flick() {
    if (this.state.busy || this.state.talking) return;
    this.set({ wifi: !this.state.wifi, tried: true, typed: 0 });
    this.bird.fly(this.bird.perch, 300, 22).then(() => this.bird.toPerch());
  }
}
