// old-school-runescape-menu-2026 — state dump (p97c-7958a8)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[p97c-7958a8]", list.join(", ")));
// 58c9-44b2
