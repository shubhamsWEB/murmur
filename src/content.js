// The page's words, kept apart from its layout. Every example uses made-up names.

// The bar's links on the home page.
export const links = [["#day", "A day with it"], ["#features", "Features"], ["#reminders", "Reminders"], ["#meetings", "Meetings"], ["#privacy", "Privacy"], ["#open-source", "Open source"]];

// What the one key does, in the hero (the headline's last word and the Mac beside it) and in the pinned list. The
// little scenes are in home/Acts.jsx, in this order.
export const acts = [
  { id: "write", name: "Write", word: "typed.", label: "You say", said: "Running ten minutes late, start without me.", app: "Slack", pill: "Typed into Slack", text: "Your words go in where the cursor is, in any app. Most people talk about three times faster than they type." },
  { id: "reply", name: "Reply", word: "written.", label: "You jot a note, then tap fn", said: "yes but after 5", app: "Mail", pill: "Written, not sent", text: "Click in a reply box and tap the key once. Murmur reads the conversation and writes your answer. You send it. On the Mac." },
  { id: "ask", name: "Ask", word: "answered.", label: "You say", said: "What does this email want from me, and by when?", app: "Mail", pill: "Read from your screen", text: "It reads what’s in front of you, right to the end, and answers beside your work." },
  { id: "do", name: "Do", word: "done.", label: "You say", said: "Send my resume to Arjun on WhatsApp.", app: "WhatsApp", pill: "Waiting for your yes", text: "It opens apps, clicks, types and fills in forms, and checks its own work. It asks before it sends, deletes or pays." },
  { id: "find", name: "Find", word: "found.", label: "You say", said: "My cat on the blue sofa.", app: "Murmur", pill: "3 matches", text: "Describe a file the way you remember it. It searches inside documents, recordings and photos, in folders you choose." },
  { id: "meet", name: "Meet", word: "noted.", label: "On your call, Priya asks", said: "How would you rate-limit the public API?", app: "Zoom", pill: "Only you can see this", text: "It takes the notes and drafts an answer when someone asks you something. No bot joins the call." },
  { id: "remember", name: "Remember", word: "remembered.", label: "You say", said: "When’s my flight?", app: "Murmur", pill: "From your booking email", text: "People, promises and plans, from the apps you turn on. On the Mac." },
];

// How speech becomes text, as the flock shows it (home/Flight.jsx).
export const hearing = [
  ["You talk the way you think, all at once."],
  ["Your voice, heard by a model on your own computer."],
  ["The “um” goes, and so does the time you changed.", "With AI cleanup on. It’s off until you want it."],
  ["Typed where your cursor is, in any app."],
];

// A day with Murmur: the hour, what's said, what happens, and the version it's new in. The pictures are in
// home/Day.jsx, in this order.
export const day = [
  ["9:00", "Every weekday at 9, open my dashboard.", "You said it once, last week. It’s open when you sit down.", "1.11"],
  ["10:20", "yes but after 5", "You jot a note in the reply box and tap the key. The note becomes the message."],
  ["11:30", "Compare these two flats.", "It opens them side by side and marks what differs.", "1.11"],
  ["11:32", "Now the same for the one in Indiranagar.", "A follow-up needs no explaining. It knows what “the same” means.", "1.11"],
  ["15:00", "How would you rate-limit the public API?", "Priya asks you on the call. The answer is beside it, and only you can see it."],
  ["17:40", "Remind me in 20 minutes to leave for the station.", "Said while your hands are full. It turns up on time.", "1.11"],
  ["18:30", "Call Papa on WhatsApp.", "It opens the right chat, checks the name, and starts the call."],
  ["21:00", "What did I do today?", "It adds up your day from the windows you worked in, if you let it."],
];

export const scheduleExamples = ["Remind me in 20 minutes to leave for the station", "Every weekday at 9:30, open my calendar", "Tomorrow at 8 am, summarise my unread emails", "Every hour, remind me to stretch"];

