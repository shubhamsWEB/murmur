import { isOut, repo } from "./release";

export const github = `https://github.com/${repo}`;

// The page's words, kept apart from its layout. Every example uses made-up names.

// The bar's links: a page, a place on the home page, and GitHub.
export const links = [["/features/", "Features"], ["#privacy", "Privacy"], [github, "GitHub"]];

// What the key does. The home page lets you try the ones with a `word`, which ends its headline: `line` says it in a
// sentence, `says` is on the key (`tap`: pressed, not said, as in the app), and `after` is what happened, for anyone who can't see it (home/Stage.jsx and
// Scenes.jsx draw them, play/plays.js runs them). `about` is the whole of it in words (Features.jsx).
export const moments = [
  { id: "type", name: "Type", word: "typed.", says: "Paneer roll please, no onions.",
    line: "Hold a key and talk. Your words go where your cursor is, in any app.",
    after: "Your words are typed into the chat where your cursor was.",
    about: "Your words go in where the cursor is, in any app. Most people talk about three times faster than they type." },
  { id: "reply", name: "Reply", says: "yes but after 5", tap: true,
    about: "Click in a reply box and tap the key once. Murmur reads the conversation and writes your answer. You send it. On the Mac." },
  { id: "ask", name: "Ask", word: "answered.", says: "What does this want from me?",
    line: "Ask about anything on your screen. It reads to the end, so you don’t have to.",
    after: "Murmur read the mail to the end: “Priya needs the Q3 deck with the new pricing slide, by Friday, 4 pm.”",
    about: "It reads what’s in front of you, right to the end, and answers beside your work." },
  { id: "do", name: "Do", word: "done.", says: "Send my latest resume to Arjun on WhatsApp.",
    line: "Give it the whole job. It finds the file, opens the chat and sends it. On the Mac for now.",
    after: "Murmur found the one you edited yesterday, opened your chat with Arjun and sent it.",
    about: "It opens apps, clicks, types and fills in forms, and checks its own work. It asks before it pays or deletes, and before it sends anything you didn’t ask for." },
  { id: "find", name: "Find", word: "found.", says: "My cat on the blue sofa.",
    line: "Describe a file the way you remember it. It looks inside documents and photos.",
    after: "Three matches: two photos of the cat on the sofa, and Sofa invoice.pdf, because its first page says “colour: Blue Lagoon”.",
    about: "Describe a file the way you remember it. It searches inside documents, recordings and photos, in folders you choose." },
  { id: "meet", name: "Meet", word: "noted.", says: "Take notes", tap: true,
    line: "It takes notes on your calls, and has an answer ready when someone asks you. No bot joins.",
    after: "What was decided is in the notes, and an answer to Priya’s question is beside the call.",
    about: "It takes the notes and drafts an answer when someone asks you something. No bot joins the call." },
  { id: "remember", name: "Remember", word: "remembered.", says: "What did I promise this week?",
    line: "It keeps what you promised, and where you said it. On the Mac.",
    after: "Three things, each with where you said it: the deck for Priya by Friday, Arjun’s pull request, and a call back to the accountant.",
    about: "People, promises and plans, from the apps you turn on. On the Mac." },
];

// What's on the screen in them: the mail (the second part of a line is what Murmur stops at), the folder, and what was
// promised, where.
export const longMail = [
  "Hi,",
  "Hope you’re well. Hope the move went well, and that the plants made it.",
  "Please thank your mother for the pickle. It is gone.",
  ["Anyway. ", "Please add the new pricing slide", ", the one we talked about by the lift."],
  "The office has a new coffee machine. Nobody has worked it out. There is a sign-up sheet.",
  ["Also, could I have the deck ", "by Friday, 4 pm", ", so I can share it with finance?"],
  "My cousin is getting married in March, in case I forget to mention it again.",
  "We’ve had rain here at last. We have now had plenty of it.",
  "No rush on the rest. I think that was the rest.",
  "Warmly, Priya",
  "P.S. The lift is out again.",
];
export const resumes = ["Resume.pdf", "Resume final.pdf", "Resume FINAL use this.pdf", "Resume 2026.pdf"];
export const promises = [
  ["“I’ll get you the deck by Friday”", "Slack", "Priya, Monday"],
  ["“I’ll look at it tonight”", "GitHub", "Arjun’s pull request, Tuesday"],
  ["“I’ll call you back tomorrow”", "Mail", "The accountant, Tuesday"],
];

