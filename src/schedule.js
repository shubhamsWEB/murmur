// The working example in "Reminders and schedules": reads a request the way Murmur does ("in 20 minutes", "at 6 pm",
// "every weekday at 9") and says when it's next due. `now` is passed in, so it can be tested.

const at = (now, hour, minute = 0, days = 0) => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  if (!days && date <= now) date.setDate(date.getDate() + 1);
  return date;
};
const weekday = (date) => {
  while (date.getDay() % 6 === 0) date.setDate(date.getDate() + 1);
  return date;
};

const IN = /\bin\s+(an?|\d+)\s*(min(?:ute)?s?|hours?|hrs?)\b/i;
const AT = /\b(?:at\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b|\bat\s+(\d{1,2})(?:[:.](\d{2}))?\b/i;
const EVERY = /\bevery\s+(weekday|day|morning|week|hour|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\b|\b(daily|hourly)\b/i;
const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** { due, text, repeat }, or null when it doesn't say when (or what). */
export function parse(request, now = new Date()) {
  let words = request.trim().replace(/[.!]+$/, "");
  const reminder = /\bremind(er)?\b/i.test(words);
  const tomorrow = /\btomorrow\b/i.test(words);
  let due = null;

  const wait = words.match(IN);
  if (wait) {
    const count = /^an?$/i.test(wait[1]) ? 1 : Number(wait[1]);
    due = new Date(now.getTime() + count * (/^h/i.test(wait[2]) ? 3_600_000 : 60_000));
    words = words.replace(wait[0], "");
  }
  const every = words.match(EVERY)?.[0];
  const clock = !due && words.match(AT);
  if (clock) {
    let hour = Number(clock[1] ?? clock[4]);
    const minute = Number(clock[2] ?? clock[5] ?? 0);
    const half = clock[3]?.toLowerCase();
    if (hour > 23 || minute > 59) return null;
    if (half === "pm" && hour < 12) hour += 12;
    if (half === "am" && hour === 12) hour = 0;
    due = at(now, hour, minute, tomorrow ? 1 : 0);
    if (/weekday/i.test(every)) due = weekday(due);
    words = words.replace(clock[0], "");
  }
  const named = DAYS.indexOf(every?.toLowerCase().replace(/^every\s+/, ""));
  let repeat = reminder ? "Reminder" : "Once";
  if (every) {
    repeat = /weekday/i.test(every) ? "Every weekday" : /hour/i.test(every) ? "Every hour" : /week/i.test(every) ? "Every week" : named >= 0 ? `Every ${DAYS[named][0].toUpperCase()}${DAYS[named].slice(1)}` : "Every day";
    due ??= /hour/i.test(every) ? new Date(now.getTime() + 3_600_000) : at(now, 9);
    while (named >= 0 && due.getDay() !== named) due.setDate(due.getDate() + 1);
    words = words.replace(every, "");
  }
  if (!due) return null;

  const text = words
    .replace(/\btomorrow\b/i, "")
    .replace(/^[\s,]*(please\s+)?(remind me|set a reminder)\b/i, "")
    .replace(/^[\s,]*(to|that|for)\b/i, "")
    .replace(/^[\s,]+|[\s,]+$/g, "")
    .replace(/\s{2,}/g, " ");
  return text ? { due, text: text[0].toUpperCase() + text.slice(1), repeat } : null;
}

/** What the list starts with. */
export const starting = (now = new Date()) => [
  { due: at(now, 8, 0, 1), text: "Summarise my unread emails", repeat: "Once" },
  { due: weekday(at(now, 9)), text: "Open my dashboard", repeat: "Every weekday" },
];

/** "Today, 18:00", "Tomorrow, 9:00", "Friday, 9:00". */
export function when(date, now = new Date()) {
  const days = Math.round((new Date(date).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000);
  const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : date.toLocaleDateString("en-GB", { weekday: "long" });
  return `${day}, ${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
}
