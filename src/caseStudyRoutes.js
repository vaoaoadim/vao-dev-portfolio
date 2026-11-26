import { sitePath } from "./sitePath.js";

// Only published/interactive projects get a case page. Gallery placeholders do not.
export const caseSlugs = {
  bydenisovna: "bydenisovna",
  hochetsa: "hochesa",
  rec: "rec",
  cache: "beautybomb-delivery",
};

export const casePath = (id) => caseSlugs[id] ? sitePath(`/work/${caseSlugs[id]}`) : null;
export const caseIdFromPath = (path) => Object.keys(caseSlugs).find(
  (id) => casePath(id) === path.replace(/\/$/, ""),
);
export const isCasePath = (path) => path.startsWith(sitePath("/work/"));
export const isPlainNavigation = (event) => !event.defaultPrevented &&
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