// How speech becomes text, as the flock shows it (home/Flight.jsx).
export const hearing = [
  ["You talk the way you think, all at once."],
  ["Your voice, heard by a model on your own computer."],
  ["The “um” goes, and so does the time you changed.", "With AI cleanup on. It’s off until you want it."],
  ["Typed where your cursor is, in any app."],
];

// The rest of the home page's things to say: Live's two, one after the other, a reminder, and one with the Wi-Fi off.
export const liveLines = ["Compare these two flats.", "And the one in Indiranagar."];
export const laterLine = "Remind me in 20 minutes to leave for the station.";
export const secret = "It was me. I ate the last jalebi.";

export const scheduleExamples = ["Remind me in 20 minutes to leave for the station", "Every weekday at 9:30, open my calendar", "Tomorrow at 8 am, summarise my unread emails", "Every hour, remind me to stretch"];

// Murmur's voice (home/Speaking.jsx): what was asked, whose voice, how long the recording is (public/media/voice, in
// seconds), its words with the second each starts, and how loud it is over 72 equal moments, 0 to 9. The English ones
// were made by the app's own voice engine (murmur-engine voice-service), the Hinglish one by Sarvam's Bulbul v3, which
// the app uses for it. The first is the answer to the two flats above it on the page.
export const spoken = [
  { id: "flats", asked: "Which flat should I take?", voice: "Murmur’s own voice", lang: "en", length: 8.12,
    words: [["HSR", 0.1], ["saves", 0.67], ["₹3,500", 1.09], ["a", 2.77], ["month.", 2.82], ["Koramangala", 4.18], ["saves", 4.86], ["you", 5.32], ["about", 5.4], ["17", 5.67], ["minutes", 6.14], ["on", 6.6], ["foot", 6.72], ["each", 6.97], ["way.", 7.19]],
    loud: [8,6,5,9,8,8,4,6,4,2,4,7,9,8,5,4,8,7,5,6,6,4,2,5,6,4,3,1,0,0,0,0,0,0,0,0,0,8,8,8,8,6,4,3,5,4,3,5,8,8,3,7,5,4,5,5,4,2,5,4,5,4,3,3,5,2,0,0,0,0,0,0] },
  { id: "promises", asked: "What did I promise this week?", voice: "Murmur’s own voice", lang: "en", length: 7.78,
    words: [["You", 0.09], ["promised", 0.18], ["three", 0.66], ["things.", 0.86], ["The", 1.69], ["Q3", 1.76], ["deck", 2.27], ["for", 2.49], ["Priya", 2.61], ["by", 2.97], ["Friday,", 3.13], ["Arjun’s", 3.98], ["pull", 4.34], ["request,", 4.58], ["and", 5.57], ["a", 5.66], ["call", 5.72], ["back", 6.02], ["to", 6.31], ["the", 6.42], ["accountant.", 6.54]],
    loud: [3,6,6,8,9,6,4,6,6,4,2,4,2,0,0,7,7,6,6,4,6,9,9,6,5,5,9,9,8,1,9,6,6,3,0,0,4,9,6,6,3,6,5,5,8,9,4,4,1,0,0,9,7,3,8,9,9,9,4,5,6,3,5,3,3,3,1,0,0,0,0,0] },
  { id: "hinglish", asked: "Kal meeting kitne baje hai?", voice: "Sarvam’s voice", lang: "hi-Latn", length: 5.1,
    words: [["Kal", 0.24], ["subah", 0.44], ["saade", 0.78], ["das", 1.11], ["baje", 1.38], ["Priya", 1.73], ["ke", 2.04], ["saath.", 2.17], ["Zoom", 3.06], ["ka", 3.39], ["link", 3.54], ["calendar", 3.82], ["mein", 4.27], ["hai.", 4.42]],
    loud: [0,0,0,9,9,4,4,6,5,9,7,3,9,8,5,4,9,9,3,2,6,5,6,4,2,5,9,9,1,6,4,3,9,7,1,0,0,0,0,0,0,0,0,4,5,6,4,3,9,8,7,7,4,1,9,8,6,6,6,5,4,7,3,4,3,1,0,0,0,0,0,0] },
];

