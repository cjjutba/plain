/*
 * When a product is new: for NEW_DAYS after its `added` in lib/showcase.ts. Then its badge, the New tab and the
 * "Newest" sort go away by themselves, with nothing to change or publish. The pages are files that can be
 * older than that, so the browser looks at its own clock: components/site/new-badge.tsx once the page
 * runs, and `newScript` before the first paint, so nothing shows for a moment and jumps away.
 */
export const NEW_DAYS = 14;

/** The first ten products were finished before this and are never new, however short ago that was. */
const FIRST_TEN = Date.parse("2026-12-26T06:00Z");

/** The moment a product stops being new, or nothing for one that never was. */
export function newUntil(added: string) {
  const at = Date.parse(added);
  return at > FIRST_TEN ? at + NEW_DAYS * 24 * 60 * 60 * 1000 : undefined;
}

/** Hides what says "new" once its time has passed. Such an element has that time as its `data-new`. */
export const newScript = (untils: number[]) => `(function(){
var old=${JSON.stringify([...new Set(untils)])}.filter(function(until){return until<=Date.now()}),style=document.createElement("style");
if(!old.length)return;
style.textContent=old.map(function(until){return '[data-new="'+until+'"]'}).join()+"{display:none}";
document.head.append(style)
})()`;
