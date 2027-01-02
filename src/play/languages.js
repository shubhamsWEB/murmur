import { languages } from "../content";
import { Player } from "./player";

// Languages, played: the keyboard has made something of what was said, and the starling goes along it putting each word
// right. Two of them are said out loud; then Murmur says it knows more, and those put themselves right.

/** `at`: which language. `right`: how many of its words have been put right. */
export const languagesStart = { at: 0, right: 0 };

export class LanguagesPlay extends Player {
  constructor(draw) { super(languagesStart, draw, { waits: 0.5 }); }

  get opens() { return "languages-hinglish"; }

  async play() {
    const { bird } = this;
    await this.stay(250);
    await this.say("languages-hinglish");
    await this.correct();
    await this.stay(900);
    this.draw({ at: 1, right: 0, status: "", coming: "languages-hindi" });
    await bird.toPerch(420, 50);
    await this.say("languages-hindi");
    await this.correct();
    await this.stay(900);
    await bird.toPerch(520, 50);
    this.status("");
    const told = await this.tell("languages");
    for (const at of [2, 3]) {
      this.draw({ at, right: 0 });
      await this.stay(520);
      for (let i = 1; i <= this.words; i += 1) { this.draw({ right: i }); await this.stay(110); }
      await this.stay(760);
    }
    await told.over;
    bird.do("done");
    await this.stay(600);
  }

  get words() { return languages[this.state.at].says.split(" ").length; }

  async correct() {
    const { bird } = this;
    this.status("Writing what you said");
    for (let i = 0; i < this.words; i += 1) {
      const word = bird.at(`word${i}`);
      const to = [word.x + Math.min(word.wide - 10, Math.max(26, word.wide / 2)), word.y + word.tall * 0.17];
      if (i) await bird.fly(to, 190, 24); else await bird.fly(to, 560, 40, 0.42);
      this.draw({ right: i + 1 });
      await this.wait(60);
    }
    await this.wait(120);
    bird.do("done");
  }
}