// Settings by asking: the example's rows, and what can be said, with Murmur's own replies (the app's OwnSettings.swift).
export const settingRows = [["speak", "Speak answers", "On"], ["pace", "Speaking pace", "Normal"], ["grammar", "Fix grammar", "Off"]];
const quiet = "Okay, I’ll stay quiet. My answers show on screen. Say “start speaking” to hear me again.";
const already = "I’m already quiet. My answers show on screen. Say “start speaking” to hear me again.";
export const settingAsks = [
  { said: "Don’t speak from now on", id: "speak", to: "Off", reply: quiet, already },
  { said: "Start speaking", id: "speak", to: "On", reply: "Okay, I’ll read my answers out to you.", already: "I already read my answers out to you." },
  { said: "Talk slower", id: "pace", to: "Slower", reply: "Okay, I’ll talk slower." },
  { said: "Turn on grammar fixing", id: "grammar", to: "On", reply: "Fix grammar is on now.", already: "Fix grammar is already on." },
  { said: "Bolna band karo", id: "speak", to: "Off", reply: quiet, already },
];

// Live mode, in words (Features.jsx): what the bird does, its caption, and what each
// means. `ask` is the card that comes up when a task waits for you.
export const live = [
  { look: "listening", name: "Listening", text: "It leans in, with rings at its feet.", caption: "Compare these two flats", bars: true },
  { look: "thinking", name: "Thinking", text: "It looks up at three dots while it works out the next step.", caption: "Thinking", dot: true },
  { look: "working", name: "Working", text: "The light behind it pulses, and it names each step.", caption: "Clicking “Compare”", dot: true },
  { look: "resting", tone: "waiting", name: "Waiting for you", text: "An amber light, with what to do and two buttons. It carries on after.", ask: "Sign in to the site, then I’ll carry on." },
  { look: "resting", tone: "done", name: "Done", text: "It hops, with a green check mark, and the answer stays on your screen.", caption: "Opened both, side by side", dot: true },
  { look: "resting", tone: "problem", name: "Didn’t work", text: "A red light, with what happened. Say “continue” to try again.", label: "Didn’t work", caption: "The page didn’t load" },
];

// Meetings, step by step (home/Meetings.jsx shows each on the call), and what else they do.
export const meetingSteps = [
  ["It listens", "Both sides are written down as they’re said."],
  ["Priya asks you something", "Murmur waits until she’s finished, then starts writing."],
  ["You read it out in your own words", "The main point first, then the details in the order you’d say them."],
  ["The notes are kept", "What was decided and who does what, with a follow-up email drafted if you want one."],
];
export const meetingFacts = [
  ["Who said what", "It tells the voices apart and gives each person their own lines. Name a voice once and Murmur knows it next time."],
  ["Any language, translated", "It works out what each side speaks and shows you subtitles in yours. On the Mac."],
  ["Speak to them in theirs", "Hold a key and talk. Murmur says it on the call in their language, through a free virtual microphone. On the Mac."],
  ["Notes you can check", "Every point links to the lines it came from. Play the call back from any of them. On the Mac."],
];

// What you can ask memory: the question, the answer, and where each part came from.
export const memoryExamples = [
  ["When’s my flight?", "Sunday at 10:15 from Bengaluru, Terminal 1. Check-in closes at 09:15.", [["Booking email", "14 December"]]],
  ["What did I promise this week?", "The Q3 deck for Priya by Friday, Arjun’s pull request, and a call back to the accountant.", [["Slack, Priya", "Monday"], ["GitHub, Arjun", "Tuesday"], ["Mail, the accountant", "Tuesday"]]],
  ["Has Arjun replied?", "Not yet. You emailed him on Tuesday about the launch date, three days ago.", [["Mail, sent", "Tuesday, 16:20"]]],
  ["What was I doing yesterday?", "Three hours on the payments release, a call with Arjun about the launch, and the new pricing page.", [["Xcode", "3 h 05 min"], ["Zoom", "25 min"], ["Figma", "1 h 10 min"]]],
];
export const memoryApps = ["Claude Code", "Claude Desktop", "Cursor", "Codex", "VS Code", "Windsurf", "Gemini CLI", "LM Studio", "Cline"];

// What this visitor did on the page, as the end of "On this page you've already…" (home/Get.jsx).
export const didHere = {
  type: () => "saved your lunch",
  ask: () => "read a very long mail",
  do: () => "sent the right resume",
  find: () => "found the cat",
  meet: () => "written up a call",
  remember: () => "remembered three promises",
  live: () => "compared three flats",
  later: () => "left for the station on time",
  languages: (how) => `written ${how} the way you said it`,
  privacy: (how) => (how === "off" ? "talked with the Wi-Fi off" : "owned up about the jalebi"),
};

