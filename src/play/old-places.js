// Addresses that were given out before the home page was something to try: /#meetings and the like. What moved within the
// page is found there; the rest is on the features page.
const here = { day: "top", reminders: "later", "on-screen": "live" };
const there = ["features", "seven", "voice", "speaks", "meetings", "memory", "film", "free", "details", "open-source"];

export function findOldPlace() {
  const at = window.location.hash.slice(1);
  if (here[at]) window.location.replace(`#${here[at]}`);
  else if (there.includes(at)) window.location.replace(`${import.meta.env.BASE_URL}features/${at === "features" ? "" : `#${at}`}`);
}
