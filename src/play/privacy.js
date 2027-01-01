import { lines } from "./lines";
import { Player } from "./player";

// Privacy, played: the Wi-Fi goes off, something is said, and the words still land.

export const privacyStart = { wifi: true, typed: 0 };

export class PrivacyPlay extends Player {
  constructor(draw) { super(privacyStart, draw, { along: 0.16 }); }

  get begins() { return "privacy-you"; }

  async play() {
    const { bird } = this, count = lines["privacy-you"].starts.length;
    this.status("Turning the Wi-Fi off");
    await this.stay(500);
    bird.fly(bird.perch, 300, 22);
    this.draw({ wifi: false });
    await this.stay(800);
    await this.say("privacy-you");

    // Nothing to fetch and nowhere to go: the words land where you are.
    const line = bird.at("line"), y = line.y + 1, step = Math.min(38, (line.wide - 60) / count);
    this.status("Typing");
    await bird.fly([line.x + 24, y], 560, 60, 0.34);
    bird.left = false;
    for (let i = 1; i <= count; i += 1) {
      this.draw({ typed: i });
      await bird.fly([line.x + 24 + i * step, y], 105, 9);
    }
    bird.do("done");
    await this.stay(700);
    await bird.toPerch(560, 50);
    this.status("Typed, with the Wi-Fi off");
    await this.say("privacy");
    bird.do("done");
    await this.stay(600);
  }

  /** The Wi-Fi switch, for whoever wants to see for themselves. */
  flick() {
    if (this.state.running) return;
    this.set({ wifi: !this.state.wifi, typed: 0, over: false });
    this.bird.fly(this.bird.perch, 300, 22).then(() => this.bird.toPerch());
  }
}