// Languages, played (home/Languages.jsx). `says`: something said in it. `guess`: what a keyboard's autocorrect makes of
// the same sounds, word for word, so that each word can be put right.
export const languages = [
  { name: "Hinglish", english: "Hinglish", lang: "hi-Latn", says: "kal meeting 5 baje rakhte hain", guess: "Cal meeting 5 badge rather gain" },
  { name: "हिन्दी", english: "Hindi", lang: "hi", says: "मैं दस मिनट में पहुँच रहा हूँ।", guess: "Main dad minute mine punch Tahoe moon." },
  { name: "Français", english: "French", lang: "fr", says: "Je serai là dans dix minutes.", guess: "He serial la Dan’s fix minutes." },
  { name: "Deutsch", english: "German", lang: "de", says: "Ich schicke dir die Folien heute Abend.", guess: "Itch chicken dirt die foliage haute amend." },
];

// What the same things cost elsewhere, a month, each from its own site (guides.js has the full comparisons, dated).
export const receipt = [
  ["Voice typing", "Wispr Flow Pro", 15, "/wispr-flow-alternative/"],
  ["Meeting notes", "Otter Pro", 16.99, "/otter-alternative/"],
  ["Answers on a call", "Cluely Pro", 19.99, "/cluely-alternative/"],
];

export const privacyLedger = [
  ["Stays with you", ["Your voice, and the text it becomes", "Your files, and the index of what’s in them", "Your dictation history", "Everything Murmur remembers"]],
  ["Leaves if you choose it", [
    "A command and the screen text it needs, with Murmur Cloud or your own Claude, OpenAI or Sarvam key",
    "A picture of a window that can’t be read as text, with Murmur Cloud, unless you keep pictures on your Mac",
    "Your audio, if you pick an online speech model",
    "What was said in a meeting, if a cloud AI writes the notes",
    "A Hindi or Hinglish answer’s text, if Sarvam reads it out with your key",
    "Memory, only with your own key and only if you turn that on",
  ]],
];

// [what it does, the keys on a Mac, the keys on Windows (null: not there yet)]
export const shortcuts = [
  ["Hold to talk", ["fn"], ["Ctrl", "⊞"]],
  ["Hands-free, tap twice", ["fn", "fn"], ["Ctrl", "⊞"]],
  ["Write my reply, tap once", ["fn"], null],
  ["Only type what I say", ["fn", "⇧"], ["Ctrl", "⊞", "Shift"]],
  ["This is a command", ["fn", "⌃"], ["Ctrl", "⊞", "Alt"]],
  ["Search my files", ["⇧", "⌘", "space"], ["Ctrl", "Shift", "Space"]],
  ["Stop", ["esc"], ["Esc"]],
];

export const models = [
  ["Dictation in English", "NVIDIA Parakeet", "Runs on the Neural Engine. Your audio is held in memory only while it’s transcribed."],
  ["Dictation in Hinglish", "Oriserve Whisper Hindi2Hinglish Apex", "Hindi and English, mixed as you speak, typed in English letters. About 1 GB."],
  ["25 European languages", "NVIDIA Parakeet Ultra", "From Bulgarian to Ukrainian. About 630 MB."],
  ["File search and memory", "Google EmbeddingGemma", "Finds files, and memories, by what they mean. Indexes only the folders you choose."],
  ["Memory", "Qwen3 4B, built in", "Turns what you work on into memories, threads and plans. 2.5 GB, run by Murmur itself, no Ollama. Or your own Claude or OpenAI key, if you choose."],
  ["Commands", "Murmur Agent", "Qwen3.5 4B, trained on Murmur’s own tools. 2.8 GB, run by Murmur itself. Or Murmur Cloud, or your own Claude, OpenAI or Sarvam key."],
  ["AI cleanup", "Murmur Cleanup", "Qwen3.5 0.8B, trained to tidy dictation without rewording it. 0.5 GB."],
  ["Speaking", "SVARANVA-1", "The English voice Murmur reads answers in. 4.7 MB, inside the app."],
  ["Screen vision", "Qwen3-VL 4B Instruct", "Looks at what only a picture shows. 3.3 GB, through Ollama."],
];

