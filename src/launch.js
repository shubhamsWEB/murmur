// The launch film (src/Film.jsx plays it): what it is and its chapters, for its own page (/film/), the home page and search engines. The
// chapters match public/media/film/chapters.vtt (the player's timeline); change both together.
export const film = {
  path: "/film/",
  title: "Murmur film: voice typing, reminders, meeting notes and more",
  description: "Watch a day with Murmur in 70 seconds: voice typing in any app, Hindi and English mixed, two flats compared, meeting notes only you can see, and a reminder that comes on time.",
  name: "Murmur: say it, and it’s typed",
  duration: 70,
  uploaded: "2026-12-23T18:00:00+05:30",
  youtube: null,
  label: "The Murmur film, in 3D: a small, fluffy coral bird wakes up on a closed laptop, hops onto one key and listens. Murmur types what the woman at the desk says, takes out the um and the time she corrected, compares two flats, takes meeting notes only she can see, and reminds her at six to call Papa. At night the lid closes and the bird goes to sleep on it. Murmur is free and open source, for Mac and Windows.",
};

// [start, end, title, what it shows], in seconds.
export const chapters = [
  [0, 7, "Good morning", "A new day, a laptop, and seven messages waiting to be answered."],
  [7, 15, "Say it, and it’s typed", "Hold one key and talk: “Running ten minutes late, start without me!” is typed for you, in any app."],
  [15, 24, "Changed your mind?", "With AI cleanup on, the “um” and the time you corrected are taken out. Hindi and English can be mixed."],
  [24, 33, "Compares for you", "On a Mac: two flats side by side, with the differences marked."],
  [33, 43, "Meeting notes", "Notes taken on a call, an answer ready when you’re asked, and only you can see it."],
  [43, 53, "Reminds you", "On a Mac: “Remind me at six to call Papa”, and at six it does."],
  [53, 62, "Private", "The lid closes and the bird goes to sleep. Your voice can stay on your computer."],
  [62, 70, "Free and open source", "For Mac and Windows, at usemurmur.org."],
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
