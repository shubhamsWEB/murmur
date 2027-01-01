// The guides: one page each for what people search for when they're looking for something like Murmur. Each is
// pre-rendered to its own address with its own title and description (scripts/prerender.mjs), listed in the sitemap,
// and linked from every page's footer. Facts about Murmur come from content.js; facts about other apps are dated.

// As checked on their own sites and pricing pages; say when, and check again before changing the numbers.
export const comparedOn = "November 2026";

export const guides = [
  {
    path: "/wispr-flow-alternative/",
    nav: "A free Wispr Flow alternative",
    title: "Murmur: a free, open-source Wispr Flow alternative",
    description: "Murmur is a free, open-source Wispr Flow alternative for Mac and Windows: dictation in any app with no word limit, its speech recognised on your computer.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Wispr Flow",
    lede: "Murmur does what you’d use Wispr Flow for, hold a key, talk, and it’s typed where your cursor is, in any app, and it’s free with no word limit. Your speech is turned into text on your own computer, not in the cloud, and the source is open for anyone to read.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Dictation in any app", "Hold fn on a Mac, or Ctrl and the Windows key on a PC, and talk. It’s typed in Slack, Mail, Notes, a browser or a code editor, with no weekly word limit."],
          ["Your words, as you said them", "By default nothing is reworded. Turn on AI cleanup and the ums and false starts go, and “no, make that Friday” is applied for you."],
          ["English, Hinglish and 25 more languages", "Mix Hindi and English and it’s typed in English letters. Or speak English, or any of 25 European languages."],
          ["More than dictation", "Ask about what’s on your screen, find a file by what’s in it, or hand it a whole job across your apps. On a Mac it also remembers who’s who and what you promised."],
        ],
      },
      {
        h2: "Murmur and the others, side by side",
        table: {
          head: ["", "Price", "Source code", "Where your speech becomes text"],
          rows: [
            ["Murmur", "Free, no word limit", "Open source (MIT)", "On your computer"],
            ["Wispr Flow", "Free up to 2,000 words a week, Pro $15 a month", "Closed", "In the cloud"],
            ["Superwhisper", "Free with local models, Pro $8.49 a month or $249.99 once", "Closed", "On your computer, or cloud models on Pro"],
            ["Apple Dictation", "Free, built into macOS", "Closed", "On your Mac or Apple’s servers, depending on the language"],
          ],
          note: `Prices as listed on each app’s own site in ${comparedOn}. Check theirs for the latest.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Nothing you say leaves your computer to be transcribed. English runs on NVIDIA’s Parakeet, on the Mac’s Neural Engine; Hinglish runs on Oriserve’s Whisper Hindi2Hinglish Apex. Each model downloads once, and after that Murmur works offline.",
          "There’s no account and nothing to pay for, and the whole app is open source under the MIT licence, so you can read every line, build it yourself, or send a fix.",
          "And it does more than type. “Open Slack”, “volume 30” and “PDF kholo” run at once. Bigger jobs, such as finding your resume and sending it to someone, are planned by Murmur Agent, a small model that runs on your Mac, or by your own Claude or OpenAI key if you prefer.",
        ],
      },
      {
        h2: "Where Wispr Flow may suit you better",
        paragraphs: [
          "Murmur has no phone app; it’s for your Mac and your PC. On a Mac it needs Apple silicon and macOS 14 or later. On Windows it does dictation, AI cleanup, voice commands, file search and meeting notes, and reads your screen and clicks for you; sending messages and memory are on the Mac for now. If you dictate mostly on your phone, a service that syncs across devices may suit you better.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. There’s no account, no subscription and no word limit, and it’s open source under the MIT licence."],
      ["Does Murmur need the internet?", "Only to download it and the models you choose. After that, dictation, cleanup, file search and quick commands work offline."],
      ["Can I use Murmur on Windows?", "Yes, on 64-bit Windows 10 and 11, with dictation, AI cleanup, voice commands and file search."],
      ["Does it type Hinglish?", "Yes. Mix Hindi and English as you speak and it’s typed in English letters."],
    ],
  },
  {
    path: "/cluely-alternative/",
    nav: "A free Cluely alternative",
    title: "Murmur: a free, open-source Cluely alternative for meetings",
    description: "Murmur is a free, open-source Cluely alternative for Mac and Windows: live answers and meeting notes beside your call, at no cost.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Cluely",
    lede: "Murmur does what you’d use Cluely for: it listens to your call, drafts answers you can read out while the question is still in the air, and keeps the notes. Its panel is kept out of shared screens and recordings, and Murmur tells you if your Mac can’t do that. It’s free, with nothing held back, it runs on Mac and Windows, and the source is open for anyone to read.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Live answers beside the call", "When someone asks you something, an answer appears while it’s being written: the main point first, then the details, an example, and working code when code was asked for. Or press one key to answer what was just said."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you. No bot joins the call, so nothing shows in the list of people either."],
          ["Notes worth keeping", "What was decided, who does what and by when, the numbers and names. Saved with the full transcript when the call ends, with a follow-up email drafted if you want one."],
          ["It sees the shared screen", "Ask about the slide or chart someone is presenting and Murmur answers from what’s on it."],
          ["Recap, follow-ups, what to say next", "Lost the thread? Ask for a recap. Want to dig in? Ask for follow-up questions. Or ask it anything privately, mid-call."],
          ["Your AI, your choice", "Answer with a model that runs on your own computer, with Murmur Cloud, or with Claude, OpenAI or Sarvam using your own key."],
        ],
      },
      {
        h2: "Murmur and Cluely, side by side",
        table: {
          head: ["", "Price", "Kept out of screen sharing", "Works on", "Source code"],
          rows: [
            ["Murmur", "Free", "Included", "Mac and Windows", "Open source (MIT)"],
            ["Cluely", "Free with limits, Pro $19.99 a month", "On the $149.99 a month plan", "Mac and iPhone", "Closed"],
          ],
          note: `Cluely’s prices and plans as listed on its own pricing page in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key, at that provider’s prices; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Nothing is held back for a higher plan, because there are no plans. Unlimited answers and unlimited notes are simply how Murmur works.",
          "You decide where your meeting goes. Speech can be turned into text on your own computer, and answers can come from a model on your computer too, so a whole meeting can stay on your machine. If you’d rather have Claude or OpenAI answer, the conversation goes to that provider with your own key. With Murmur Cloud it goes through Murmur’s server, which doesn’t store it.",
          "And meetings are one part of it. The same app types what you say in any app, answers questions about your screen, finds your files and carries out whole jobs across your apps.",
        ],
      },
      {
        h2: "Where Cluely may suit you better",
        paragraphs: [
          "Murmur has no phone app, and nothing to set up for a team. To use Claude or OpenAI you bring your own key, which takes a few minutes the first time. If you want one subscription with everything arranged for you, or notes on your phone, Cluely may suit you better.",
          "Whichever you use: tell the people you meet that you’re taking notes. In many places the law asks you to, and it’s the decent thing to do.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really a free Cluely alternative?", "Yes. Murmur is free and open source, with live answers and meeting notes included, in a panel kept out of screen sharing. If you answer with Claude, OpenAI or Sarvam, you pay that provider for what you use with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Is Murmur hidden from screen sharing?", "On Windows, yes. On a Mac its panel asks to be left out too, but on macOS 15 and later some apps can still show it. Murmur checks when a meeting starts and tells you; then share one window, not your whole screen. No bot joins your call."],
      ["Does Murmur work on Windows?", "Yes. Meeting notes and live answers work on 64-bit Windows 10 and 11, and on Macs with Apple silicon."],
      ["Which meeting apps does it work with?", "Any call on your computer: Zoom, Microsoft Teams, Google Meet in a browser, Slack huddles, Webex, Discord and others. Murmur listens to the call’s sound and your microphone, so there’s nothing to install in the meeting app."],
    ],
  },
  {
    path: "/ai-meeting-notes/",
    nav: "AI meeting notes, without a bot",
    title: "Free AI meeting notes for Mac and Windows, no bot | Murmur",
    description: "Murmur takes meeting notes on your Mac or PC without a bot joining the call: a transcript, decisions and action items for Zoom, Teams and Meet. Free.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "AI meeting notes,",
    hi: "without a bot in the call",
    lede: "Murmur takes notes from your own computer. It listens to the call’s sound and your microphone, writes down what’s said, and keeps notes as the meeting goes. Nothing joins the call, nothing is installed in Zoom or Teams, and when the call ends the notes are a file in your Documents folder.",
    sections: [
      {
        h2: "What the notes are like",
        points: [
          ["Decisions and action items", "What was decided, and who does what by when, as a checklist. Not “the team discussed the project”."],
          ["Shaped to the meeting", "An interview gets the questions asked and how you answered. A customer call gets their needs, concerns and next steps. A stand-up gets decisions and actions."],
          ["The details, kept", "Numbers, names, dates and terms as they were said. Small talk and “can you hear me” are left out."],
          ["A full transcript", "Everything that was said, by you and by them, with the time, saved under the notes."],
          ["A follow-up email", "One click drafts the email you’d send afterwards: thanks, what was agreed, and the next step."],
          ["Search every meeting", "Past meetings are listed and searched in Murmur, and each one is a plain Markdown file you can open anywhere."],
        ],
      },
      {
        h2: "How note-takers differ",
        table: {
          head: ["", "How it hears the call", "Where notes are kept", "Source code"],
          rows: [
            ["Murmur", "From your computer; nothing joins", "A file on your computer", "Open source (MIT)"],
            ["Bots that join the call (Otter, Fireflies and others)", "A participant everyone sees", "The service’s cloud", "Closed"],
            ["Granola", "From your computer; nothing joins", "The service’s cloud", "Closed"],
          ],
          note: `As each describes itself in ${comparedOn}. Check their sites for the latest.`,
        },
      },
      {
        h2: "How it works",
        paragraphs: [
          "When Zoom, Teams, a browser or another call app turns on your microphone, Murmur asks whether to take notes. Say yes and a panel opens beside the call, which only you see: it’s left out of screen sharing and recordings.",
          "Speech is turned into text on your own computer by default, in English, Hinglish or 25 more languages, or by Sarvam or OpenAI if you choose. The notes are written by the AI you pick: a model on your computer, Murmur Cloud, or Claude, OpenAI or Sarvam with your own key.",
          "During the call the same panel can answer questions you’re asked, recap what you missed, and suggest what to ask next.",
        ],
      },
    ],
    faq: [
      ["Does a bot join my meeting?", "No. Murmur listens from your own computer, so nothing is added to the call and nothing shows in the list of people."],
      ["Is it free?", "Yes. Murmur is free and open source. If notes are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Where are my meeting notes stored?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/granola-alternative/",
    nav: "A free Granola alternative",
    title: "Murmur: a free, open-source Granola alternative",
    description: "Murmur is a free, open-source Granola alternative for Mac and Windows: meeting notes without a bot, kept as files on your computer, plus live answers.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Granola",
    lede: "Like Granola, Murmur takes meeting notes from your own computer, with no bot in the call. Murmur is free with no limit on history, keeps your notes as plain files on your computer rather than in a cloud, and can also draft answers while the meeting is still going.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Notes from your own computer", "Murmur listens to the call’s sound and your microphone. Nothing joins the call, and nothing is installed in Zoom, Teams or Meet."],
          ["Decisions and action items", "What was decided, who does what and by when, the numbers and names, shaped to the kind of meeting it is. A full transcript is saved under the notes."],
          ["Live answers, too", "When someone asks you something, an answer you can read out appears beside the call while it’s being written. Ask for a recap or follow-up questions at any point."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you."],
        ],
      },
      {
        h2: "Murmur and Granola, side by side",
        table: {
          head: ["", "Price", "How it hears the call", "Where notes are kept", "Source code"],
          rows: [
            ["Murmur", "Free, no limits", "From your computer; nothing joins", "A file on your computer", "Open source (MIT)"],
            ["Granola", "Free with 30 days of history, Business $14 a user a month", "From your computer; nothing joins", "Granola’s cloud", "Closed"],
          ],
          note: `Their prices and plans as listed on their own sites in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Your notes are yours as files. Each meeting is a Markdown file in your Documents folder, with the full transcript, readable in any editor and by any tool, for as long as you keep it. There’s no 30-day window and no account.",
          "It helps during the meeting, not only after. When someone asks you something, Murmur drafts an answer beside the call, and it can answer about the slide or chart being shared.",
          "And you choose the AI, including one that runs on your own computer, so a meeting can stay on your machine from the first word to the last note.",
        ],
      },
      {
        h2: "Where Granola may suit you better",
        paragraphs: [
          "Granola lets you type your own notes during the meeting and builds on them, shares notes with a team, links to your calendar, and has phone apps. Murmur writes the notes for you and keeps them on one computer. If you want a shared team notebook, or notes on your phone, Granola may suit you better.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. Murmur is free and open source, with no limit on meetings or minutes. If notes and answers are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Does a bot join my meeting?", "No. Murmur listens from your own computer, so nothing is added to the call and nothing shows in the list of people."],
      ["Where are my notes kept?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/otter-alternative/",
    nav: "A free Otter alternative",
    title: "Murmur: a free Otter alternative, with no meeting bot",
    description: "Murmur is a free, open-source Otter alternative for Mac and Windows: AI meeting notes with no bot in the call, kept on your computer, plus live answers.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Otter",
    lede: "Murmur takes meeting notes the way Otter does, but from your own computer: no notetaker joins the call, nothing is uploaded to a notes service, and there’s no monthly cap. It’s free and open source, and it can also draft answers while the meeting is still going.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Notes from your own computer", "Murmur listens to the call’s sound and your microphone. Nothing joins the call, and nothing is installed in Zoom, Teams or Meet."],
          ["Decisions and action items", "What was decided, who does what and by when, the numbers and names, shaped to the kind of meeting it is. A full transcript is saved under the notes."],
          ["Live answers, too", "When someone asks you something, an answer you can read out appears beside the call while it’s being written. Ask for a recap or follow-up questions at any point."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you."],
        ],
      },
      {
        h2: "Murmur and Otter, side by side",
        table: {
          head: ["", "Price", "How it hears the call", "Where notes are kept", "Source code"],
          rows: [
            ["Murmur", "Free, no limits", "From your computer; nothing joins", "A file on your computer", "Open source (MIT)"],
            ["Otter", "Free for 300 minutes a month, Pro $16.99 a month", "Usually a notetaker that joins the call", "Otter’s cloud", "Closed"],
          ],
          note: `Their prices and plans as listed on their own sites in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Nobody sees a notetaker arrive. Murmur hears the call from your own computer, so there’s no extra participant, and nothing for the host to admit. You should still tell people you’re taking notes.",
          "Your notes stay with you. Each meeting is a Markdown file in your Documents folder with the full transcript. Speech can be turned into text on your own computer, and the notes can be written by a model on your computer too.",
          "It helps during the meeting, not only after. When someone asks you something, Murmur drafts an answer beside the call, in a panel kept out of screen sharing.",
        ],
      },
      {
        h2: "Where Otter may suit you better",
        paragraphs: [
          "Otter keeps a searchable team workspace in the cloud, can join and take notes for meetings you don’t attend, and has phone apps. Murmur is for one person on one computer, and it only takes notes when you’re in the meeting. If your team needs a shared, searchable record of every call, Otter may suit you better.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. Murmur is free and open source, with no limit on meetings or minutes. If notes and answers are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Does a bot join my meeting?", "No. Murmur listens from your own computer, so nothing is added to the call and nothing shows in the list of people."],
      ["Where are my notes kept?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/fireflies-alternative/",
    nav: "A free Fireflies alternative",
    title: "Murmur: a free Fireflies alternative, with no meeting bot",
    description: "Murmur is a free, open-source Fireflies alternative for Mac and Windows: AI meeting notes with no bot in the call, kept on your computer, plus live answers.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Fireflies",
    lede: "Murmur takes meeting notes the way Fireflies does, but from your own computer: no notetaker joins the call, nothing is uploaded to a notes service, and there’s no monthly cap. It’s free and open source, and it can also draft answers while the meeting is still going.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Notes from your own computer", "Murmur listens to the call’s sound and your microphone. Nothing joins the call, and nothing is installed in Zoom, Teams or Meet."],
          ["Decisions and action items", "What was decided, who does what and by when, the numbers and names, shaped to the kind of meeting it is. A full transcript is saved under the notes."],
          ["Live answers, too", "When someone asks you something, an answer you can read out appears beside the call while it’s being written. Ask for a recap or follow-up questions at any point."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you."],
        ],
      },
      {
        h2: "Murmur and Fireflies, side by side",
        table: {
          head: ["", "Price", "How it hears the call", "Where notes are kept", "Source code"],
          rows: [
            ["Murmur", "Free, no limits", "From your computer; nothing joins", "A file on your computer", "Open source (MIT)"],
            ["Fireflies", "Free with limits, Pro $10 a seat a month billed yearly", "Usually a notetaker that joins the call", "Fireflies’s cloud", "Closed"],
          ],
          note: `Their prices and plans as listed on their own sites in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Nobody sees a notetaker arrive. Murmur hears the call from your own computer, so there’s no extra participant, and nothing for the host to admit. You should still tell people you’re taking notes.",
          "Your notes stay with you. Each meeting is a Markdown file in your Documents folder with the full transcript. Speech can be turned into text on your own computer, and the notes can be written by a model on your computer too.",
          "It helps during the meeting, not only after. When someone asks you something, Murmur drafts an answer beside the call, in a panel kept out of screen sharing.",
        ],
      },
      {
        h2: "Where Fireflies may suit you better",
        paragraphs: [
          "Fireflies keeps a searchable team library in the cloud, connects to CRMs and other tools, and can join meetings from your calendar by itself. Murmur is for one person on one computer, and it only takes notes when you’re in the meeting. If your team needs a shared, searchable record of every call, Fireflies may suit you better.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. Murmur is free and open source, with no limit on meetings or minutes. If notes and answers are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Does a bot join my meeting?", "No. Murmur listens from your own computer, so nothing is added to the call and nothing shows in the list of people."],
      ["Where are my notes kept?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/fathom-alternative/",
    nav: "A free Fathom alternative",
    title: "Murmur: a free Fathom alternative, with no meeting bot",
    description: "Murmur is a free, open-source Fathom alternative for Mac and Windows: AI meeting notes with no bot in the call, kept on your computer, plus live answers.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Fathom",
    lede: "Murmur takes meeting notes the way Fathom does, but from your own computer: no notetaker joins the call, nothing is uploaded to a notes service, and there’s no monthly cap. It’s free and open source, and it can also draft answers while the meeting is still going.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Notes from your own computer", "Murmur listens to the call’s sound and your microphone. Nothing joins the call, and nothing is installed in Zoom, Teams or Meet."],
          ["Decisions and action items", "What was decided, who does what and by when, the numbers and names, shaped to the kind of meeting it is. A full transcript is saved under the notes."],
          ["Live answers, too", "When someone asks you something, an answer you can read out appears beside the call while it’s being written. Ask for a recap or follow-up questions at any point."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you."],
        ],
      },
      {
        h2: "Murmur and Fathom, side by side",
        table: {
          head: ["", "Price", "How it hears the call", "Where notes are kept", "Source code"],
          rows: [
            ["Murmur", "Free, no limits", "From your computer; nothing joins", "A file on your computer", "Open source (MIT)"],
            ["Fathom", "Free with limits, Premium $20 a month", "A notetaker that joins the call (bot-free capture in beta on Mac)", "Fathom’s cloud", "Closed"],
          ],
          note: `Their prices and plans as listed on their own sites in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "Nobody sees a notetaker arrive. Murmur hears the call from your own computer, so there’s no extra participant, and nothing for the host to admit. You should still tell people you’re taking notes.",
          "Your notes stay with you. Each meeting is a Markdown file in your Documents folder with the full transcript. Speech can be turned into text on your own computer, and the notes can be written by a model on your computer too.",
          "It helps during the meeting, not only after. When someone asks you something, Murmur drafts an answer beside the call, in a panel kept out of screen sharing.",
        ],
      },
      {
        h2: "Where Fathom may suit you better",
        paragraphs: [
          "Fathom records video of the call, shares clips and summaries with a team, and connects to CRMs. Murmur is for one person on one computer, and it only takes notes when you’re in the meeting. If your team needs a shared, searchable record of every call, Fathom may suit you better.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. Murmur is free and open source, with no limit on meetings or minutes. If notes and answers are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Does a bot join my meeting?", "No. Murmur listens from your own computer, so nothing is added to the call and nothing shows in the list of people."],
      ["Where are my notes kept?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/final-round-ai-alternative/",
    nav: "A free Final Round AI alternative",
    title: "Murmur: a free, open-source Final Round AI alternative",
    description: "Murmur is a free, open-source alternative to Final Round AI for Mac and Windows: live answers and notes beside any call.",
    kicker: "Free and open source, for Mac and Windows",
    h1: "A free, open-source alternative to",
    hi: "Final Round AI",
    lede: "Murmur gives you what Final Round AI’s copilot does, an answer beside the call while the question is still in the air, for any meeting and not only interviews. It’s free and open source, and you choose the AI that answers.",
    sections: [
      {
        h2: "What you get, free",
        points: [
          ["Notes from your own computer", "Murmur listens to the call’s sound and your microphone. Nothing joins the call, and nothing is installed in Zoom, Teams or Meet."],
          ["Decisions and action items", "What was decided, who does what and by when, the numbers and names, shaped to the kind of meeting it is. A full transcript is saved under the notes."],
          ["Live answers, too", "When someone asks you something, an answer you can read out appears beside the call while it’s being written. Ask for a recap or follow-up questions at any point."],
          ["Kept out of screen sharing", "Murmur’s panel is left out of shared screens and recordings. On macOS 15 and later some apps can still show it, so Murmur checks on your Mac and tells you."],
        ],
      },
      {
        h2: "Murmur and Final Round AI, side by side",
        table: {
          head: ["", "Price", "Kept out of screen sharing", "Works on", "Source code"],
          rows: [
            ["Murmur", "Free, no limits", "Included", "Mac and Windows", "Open source (MIT)"],
            ["Final Round AI", "Preparation free; live copilot from $25 a month", "Stealth Mode on Pro", "Mac and Windows", "Closed"],
          ],
          note: `Their prices and plans as listed on their own sites in ${comparedOn}. Check theirs for the latest. With Murmur, a cloud AI is paid for with your own key; a model on your computer costs nothing, and Murmur Cloud is free up to a monthly allowance.`,
        },
      },
      {
        h2: "Where Murmur is different",
        paragraphs: [
          "It isn’t built around interviews. The same panel helps in a customer call, a design review or a stand-up: answers when you’re asked something, a recap when you lose the thread, and notes at the end.",
          "It knows your material. Tell it what the meeting is about and add your resume, the job description or a spec, and answers draw on them. For a coding question it writes working code first, then how to talk it through.",
          "You choose the AI, including a model on your own computer, and nothing is held back for a paid plan.",
        ],
      },
      {
        h2: "Where Final Round AI may suit you better",
        paragraphs: [
          "Final Round AI has mock interviews, practice with feedback and a preparation checklist built around a job search. Murmur has none of those; it helps in the live call and keeps the notes.",
          "A word on interviews: many employers don’t allow AI help in them, and some ask you to confirm you aren’t using any. Use Murmur where it’s allowed, such as practice, open-book interviews, or your own notes afterwards, and be honest about it when asked.",
        ],
      },
    ],
    faq: [
      ["Is Murmur really free?", "Yes. Murmur is free and open source, with no limit on meetings or minutes. If notes and answers are written by Claude, OpenAI or Sarvam, you pay that provider with your own key; a model on your own computer costs nothing, and Murmur Cloud is free up to a monthly allowance."],
      ["Is Murmur hidden from screen sharing?", "On Windows, yes. On a Mac its panel asks to be left out too, but on macOS 15 and later some apps can still show it. Murmur checks when a meeting starts and tells you; then share one window, not your whole screen. No bot joins your call."],
      ["Where are my notes kept?", "In Documents › Murmur Meetings on your own computer, one Markdown file per meeting with the notes and the transcript. Murmur keeps no copy anywhere else."],
      ["Should I tell people I’m taking notes?", "Yes. Tell the people in the meeting; in many places the law asks you to before anything is recorded or transcribed."],
    ],
  },
  {
    path: "/voice-typing-mac/",
    nav: "Voice typing on Mac",
    title: "Voice typing on Mac: free dictation in any app | Murmur",
    description: "Free voice typing for Mac: hold fn, talk, and Murmur types in any app, in English, Hinglish or 25 more languages. It runs on your Mac, with no account.",
    kicker: "For Macs with Apple silicon, on macOS 14 or later",
    h1: "Voice typing on your Mac,",
    hi: "in any app",
    lede: "Hold fn, say what you want to write, and let go. Murmur types it where your cursor is: an email, a Slack message, a document, a search box, a line of code. It’s free, and the speech model runs on your Mac.",
    sections: [
      {
        h2: "How it works",
        steps: [
          ["Hold fn and talk.", "A small capsule at the bottom of the screen shows Murmur is listening. Double-tap fn to talk hands-free, and tap again to stop."],
          ["Let go.", "Your speech becomes text on the Neural Engine, with NVIDIA’s Parakeet for English. The audio is held in memory only while it’s transcribed."],
          ["It’s typed where your cursor is.", "Murmur fits the spacing, the capital letter and the full stop to the sentence around your cursor, so it reads as if you’d typed it."],
        ],
      },
      {
        h2: "More than the Mac’s own dictation",
        points: [
          ["AI cleanup, if you want it", "Off until you turn it on. Then the ums and false starts go, and corrections like “no, Thursday” are applied, without rewording what you said."],
          ["Hinglish, typed in English letters", "Speak the way you talk at work, Hindi and English mixed, and it’s typed as you said it."],
          ["Commands with the same key", "“Open Slack”, “volume 30”, “summarise this page”: clear commands run at once, and Murmur tells writing from asking on its own."],
          ["Rewrite what you’ve selected", "Select text and say “make this shorter” or “translate this to Hindi”."],
        ],
      },
      {
        h2: "Works where you write",
        paragraphs: [
          "Murmur types into any app that takes text, through the Mac’s Accessibility features: Mail, Messages, Slack, WhatsApp, Notion, Google Docs in a browser, Xcode, Visual Studio Code and Terminal. You allow Accessibility once, when you set it up.",
          "The Mac’s own dictation is fine for a quick sentence. Murmur adds cleanup, Hinglish, commands, file search and a memory of your work, and keeps all of it on your Mac.",
        ],
      },
      {
        h2: "Set up in five minutes",
        steps: [
          ["Download Murmur and open it.", "It’s signed and notarized by Apple, and it moves itself to your Applications folder."],
          ["Choose how you speak.", "English, Hinglish or one of 25 European languages. Only that model downloads."],
          ["Allow the microphone and Accessibility.", "Then hold fn and talk."],
        ],
      },
    ],
    faq: [
      ["Which Macs does Murmur work on?", "Macs with Apple silicon (M1 or later) on macOS 14 or later."],
      ["Does voice typing work offline?", "Yes. Once the speech model has downloaded, dictation works without the internet."],
      ["Does Murmur listen all the time?", "No. Only while you hold the key, or after you double-tap it for hands-free, until you tap again. Esc cancels."],
      ["Can I change the key?", "Yes. In Settings, the talk key can be fn, Right ⌥ or Right ⌘."],
    ],
  },
  {
    path: "/voice-typing-windows/",
    nav: "Voice typing on Windows",
    title: "Free voice typing for Windows 10 and 11 | Murmur",
    description: "Free, open-source voice typing for Windows 10 and 11: hold Ctrl and the Windows key, talk, and Murmur types in any app. Its speech models run on your PC.",
    kicker: "For 64-bit Windows 10 and 11",
    h1: "Voice typing for Windows,",
    hi: "free and private",
    lede: "Hold Ctrl and the Windows key, say what you want to write, and let go. Murmur types it in whatever app you’re in. Its speech models run on your PC, it installs for your account without admin rights, and it updates itself.",
    sections: [
      {
        h2: "What Murmur does on Windows",
        points: [
          ["Dictation in any app", "Outlook, Teams, Word, Slack, a browser, a code editor: wherever your cursor is."],
          ["AI cleanup", "Turn it on and the ums and false starts go, without rewording what you said."],
          ["Voice commands", "Open apps, change settings, control media and volume, or rewrite, translate or summarise the text you’ve selected."],
          ["File search", "Find a file by what’s inside it, and words in images too."],
        ],
      },
      {
        h2: "On Windows and on a Mac",
        parity: true,
      },
      {
        h2: "Installing it",
        steps: [
          ["Download the installer and run it.", "It installs for your account, with no admin rights needed."],
          ["If Windows warns you, choose to keep it.", "The installer isn’t code-signed yet. In Chrome’s downloads, choose Keep; if SmartScreen says it protected your PC, click More info, then Run anyway."],
          ["Choose how you speak, and hold Ctrl and the Windows key.", "English, Hinglish or one of 25 European languages. Only that model downloads."],
        ],
      },
    ],
    faq: [
      ["Is Murmur free on Windows?", "Yes, with no account and no subscription. It’s open source under the MIT licence."],
      ["How is it different from Windows voice typing (Win + H)?", "Windows’ own voice typing is fine for a quick note. Murmur adds AI cleanup, Hinglish, voice commands and file search, and its speech models run on your PC."],
      ["Does it work offline?", "Yes, once the speech model you chose has downloaded."],
      ["Why does Windows warn about the installer?", "It isn’t code-signed yet. The source is open on GitHub, and the Mac app is signed and notarized by Apple."],
    ],
  },
  {
    path: "/hinglish-voice-typing/",
    nav: "Hinglish voice typing",
    title: "Hinglish voice typing on Mac and Windows, free | Murmur",
    description: "Speak Hindi and English mixed, the way you talk, and Murmur types it in English letters in any app, on Mac and Windows. Free, and it runs on your computer.",
    kicker: "Hindi and English, mixed as you speak",
    h1: "Voice typing that keeps",
    hi: "your Hinglish",
    lede: "Most dictation makes you pick Hindi or English. Murmur doesn’t: say “kal ki meeting 3 baje shift kar do” and that’s what’s typed, in English letters, in WhatsApp, Slack, an email or a document. It’s free, on Mac and Windows, and the model runs on your own computer.",
    sections: [
      {
        h2: "Typed the way you said it",
        examples: [
          ["Kal ki meeting 3 baje shift kar do, aur Priya ko bhi bata dena.", "In a Slack message"],
          ["Bhai, deck thoda late hoga, client ka feedback abhi aaya hai.", "In WhatsApp"],
          ["Invoice next week tak bhej denge, please confirm kar dijiye.", "In an email"],
        ],
      },
      {
        h2: "How Murmur does it",
        paragraphs: [
          "When you choose Hinglish, Murmur downloads Oriserve’s Whisper Hindi2Hinglish Apex, a speech model trained on Hindi and English spoken together, about 1 GB. It runs on your computer, so what you say isn’t sent anywhere to be transcribed.",
          "It types in English letters, the way most people write Hinglish in chats and email. Commands understand it too: “PDF kholo” opens the PDF, and “Slack kholo” opens Slack.",
        ],
      },
      {
        h2: "Where it helps",
        paragraphs: [
          "Most of us don’t write the way we talk. A quick reply to a colleague, a note to the family group, a reminder to yourself: in Hinglish they’re faster to say than to type, and Murmur keeps the words you chose, in English letters, spelled the way you’d write them in a chat.",
          "It works in any app you can type in, on a Mac with fn and on Windows with Ctrl and the Windows key, so the same habit carries from WhatsApp Web to Gmail to a work document.",
        ],
      },
      {
        h2: "Setting it up",
        steps: [
          ["Download Murmur and open it.", "On a Mac or a Windows PC. There’s no account to make."],
          ["Choose Hinglish as how you speak.", "The Hinglish model, about 1 GB, downloads once. You can switch to English later in Settings."],
          ["Hold the key and talk.", "fn on a Mac, Ctrl and the Windows key on a PC. Let go, and it’s typed where your cursor is."],
        ],
      },
      {
        h2: "Also in Murmur",
        points: [
          ["AI cleanup", "Takes out the ums and applies your corrections, without rewording what you said."],
          ["English and 25 European languages", "Switch to English, or one of 25 European languages, in Settings."],
          ["Commands and file search", "Open apps, change the volume, or find a file by what’s in it, with the same key."],
        ],
      },
    ],
    faq: [
      ["Does Murmur type in Devanagari?", "No. Hinglish is typed in English letters, the way it’s usually written in chats and email."],
      ["Does Hinglish work on Windows?", "Yes, on Windows 10 and 11 as well as on a Mac."],
      ["Does it work offline?", "Yes, once the Hinglish model has downloaded."],
      ["Is it free?", "Yes. Murmur is free and open source, with no account."],
    ],
  },
  {
    path: "/offline-speech-to-text/",
    nav: "Offline, private speech to text",
    title: "Offline, private speech to text for Mac and Windows | Murmur",
    description: "Murmur turns speech into text on your own computer, with no account and no upload. Free and open source for Mac and Windows; it works offline once set up.",
    kicker: "Nothing you say is uploaded to be transcribed",
    h1: "Speech to text that",
    hi: "stays on your computer",
    lede: "Murmur turns your speech into text on your own Mac or PC. There’s no account, nothing you say is uploaded to be transcribed, and once its models have downloaded it works offline. It’s free and open source, so you don’t have to take our word for it.",
    sections: [
      {
        h2: "Which models run where",
        models: true,
      },
      {
        h2: "What never leaves your computer",
        points: [
          ["Your voice", "The audio is held in memory only while it’s transcribed, then it’s gone."],
          ["Your files", "File search indexes only the folders you choose, on your computer."],
          ["Your memory", "What Murmur remembers is kept on your Mac. Your other AI tools can read it only if you connect them."],
        ],
      },
      {
        h2: "When the cloud is used, and only if you choose",
        paragraphs: [
          "Dictation, cleanup, file search and quick commands never need it. For bigger jobs, Murmur Agent plans the steps on your Mac; if you’d rather, you can give Murmur your own Claude or OpenAI key, and then what the job needs goes to that provider.",
          "On a Mac, Murmur can also read what you worked on with your own key, to remember it better. Email addresses, phone and account numbers and booking references are taken out first, and banking, health, ID and password pages are never sent.",
        ],
      },
    ],
    faq: [
      ["Does Murmur listen all the time?", "No. Only while you hold the key, or after you double-tap it for hands-free, until you tap again."],
      ["Does it work without the internet?", "Yes. After the models you chose have downloaded, dictation, cleanup, file search and quick commands work offline."],
      ["Can I check what it does?", "Yes. Murmur is open source under the MIT licence; every line is on GitHub."],
      ["Does it record my screen?", "No video, ever. Only if you turn on Remember what I work on does it read the text of the window you’re working in, on your Mac."],
    ],
  },
];
