// The launch film (src/Film.jsx plays it): what it is and its chapters, for its own page (/film/), the home page and search engines. The
// chapters match public/media/film/chapters.vtt (the player's timeline); change both together.
export const film = {
  path: "/film/",
  title: "Murmur film: voice typing, reminders, meeting notes and more",
  description: "Watch Murmur in 96 seconds: voice typing in any app, Hindi and 25 more languages, replies, reminders, Live mode, meeting notes hidden from screen sharing, and more.",
  name: "Murmur: say it, and it’s typed",
  duration: 96,
  uploaded: "2026-12-22T20:00:00+05:30",
  youtube: null,
  label: "The Murmur film: a coral bird kicks a keyboard away, then holds one key and speaks. Murmur types into any app, takes out the ums, mixes Hindi and English, writes a reply, compares two flats, sets reminders, sends a resume in Live mode, takes meeting notes only you can see, turns Spanish into English, finds a file and remembers a promise. It is free, open source, and for Mac and Windows.",
};

// [start, end, title, what it shows], in seconds.
export const chapters = [
  [0, 9.1, "Good morning", "You’ve got a lot to say today. Don’t type it, just say it."],
  [9.1, 15.5, "Types in any app", "Hold one key and talk: it lands in Slack, Mail, Notes or WhatsApp."],
  [15.5, 21.4, "Changed your mind?", "The “um” and the time you corrected are taken out."],
  [21.4, 26.8, "Hindi, and 25 more", "Hindi and English mixed, typed in English letters, and 25 more languages."],
  [26.8, 33.8, "Writes your reply", "On a Mac: tap the key once and the reply is written. You press send."],
  [33.8, 41.8, "Compares for you", "On a Mac: two flats side by side, with the differences circled."],
  [41.8, 49.8, "Reminders and schedules", "On a Mac: a call to Papa at six, and a dashboard every weekday at nine."],
  [49.8, 57.9, "Live, hands-free", "On a Mac: keep talking while the orb shows each step of sending a resume."],
  [57.9, 67, "Meeting notes", "Notes taken on a call, an answer ready when you’re asked, and only you can see it."],
  [67, 71.3, "Spanish into English", "On a Mac: what they say on the call, read in your language."],
  [71.3, 77.7, "Finds and remembers", "A file found from its description, and on a Mac, what you promised."],
  [77.7, 96.4, "Private, open and free", "Your voice stays on your computer, on Mac and Windows, and it costs nothing."],
];

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen"];
// The length, three ways: "1:36", "1 minute 36 seconds", and the chapter count in words.
export const length = {
  clock: `${Math.floor(film.duration / 60)}:${String(film.duration % 60).padStart(2, "0")}`,
  spoken: `${Math.floor(film.duration / 60)} minute${Math.floor(film.duration / 60) === 1 ? "" : "s"}${film.duration % 60 ? ` ${film.duration % 60} seconds` : ""}`,
  chapters: words[chapters.length] || String(chapters.length),
  iso: `PT${Math.floor(film.duration / 60) ? `${Math.floor(film.duration / 60)}M` : ""}${film.duration % 60 ? `${film.duration % 60}S` : ""}`,
};

export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
