import { moments, resumes } from "../content";

// What Murmur does in each part of the first screen, step by step: the starling goes to the work and the scene follows
// it. `d` is the director. Places come from the scene itself (its data-at names), so the same play runs on a phone.

const words = (text) => text.split(" ");

const plays = {
  type: {
    start: { typed: 0, sent: false, saved: false },
    async play(d) {
      const { bird } = d, says = words(d.moment.says);
      let box = bird.at("box");
      const step = Math.min(52, (box.wide - 64) / says.length);
      d.status("Typing");
      await bird.fly([box.x + 24, box.y + 1], 620, 60, 0.36);
      bird.left = false;
      for (let i = 1; i <= says.length; i += 1) {
        d.now({ typed: i });
        box = bird.at("box");   // it may have grown a line
        await bird.fly([box.x + 24 + i * step, box.y + 1], 120, 9);
      }
      d.paid("Typed where your cursor was");
      bird.do("done");
      await d.wait(900);
      d.now({ sent: true, typed: 0 });
      box = bird.at("box");
      await bird.fly([box.x + 60, box.y + 1], 420, 40);
      bird.left = false;
      bird.do("idle");
      await d.wait(260);
      d.now({ saved: true });
      await d.wait(700);
    },
  },

  ask: {
    start: { reading: false, found: 0, folded: false, answered: false },
    async play(d) {
      const { bird } = d, rule = bird.at("rule");
      d.status("Reading to the end");
      await bird.fly([rule.x + rule.wide * 0.9, rule.y + rule.tall], 480, 40, 0.36);
      bird.left = true;
      bird.do("think");
      d.now({ reading: true });
      await d.wait(420);
      d.now({ found: 1 });
      await d.wait(420);
      d.now({ found: 2 });
      await d.wait(760);
      d.now({ folded: true });
      await d.wait(480);
      d.now({ answered: true });
      const answer = bird.at("answer");
      await bird.fly([answer.x + answer.wide - 48, answer.y + 1], 560, 50, 0.34);
      bird.left = true;
      d.paid("Read to the end");
      bird.do("done");
      await d.wait(900);
    },
  },

  do: {
    start: { looking: -1, taken: false, chat: false, gone: false },
    async play(d) {
      const { bird } = d, files = resumes.map((_, i) => bird.at(`file${i}`)), shelf = bird.at("shelf").y, last = files.length - 1;
      const middle = (f) => f.x + f.wide / 2, apart = middle(files[1]) - middle(files[0]);
      d.status("Looking for the latest one");
      await bird.fly([middle(files[0]) - apart * 0.43, shelf], 560, 60, 0.38);
      bird.left = false;
      for (let i = 0; i < last; i += 1) {
        d.now({ looking: i });
        bird.do("think");
        await d.wait(190);
        await bird.fly([middle(files[i]) + apart * 0.57, shelf], 190, 34);
      }
      d.now({ looking: last });
      bird.do("done");
      await d.wait(620);
      d.now({ looking: -1, taken: true, chat: true });
      d.status("Opening your chat with Arjun");
      bird.carrying = true;
      await d.wait(160);
      const chat = bird.at("chat");
      await bird.fly([chat.x + chat.wide * 0.65, chat.y + chat.tall * 0.54], 820, 130, 0.36);
      bird.carrying = false;
      d.now({ gone: true });
      d.paid("Sent to Arjun");
      const sent = bird.at("sent");
      await bird.fly([sent.x + sent.wide - 42, sent.y + 1], 260, 40, 0.34);
      bird.left = true;
      bird.do("done");
      await d.wait(900);
    },
  },

  find: {
    start: { dropped: false, tidy: false },
    async play(d) {
      const { bird } = d, pile = bird.at("pile"), middle = pile.x + pile.wide / 2;
      d.status("Looking inside 60 files");
      await bird.fly([middle, pile.y + pile.tall / 2], 560, 60, 0.42);
      bird.do("think");
      await d.wait(520);
      await bird.fly([middle, pile.y + pile.tall / 2], 260, 44);   // one stamp, and the lot goes
      d.now({ dropped: true });
      await d.wait(760);
      d.now({ tidy: true });
      await bird.fly([middle, bird.at("matches").y], 420, 50, 0.34);
      d.paid("Three matches");
      bird.do("done");
      await d.wait(900);
    },
  },

  meet: {
    start: { notes: 0, asked: false, answered: false },
    async play(d) {
      const { bird } = d;
      d.now({ notes: 1 });
      const panel = bird.at("panel");
      d.status("Taking notes");
      // On the edge of the notes; on a phone they're under the faces, so it stays up on the Mac.
      if (panel.y < bird.at("lid").y + 60) await bird.fly([panel.x + panel.wide - 30, panel.y + 1], 560, 60, 0.36);
      bird.left = true;
      bird.do("listen");
      await d.wait(600);
      d.now({ notes: 2 });
      await d.wait(900);
      d.now({ asked: true });
      await d.wait(1100);
      bird.do("think");
      await d.wait(700);
      d.now({ answered: true });
      d.paid("Noted, with an answer ready");
      bird.do("done");
      await d.wait(900);
    },
  },

  remember: {
    start: { kept: 0 },
    async play(d) {
      const { bird } = d;
      d.status("Looking back over the week");
      for (let i = 0; i < 3; i += 1) {
        const said = bird.at(`promise${i}`), place = bird.at(`place${i}`);
        await bird.fly([said.x + 40, said.y - 1], 420, 50, 0.34);
        bird.left = false;
        await d.wait(90);
        d.now({ kept: i + 1 });
        await bird.fly([place.x + place.wide * 0.94, place.y + 20], 460, 40);
      }
      d.paid("Three, and where you said them");
      bird.do("done");
      await d.wait(900);
    },
  },
};

/** The first screen's things to try: their words and what happens. */
export const toTry = moments.filter((m) => plays[m.id]).map((m) => ({ ...m, ...plays[m.id] }));
