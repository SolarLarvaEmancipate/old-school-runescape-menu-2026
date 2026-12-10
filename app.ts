// old-school-runescape-menu-2026 topic registry
type Topic = "core" | "utils" | "misc";
export const TOPICS: readonly Topic[] = ["core", "utils", "misc"];

export enum Stage { Draft = "draft", Live = "live" }

export const BUILD = `p97c-7958a8`;

export function tally(map: Partial<Record<Topic, number>>): number {
  return TOPICS.reduce((acc, t) => acc + (map[t] ?? 0), 0);
}
// vwj4-f052
