import { moments, resumes } from "../content";
import { lines } from "./lines";

// What happens in each of the first screen's scenes, step by step: one side says something, the starling goes to the work
// and the scene follows it, and Murmur says what it did. `d` is the director. Places come from the scene itself (its
// data-at names), so the same play runs on a phone.

const count = (id) => lines[id].starts.length;

const plays = {
  type: {
    opens: "type-you",
    start: { typed: 0, sent: false, saved: false },
    async play(d) {
      const { bird } = d, many = count("type-you");
      await d.say("type-you");
      let box = bird.at("box");
      const step = Math.min(52, (box.wide - 64) / many);
      d.status("Typing");
      await bird.fly([box.x + 24, box.y + 1], 480, 60, 0.36);
      bird.left = false;
      for (let i = 1; i <= many; i += 1) {
        d.now({ typed: i });
        box = bird.at("box");   // it may have grown a line
        await bird.fly([box.x + 24 + i * step, box.y + 1], 105, 9);
      }
      d.paid("Typed where your cursor was");
      const told = await d.tell("type");
      await told.word(6);   // "It works…"
      d.now({ sent: true, typed: 0 });
      box = bird.at("box");
      await bird.fly([box.x + 60, box.y + 1], 380, 36);
      bird.left = false;
      await d.stay(260);
      d.now({ saved: true });
      await told.over;
      bird.do("done");
    },
  },

  ask: {
    opens: "ask-you",
    start: { reading: false, found: 0, folded: false, answered: false },
    async play(d) {
      const { bird } = d, rule = bird.at("rule");
      await d.say("ask-you");
      d.status("Reading to the end");
      await bird.fly([rule.x + rule.wide * 0.9, rule.y + rule.tall], 480, 40, 0.36);
      bird.left = true;
      bird.do("think");
      d.now({ reading: true });
      await d.wait(340);
      d.now({ found: 1 });
      await d.wait(340);
      d.now({ found: 2 });
      await d.wait(620);
      d.now({ folded: true });
      await d.wait(300);
      const answer = bird.at("answer");
      await bird.fly([answer.x + answer.wide - 48, answer.y + 1], 480, 50, 0.34);
      bird.left = true;
      const told = await d.tell("ask");   // the answer, on the screen and out loud
      d.now({ answered: true });
      d.paid("Read to the end");
      await told.over;
      bird.do("done");
    },
  },

  do: {
    opens: "do-you",
    start: { looking: -1, taken: false, chat: false, gone: false },
    async play(d) {
      const { bird } = d;
      await d.say("do-you");
      const files = resumes.map((_, i) => bird.at(`file${i}`)), shelf = bird.at("shelf").y, last = files.length - 1;
      const middle = (f) => f.x + f.wide / 2, apart = middle(files[1]) - middle(files[0]);
      d.status("Looking for the latest one");
      await bird.fly([middle(files[0]) - apart * 0.43, shelf], 560, 60, 0.38);
      bird.left = false;
      for (let i = 0; i < last; i += 1) {
        d.now({ looking: i });
        bird.do("think");
        await d.wait(170);
        await bird.fly([middle(files[i]) + apart * 0.57, shelf], 180, 34);
      }
      d.now({ looking: last });
      const told = await d.tell("do");
      await told.word(5);   // "…and sent it."
      d.now({ looking: -1, taken: true, chat: true });
      d.status("Opening your chat with Arjun");
      bird.carrying = true;
      const chat = bird.at("chat");
      await bird.fly([chat.x + chat.wide * 0.65, chat.y + chat.tall * 0.54], 760, 130, 0.36);
      bird.carrying = false;
      d.now({ gone: true });
      d.paid("Sent to Arjun");
      const sent = bird.at("sent");
      await bird.fly([sent.x + sent.wide - 42, sent.y + 1], 260, 40, 0.34);
      bird.left = true;
      bird.do("done");
      await d.stay(500);
    },
  },

  find: {
    opens: "find-you",
    start: { dropped: false, tidy: false },
    async play(d) {
      const { bird } = d;
      await d.say("find-you");
      const pile = bird.at("pile"), middle = pile.x + pile.wide / 2;
      d.status("Looking inside 60 files");
      await bird.fly([middle, pile.y + pile.tall / 2], 540, 60, 0.42);
      bird.do("think");
      await d.wait(300);
      await bird.fly([middle, pile.y + pile.tall / 2], 260, 44);   // one stamp, and the lot goes
      d.now({ dropped: true });
      await d.wait(560);
      d.now({ tidy: true });
      await bird.fly([middle, bird.at("matches").y], 420, 50, 0.34);
      d.paid("Three matches");
      await d.say("find");
      bird.do("done");
    },
  },

  meet: {
    opens: "meet",
    start: { notes: 0, asked: false, answered: false },
    async play(d) {
      const { bird } = d, panel = bird.at("panel");
      const told = await d.tell("meet");
      d.now({ notes: 1 });
      await told.word(4);
      d.now({ notes: 2 });
      await told.over;
      // On the edge of the notes; on a phone they're under the faces, so it stays up on the Mac.
      if (panel.y < bird.at("lid").y + 60) await bird.fly([panel.x + panel.wide - 30, panel.y + 1], 520, 60, 0.36);
      bird.left = true;
      bird.do("listen");
      await d.say("meet-priya");
      d.now({ asked: true });
      bird.do("think");
      d.status("Writing an answer");
      await d.wait(620);
      d.now({ answered: true });
      d.paid("Noted, with an answer ready");
      await d.say("meet-answer");
      await d.stay(180);
      await d.say("meet-you");   // read out from the notes
      bird.do("done");
    },
  },

  remember: {
    opens: "remember-you",
    start: { kept: 0 },
    async play(d) {
      const { bird } = d;
      await d.say("remember-you");
      d.status("Looking back over the week");
      const first = bird.at("promise0");
      await bird.fly([first.x + 40, first.y - 1], 460, 50, 0.34);
      const told = await d.tell("remember");
      // The word each of the three begins at: "The Q3 deck…", "Arjun's pull request…", "and a call back…"
      const begins = [4, 11, 14];
      for (let i = 0; i < 3; i += 1) {
        await told.word(begins[i]);
        if (i) { const said = bird.at(`promise${i}`); await bird.fly([said.x + 40, said.y - 1], 220, 40); }
        d.now({ kept: i + 1 });
        const place = bird.at(`place${i}`);
        await bird.fly([place.x + place.wide * 0.94, place.y + 20], 420, 40);
        bird.left = true;
      }
      d.paid("Three, and where you said them");
      await told.over;
      bird.do("done");
    },
  },
};

/** The first screen's scenes: their words, the line each opens with, and what happens. */
export const toShow = moments.filter((m) => plays[m.id]).map((m) => ({ ...m, ...plays[m.id] }));