// Live mode, as the app shows it (home/Orb.jsx draws the orb): what the orb looks like, its caption, and what each
// means. `ask` is the card that comes up when a task waits for you.
export const live = [
  { look: "listening", name: "Listening", text: "It ripples as you talk.", caption: "Compare these two flats", bars: true },
  { look: "thinking", name: "Thinking", text: "A light runs round it while it works out the next step.", caption: "Thinking", dot: true },
  { look: "working", name: "Working", text: "It fills with light and names each step.", caption: "Clicking “Compare”", dot: true },
  { look: "resting", tone: "waiting", name: "Waiting for you", text: "Amber, with what to do and two buttons. It carries on after.", ask: "Sign in to the site, then I’ll carry on." },
  { look: "resting", tone: "done", name: "Done", text: "Green, and the answer stays on your screen.", caption: "Opened both, side by side", dot: true },
  { look: "resting", tone: "problem", name: "Didn’t work", text: "Red, with what happened. Say “continue” to try again.", label: "Didn’t work", caption: "The page didn’t load" },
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

// [the language, something said in it, its code, where it's recognised]
const european = "One of 25 European languages, on your computer";
export const languages = [
  ["Hinglish", "kal meeting 5 baje rakhte hain", "hi-Latn", "Typed in English letters, on your computer"],
  ["English", "Running ten minutes late, start without me.", "en", "On your computer"],
  ["Français", "Je serai là dans dix minutes.", "fr", european],
  ["Deutsch", "Ich schicke dir die Folien heute Abend.", "de", european],
  ["Español", "¿Podemos moverlo al jueves?", "es", european],
  ["Italiano", "Posso chiamarti dopo pranzo?", "it", european],
  ["Polski", "Wyślę ci plik za chwilę.", "pl", european],
  ["हिन्दी", "मैं दस मिनट में पहुँच रहा हूँ।", "hi", "Hindi and 20 more Indian languages, online through Sarvam"],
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
  ["Hidden from screen sharing", true, true],
  ["Send messages and files in your chats", true, false],
  ["Murmur’s own models", true, "Murmur Cleanup"],
  ["Reminders and scheduled tasks", true, false],
  ["Live mode", true, false],
  ["Meetings translated, and your voice in their language", true, false],
  ["A tour of the app", true, true],
  ["Updates itself", true, true],
];

export const questions = (macSize, windowsSize) => [
  ["What is Murmur?", "Murmur is a free, open-source voice assistant for Mac and Windows. Hold a key and talk, and it types what you say in any app. It also answers questions about your screen, finds your files by what’s in them, carries out whole jobs across your apps and, on a Mac, remembers your work. Its speech models run on your own computer."],
  ["Is Murmur a free alternative to Wispr Flow?", "Yes. Like Wispr Flow, you hold a key, talk, and it’s typed in any app. Murmur is free with no word limit, its source is open, and your speech is turned into text on your own computer rather than in the cloud. Murmur has no phone app."],
  ["Does Murmur take meeting notes?", "Yes, on Mac and Windows. Murmur listens to your Zoom, Teams or Meet call and your microphone, writes down what’s said, and keeps notes: decisions, who does what, and the details. No bot joins the call. The notes and transcript are saved to your Documents folder when the call ends."],
  ["Can other people see Murmur when I share my screen?", "No. Murmur’s meeting panel is left out of shared screens and recordings, and its other windows are too unless you turn that off. Tell the people you meet that you’re taking notes; in many places the law asks you to."],
  ["Is Murmur a free alternative to Cluely?", "Yes. Like Cluely, Murmur drafts answers during a call and takes the notes, in a panel that’s hidden from screen sharing. Murmur is free, open source, and works on Windows as well as the Mac. You choose the AI: a model on your computer, Murmur Cloud, or your own Claude, OpenAI or Sarvam key."],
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
  ["What is Live mode?", "Hands-free commands, on a Mac. Turn it on and say one thing after another without holding a key. An orb at the top of the screen shows what Murmur is doing, turns amber when it needs you, and answers open beside the thing you asked about. It works with your own key or Murmur Cloud."],
  ["Does Murmur Cloud see my screen?", "It gets the command and the text on screen that it needs. Since 1.13, when a command has to look at an app that can’t be read as text, a picture of that window goes too, and Murmur Cloud doesn’t keep it. The picture stays on your Mac when Murmur recognises a password manager, a banking or payment page, or a password, key or card number in it. No check is perfect. To keep every picture on your Mac, set Screenshots go to › On this Mac in Commands & AI."],
  ["Do I need an AI subscription?", "No. Dictation, file search and quick commands like “open Slack” or “volume 30” need nothing. For the rest, use Murmur Agent, which runs on your computer, or Murmur Cloud, free each month with an email sign-in, or your own Claude, OpenAI or Sarvam key."],
  ["What are Murmur Agent and Murmur Cleanup?", "Two small models trained for Murmur: one plans commands with Murmur’s tools, one tidies dictation. They download when you pick them in Settings, and they run on your computer. If you already use another local model, it stays until you switch."],
  ["Is it really free?", "Yes, and open source under the MIT licence. You don’t need an account and there’s nothing to pay for. Murmur Cloud is optional: it’s free up to a monthly allowance and asks for your email."],
  ["What does it need?", `A Mac with Apple silicon on macOS 14 or later, or 64-bit Windows 10 or 11. The app is ${macSize ? `a ${macSize}` : "a small"} download on a Mac${windowsSize ? ` and ${windowsSize} on Windows` : ""}; the speech and search models download when you choose them.`],
  ["Why does Windows warn about the installer?", "The Windows installer isn’t code-signed yet. If Chrome blocks the download, choose Keep in its downloads. If SmartScreen says it protected your PC, click More info, then Run anyway. The Mac app is signed by Apple and opens without a warning."],
];
