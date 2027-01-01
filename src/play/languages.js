import { languages } from "../content";
import { Player } from "./player";

// Languages, to try: the keyboard has made something of what you said, and the starling goes along it putting each word
// right. Then the next language.

/** `right`: how many words have been put right. */
export const languagesStart = { talking: false, heard: 0, busy: false, at: 0, right: 0 };

export class LanguagesPlay extends Player {
  constructor(show) { super(languagesStart, show, { waits: 0.5 }); }

  line() { return languages[this.state.at].says; }
  ready() {
    if (!this.state.right) return true;
    this.pick((this.state.at + 1) % languages.length);
    return false;
  }

  async said() {
    const { bird } = this, { at } = this.state, count = this.line().split(" ").length;
    this.set({ busy: true });
    for (let i = 0; i < count; i += 1) {
      const word = bird.at(`word${i}`);
      const to = [word.x + Math.min(word.wide - 10, Math.max(26, word.wide / 2)), word.y + word.tall * 0.17];
      if (i) await bird.fly(to, 190, 24); else await bird.fly(to, 620, 40, 0.42);
      this.draw({ right: i + 1 });
      await this.wait(70);
    }
    await this.wait(120);
    bird.do("done");
    this.note?.("languages", languages[at].english);
    await this.wait(1200);
    this.set({ busy: false });
    await bird.toPerch(620, 50);
    bird.do("idle");
    if (at < languages.length - 1) this.onward(2400);
  }

  /** The next language, in a while, if the visitor is still here. */
  onward(ms) { this.later("next", ms, () => { if (!this.watched || document.hidden) this.onward(1000); else this.pick(this.state.at + 1); }); }

  pick(at) {
    if (this.state.talking) return;
    this.bird.stop();
    this.clear();
    this.draw({ at, right: 0, heard: 0, busy: false });
    this.bird.toPerch().then(() => { if (!this.state.talking) this.bird.do("idle"); });
  }
}
