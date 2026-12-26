/*
 * Where the search on the home page was, so a reload goes on from there. The page is a file and
 * always comes with the first search, so this script runs right before the row, before anything of it is
 * painted. It shows the one that was there last with a style, which the row takes away when
 * it has started (components/site/home-search.tsx).
 */
export const FINDS_KEY = "plain-finds";
export const FINDS_STYLE = "plain-finds-style";
/** The search it shows, the ones that come next, how far the row is, from 0 to 1, and how long the words have been there. */
export type FindsAt = { at: number; rest: number[]; row: number; spent: number };

export const findsScript = (many: number) => `(function(){try{
var saved=JSON.parse(localStorage.getItem("${FINDS_KEY}")),at=Number(saved.at),row=Number(saved.row),style=document.createElement("style");
if(!(at>=0&&at<${many}))return;
style.id="${FINDS_STYLE}";
style.textContent='#search [data-find]{display:none}#search [data-find="'+at+'"]{display:block}'+(row>=0&&row<1?"#search{--row-at:"+-row+"}":"");
document.head.append(style)
}catch(e){}})()`;