// What works where: true, false (not yet) or a short note.
export const parity = [
  ["Dictation in any app", true, true],
  ["English, Hinglish and 25 European languages", true, true],
  ["AI cleanup", true, true],
  ["Voice commands: apps, settings, media, volume", true, true],
  ["Rewrite, translate or summarise selected text", true, true],
  ["Tap to write a reply", true, false],
  ["Search your files by what’s inside them", true, true],
  ["Photos by what they show", true, "Words in images"],
  ["Terminal commands", true, "PowerShell"],
  ["Read the screen, click and scroll for you", true, "Read and click"],
  ["Memory: people, promises, plans", true, false],
  ["Meeting notes and live answers", true, true],
  ["Kept out of screen sharing", "Most apps", true],
  ["Send messages and files in your chats", true, false],
  ["Murmur’s own models", true, true],
  ["Reminders and scheduled tasks", true, false],
  ["Live mode", true, false],
  ["Answers read out loud", true, "English, and Hindi with a Sarvam key"],
  ["Change settings by asking", true, "14 of them"],
  ["Meetings translated, and your voice in their language", true, false],
  ["A tour of the app", true, true],
  ["Updates itself", true, true],
];

// The home page's few questions (home/Before.jsx). All of them are on the features page.
export const beforeYouAsk = [
  ["Is it dictation, or an assistant?", "Both. It’s voice typing for every app, and the same key asks about your screen, finds your files, does jobs across your apps and takes meeting notes."],
  ["Is it free?", "Yes. There’s no word limit and no account to make, and the code is open, under the MIT licence. Murmur Cloud is optional, and it’s the one part with a sign-in."],
  ["Does it listen all the time?", "No. It hears you while you hold the key, in Live mode, and in a meeting you asked it to note. The microphone goes off a minute after you stop."],
  ["Will it send or pay for things on its own?", "If you ask it to send something, it sends it. It asks before it pays, before it deletes, and before it sends anything you didn’t ask for."],
  ["What works on Windows?", "Typing, questions, finding files, meeting notes and everyday commands. Replies, sending in chats, memory, reminders and Live are on the Mac for now."],
  ["What does my computer need?", "A Mac with Apple silicon and macOS 14 or later, or a PC with 64-bit Windows 10 or 11."],
];

export const questions = (macSize, windowsSize) => [
  ["What is Murmur?", "Murmur is a free, open-source voice assistant for Mac and Windows. Hold a key and talk, and it types what you say in any app. It also answers questions about your screen, finds your files by what’s in them, carries out whole jobs across your apps and, on a Mac, remembers your work. Its speech models run on your own computer."],
  ["Is Murmur a free alternative to Wispr Flow?", "Yes. Like Wispr Flow, you hold a key, talk, and it’s typed in any app. Murmur is free with no word limit, its source is open, and your speech is turned into text on your own computer rather than in the cloud. Murmur has no phone app."],
  ["Does Murmur take meeting notes?", "Yes, on Mac and Windows. Murmur listens to your Zoom, Teams or Meet call and your microphone, writes down what’s said, and keeps notes: decisions, who does what, and the details. No bot joins the call. The notes and transcript are saved to your Documents folder when the call ends."],
  ["Can other people see Murmur when I share my screen?", "Usually not. Murmur’s windows ask to be left out of shared screens and recordings. On Windows that works. On macOS 15 and later some apps can still show them, so Murmur checks when a meeting starts and tells you. Tell the people you meet that you’re taking notes; in many places the law asks you to."],
  ["Is Murmur a free alternative to Cluely?", "Yes. Like Cluely, Murmur drafts answers during a call and takes the notes, in a panel kept out of screen sharing. Murmur is free, open source, and works on Windows as well as the Mac. You choose the AI: a model on your computer, Murmur Cloud, or your own Claude, OpenAI or Sarvam key."],
  ["Does Murmur listen all the time?", "No. Only while you hold the key, or after you double-tap it for hands-free, until you tap again. Esc cancels. Live mode listens while it’s on. Meeting notes listen from when you start them until the call ends."],
  ["Does Murmur record my screen?", "No video, ever, and only if you turn on Remember what I work on. Then Murmur reads the text of the window you’re working in when it changes, and takes a small picture only when a window has little text. Pictures are deleted once they’re read. It never reads password managers, private windows or password fields, and you can add any app or site to Never read."],
  ["What does Murmur remember, and can I make it forget?", "People, organisations, projects, conversations and whose turn it is to reply, what’s coming up, and what you promised or are owed, each with where it came from. Things fade unless they come up again. Forget one line, a person, everything from your screen, or all of it, from the Memory page. Memory is on the Mac for now."],
  ["Does memory send anything to the cloud?", "Not unless you turn on Read with Claude or OpenAI on the Memory page, with your own key. Then what Murmur saw while you worked goes to that provider to be read, after email addresses, phone and account numbers and booking references are taken out. Banking, payments, investing, tax, ID, health, insurance and password pages are never sent, and are read on your Mac instead. Memory never goes to Murmur Cloud."],
  ["Can my other AI tools use Murmur’s memory?", "Yes. Murmur adds itself to the AI apps on your Mac that connect to tools over MCP: Claude Desktop, Claude Code, Cursor, Codex, VS Code, Windsurf, Gemini CLI, LM Studio and Cline, backing up their settings first. They can ask about people, projects, promises and your day, and read its pages; they can never change it, and what they read goes to the model they use. Turn it off with Share memory with AI apps in Settings."],
  ["Does it change what I say?", "Not unless you ask it to. By default your words go in exactly as heard; Murmur only fits the spacing, the first letter and the final full stop to the sentence around your cursor. AI cleanup, which takes out the ums and applies your corrections, is off until you turn it on. If the model changes more than that, your words go in as heard."],
  ["Can Murmur write my replies?", "Yes, on a Mac. Click in a reply box and tap the talk key once: Murmur reads the conversation above and writes your reply. Jot a note first (“yes but after 5”) and it writes that out properly; start a draft and it finishes it. It uses facts from the screen and your memory, and leaves a gap like [time] rather than making one up. Nothing is ever sent: the reply sits in the box for you to read, and ⌘Z takes it back."],
  ["How does it tell a command from dictation?", "Typing is the default. Clear commands like “open Slack” or “PDF kholo” run at once. To decide yourself, hold ⇧ with fn to only type, or ⌃ with fn to make it a command."],
  ["Can I stop a command halfway?", "Yes. Press Esc, or choose Stop Command in the menu bar, and it stops after the step it’s on. If it had a task list, say “continue” later to pick it up."],
  ["Do reminders work when my Mac is asleep?", "They wait. When your Mac wakes, Murmur tells you what it missed and when it was due. Reminders and scheduled tasks are kept on your Mac, on the Scheduled page."],
  ...(isOut("1.14") ? [["Does Murmur talk back?", "Yes. It can read its answers to you, from start to finish. English is spoken by a voice inside the app, on your computer, so it’s free and works offline. Hindi and Hinglish use Sarvam’s voice with your own Sarvam key; without one, a Mac uses its built-in voice and Windows shows the answer on screen. On the Mac, choose Live, every command or never. On Windows, turn on Speak answers. Or say “don’t speak from now on”. Esc stops it."]] : []),
  ["What is Live mode?", "Hands-free commands, on a Mac. Turn it on and say one thing after another without holding a key. A small bird at the top of the screen shows what Murmur is doing, with an amber light when it needs you, and answers open beside the thing you asked about. It works with your own key or Murmur Cloud."],
  ["Does Murmur Cloud see my screen?", "It gets the command and the text on screen that it needs. Since 1.13, when a command has to look at an app that can’t be read as text, a picture of that window goes too, and Murmur Cloud doesn’t keep it. The picture stays on your Mac when Murmur recognises a password manager, a banking or payment page, or a password, key or card number in it. No check is perfect. To keep every picture on your Mac, set Screenshots go to › On this Mac in Commands & AI."],
  ["Do I need an AI subscription?", "No. Dictation, file search and quick commands like “open Slack” or “volume 30” need nothing. For the rest, use Murmur Agent, which runs on your computer, or Murmur Cloud, free each month with an email sign-in, or your own Claude, OpenAI or Sarvam key."],
  ["What are Murmur Agent and Murmur Cleanup?", "Two small models trained for Murmur: one plans commands with Murmur’s tools, one tidies dictation. They download when you pick them in Settings, and they run on your computer. If you already use another local model, it stays until you switch."],
  ["Is it really free?", "Yes, and open source under the MIT licence. You don’t need an account and there’s nothing to pay for. Murmur Cloud is optional: it’s free up to a monthly allowance and asks for your email."],
  ["What does it need?", `A Mac with Apple silicon on macOS 14 or later, or 64-bit Windows 10 or 11. The app is ${macSize ? `a ${macSize}` : "a small"} download on a Mac${windowsSize ? ` and ${windowsSize} on Windows` : ""}; the speech and search models download when you choose them.`],
  ["Why does Windows warn about the installer?", "The Windows installer isn’t code-signed yet. If Chrome blocks the download, choose Keep in its downloads. If SmartScreen says it protected your PC, click More info, then Run anyway. The Mac app is signed by Apple and opens without a warning."],
];
