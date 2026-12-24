/*
 * Every Plain icon, by category and then A to Z. The drawings are in
 * components/icons/<name>.tsx. The words are what people search for,
 * including the names other icon sets use for the same thing.
 */
export const ICON_CATEGORIES = [
  { id: "actions", label: "Actions" },
  { id: "arrows", label: "Arrows" },
  { id: "people", label: "People and messages" },
  { id: "files", label: "Files" },
  { id: "objects", label: "Objects" },
  { id: "status", label: "Status" },
  { id: "layout", label: "Layout" },
  { id: "text", label: "Text" },
  { id: "code", label: "Code" },
] as const;

/** Every icon by category, for the sidebar. */
export type IconNav = { id: string; label: string; items: { name: string; title: string; words: string }[] }[];

export type IconCategory = (typeof ICON_CATEGORIES)[number]["id"];

export const ICONS = [
  { name: "check", title: "Check", category: "actions", words: "done tick confirm success selected" },
  { name: "check-check", title: "Check all", category: "actions", words: "read done seen all mark check-check" },
  { name: "copy", title: "Copy", category: "actions", words: "duplicate clipboard" },
  { name: "download", title: "Download", category: "actions", words: "save export" },
  { name: "expand", title: "Expand", category: "actions", words: "maximize-2 fullscreen enlarge grow" },
  { name: "eye", title: "Eye", category: "actions", words: "show view preview visible" },
  { name: "eye-off", title: "Eye off", category: "actions", words: "eye-off hide hidden private password" },
  { name: "filter", title: "Filter", category: "actions", words: "list-filter narrow refine funnel" },
  { name: "flag", title: "Flag", category: "actions", words: "priority mark report" },
  { name: "grip-vertical", title: "Grip", category: "actions", words: "drag handle reorder move" },
  { name: "hash", title: "Hash", category: "actions", words: "channel number pound hashtag tag room" },
  { name: "history", title: "History", category: "actions", words: "versions time back clock past" },
  { name: "link", title: "Link", category: "actions", words: "url chain copy address" },
  { name: "loader", title: "Loader", category: "actions", words: "loading spinner wait progress loader-2 loader-circle busy" },
  { name: "locate", title: "Locate", category: "actions", words: "locate-fixed gps position target here" },
  { name: "log-out", title: "Log out", category: "actions", words: "sign out leave exit" },
  { name: "mic", title: "Mic", category: "actions", words: "microphone voice record audio" },
  { name: "minus", title: "Minus", category: "actions", words: "remove subtract less" },
  { name: "more", title: "More", category: "actions", words: "more-horizontal ellipsis menu options overflow dots" },
  { name: "paperclip", title: "Paperclip", category: "actions", words: "attach file attachment upload" },
  { name: "pause", title: "Pause", category: "actions", words: "stop hold wait" },
  { name: "pencil", title: "Pencil", category: "actions", words: "edit rename write change" },
  { name: "play", title: "Play", category: "actions", words: "start run resume video" },
  { name: "plus", title: "Plus", category: "actions", words: "add new create" },
  { name: "rotate-ccw", title: "Rotate", category: "actions", words: "retry reset refresh reload rotate-ccw restart" },
  { name: "search", title: "Search", category: "actions", words: "find magnifier lookup" },
  { name: "send", title: "Send", category: "actions", words: "submit message post paper plane" },
  { name: "settings", title: "Settings", category: "actions", words: "gear cog preferences options" },
  { name: "share", title: "Share", category: "actions", words: "share-2 send publish network nodes" },
  { name: "sliders", title: "Sliders", category: "actions", words: "sliders-horizontal settings-2 controls adjust preferences options" },
  { name: "square", title: "Stop", category: "actions", words: "square shape end halt" },
  { name: "square-pen", title: "Compose", category: "actions", words: "square-pen write new edit message" },
  { name: "trash", title: "Trash", category: "actions", words: "delete remove bin trash-2" },
  { name: "upload", title: "Upload", category: "actions", words: "import send file attach" },
  { name: "x", title: "Close", category: "actions", words: "close cancel dismiss clear remove x" },
  { name: "zap", title: "Zap", category: "actions", words: "automation fast bolt lightning shortcut" },
  { name: "arrow-down", title: "Arrow down", category: "arrows", words: "descend sort decrease" },
  { name: "arrow-down-right", title: "Arrow down right", category: "arrows", words: "fall decrease trend" },
  { name: "arrow-left", title: "Arrow left", category: "arrows", words: "back previous return" },
  { name: "arrow-right", title: "Arrow right", category: "arrows", words: "next forward continue" },
  { name: "arrow-up", title: "Arrow up", category: "arrows", words: "send rise increase" },
  { name: "arrow-up-down", title: "Arrow up down", category: "arrows", words: "sort order reorder swap" },
  { name: "arrow-up-right", title: "Arrow up right", category: "arrows", words: "external open link outside" },
  { name: "chevron-down", title: "Chevron down", category: "arrows", words: "expand caret select open" },
  { name: "chevron-left", title: "Chevron left", category: "arrows", words: "back previous caret" },
  { name: "chevron-right", title: "Chevron right", category: "arrows", words: "next forward caret submenu" },
  { name: "chevron-up", title: "Chevron up", category: "arrows", words: "collapse caret less" },
  { name: "chevrons-left", title: "Chevrons left", category: "arrows", words: "collapse hide first double" },
  { name: "chevrons-right", title: "Chevrons right", category: "arrows", words: "expand open last double" },
  { name: "chevrons-up-down", title: "Chevrons up down", category: "arrows", words: "select sort combobox expand picker" },
  { name: "corner-down-left", title: "Corner down left", category: "arrows", words: "enter return key submit" },
  { name: "forward", title: "Forward", category: "arrows", words: "send on share mail" },
  { name: "redo", title: "Redo", category: "arrows", words: "again repeat history redo-2" },
  { name: "reply", title: "Reply", category: "arrows", words: "answer respond back mail" },
  { name: "reply-all", title: "Reply all", category: "arrows", words: "answer everyone mail" },
  { name: "undo", title: "Undo", category: "arrows", words: "back revert history undo-2" },
  { name: "at-sign", title: "At sign", category: "people", words: "at mention email handle address" },
  { name: "bell", title: "Bell", category: "people", words: "notification alert reminder" },
  { name: "bell-ring", title: "Bell ringing", category: "people", words: "bell-ring alert subscribe notification" },
  { name: "bot", title: "Bot", category: "people", words: "robot agent assistant ai" },
  { name: "building", title: "Building", category: "people", words: "company office organisation organization" },
  { name: "graduation-cap", title: "Graduation cap", category: "people", words: "degree school education training course" },
  { name: "inbox", title: "Inbox", category: "people", words: "mail tray messages" },
  { name: "mail", title: "Mail", category: "people", words: "email letter envelope invite" },
  { name: "megaphone", title: "Megaphone", category: "people", words: "announce marketing broadcast news" },
  { name: "message", title: "Message", category: "people", words: "message-square chat comment reply conversation" },
  { name: "message-text", title: "Message text", category: "people", words: "message-square-text prompt comment note chat" },
  { name: "phone", title: "Phone", category: "people", words: "call telephone contact" },
  { name: "smile", title: "Smile", category: "people", words: "emoji reaction face happy" },
  { name: "user", title: "User", category: "people", words: "person account profile member" },
  { name: "user-minus", title: "Remove user", category: "people", words: "user-minus kick member delete" },
  { name: "user-plus", title: "Add user", category: "people", words: "user-plus invite member new" },
  { name: "users", title: "Users", category: "people", words: "people team members group" },
  { name: "video", title: "Video", category: "people", words: "camera meeting call record film" },
  { name: "archive", title: "Archive", category: "files", words: "box store old put away" },
  { name: "book-open", title: "Book open", category: "files", words: "book-open docs read guide manual" },
  { name: "bookmark", title: "Bookmark", category: "files", words: "save read later keep" },
  { name: "box", title: "Box", category: "files", words: "package product cube component" },
  { name: "clipboard", title: "Clipboard", category: "files", words: "paste copy board" },
  { name: "credit-card", title: "Credit card", category: "files", words: "credit-card payment billing" },
  { name: "file", title: "File", category: "files", words: "document page blank" },
  { name: "file-code", title: "File code", category: "files", words: "file-code source script" },
  { name: "file-question", title: "File question", category: "files", words: "file-question missing not found unknown 404" },
  { name: "file-text", title: "File text", category: "files", words: "file-text document page notes article" },
  { name: "file-up", title: "File upload", category: "files", words: "file-up attach import" },
  { name: "folder", title: "Folder", category: "files", words: "directory project" },
  { name: "folder-open", title: "Folder open", category: "files", words: "folder-open directory project" },
  { name: "folder-plus", title: "Folder plus", category: "files", words: "new folder create add" },
  { name: "package-check", title: "Package check", category: "files", words: "package-check delivered shipped parcel order" },
  { name: "pin", title: "Pin", category: "files", words: "pushpin keep fix stick" },
  { name: "receipt", title: "Receipt", category: "files", words: "invoice bill payment order" },
  { name: "tag", title: "Tag", category: "files", words: "label price category" },
  { name: "briefcase", title: "Briefcase", category: "objects", words: "deal work job portfolio" },
  { name: "bug", title: "Bug", category: "objects", words: "error issue defect debug" },
  { name: "calendar", title: "Calendar", category: "objects", words: "calendar-days date day schedule event" },
  { name: "command", title: "Command", category: "objects", words: "command cmd key keyboard shortcut mac looped square" },
  { name: "dollar-sign", title: "Dollar sign", category: "objects", words: "money currency price amount" },
  { name: "globe", title: "Globe", category: "objects", words: "language world web internet region earth" },
  { name: "headphones", title: "Headphones", category: "objects", words: "support audio music help" },
  { name: "home", title: "Home", category: "objects", words: "house start dashboard overview" },
  { name: "image", title: "Image", category: "objects", words: "photo picture gallery upload cover" },
  { name: "key", title: "Key", category: "objects", words: "key-round password secret api access" },
  { name: "landmark", title: "Landmark", category: "objects", words: "bank finance institution museum government columns" },
  { name: "line-chart", title: "Line chart", category: "objects", words: "graph trend analytics report" },
  { name: "lock", title: "Lock", category: "objects", words: "private secure password" },
  { name: "map-pin", title: "Map pin", category: "objects", words: "location place address marker map" },
  { name: "monitor", title: "Monitor", category: "objects", words: "desktop screen display computer" },
  { name: "moon", title: "Moon", category: "objects", words: "dark night mode theme" },
  { name: "palette", title: "Palette", category: "objects", words: "colour color theme paint" },
  { name: "printer", title: "Printer", category: "objects", words: "print paper page copy document" },
  { name: "puzzle", title: "Puzzle", category: "objects", words: "integration app extension plugin add-on" },
  { name: "rocket", title: "Rocket", category: "objects", words: "launch deploy ship start" },
  { name: "service-bell", title: "Service bell", category: "objects", words: "concierge reception hotel service desk" },
  { name: "shirt", title: "Shirt", category: "objects", words: "t-shirt tee clothes print apparel" },
  { name: "smartphone", title: "Smartphone", category: "objects", words: "smartphone mobile device" },
  { name: "sparkles", title: "Sparkles", category: "objects", words: "ai magic generate new" },
  { name: "store", title: "Store", category: "objects", words: "shop storefront market retail" },
  { name: "sun", title: "Sun", category: "objects", words: "light day mode theme" },
  { name: "tablet", title: "Tablet", category: "objects", words: "ipad device" },
  { name: "target", title: "Target", category: "objects", words: "goal aim objective" },
  { name: "thumbs-down", title: "Thumbs down", category: "objects", words: "dislike no reject bad disagree vote" },
  { name: "thumbs-up", title: "Thumbs up", category: "objects", words: "like yes approve good agree vote" },
  { name: "truck", title: "Truck", category: "objects", words: "delivery shipping order" },
  { name: "bell-off", title: "Bell off", category: "status", words: "mute silence unsubscribe notifications" },
  { name: "circle-alert", title: "Alert", category: "status", words: "circle-alert error warning problem exclamation" },
  { name: "circle-check", title: "Circle check", category: "status", words: "circle-check success done complete" },
  { name: "circle-dashed", title: "Circle dashed", category: "status", words: "circle-dashed backlog draft empty pending" },
  { name: "circle-dot", title: "Circle dot", category: "status", words: "circle-dot open issue record target radio" },
  { name: "circle-help", title: "Help", category: "status", words: "question help-circle support info" },
  { name: "circle-x", title: "Circle x", category: "status", words: "cancel error failed remove x-circle" },
  { name: "clock", title: "Clock", category: "status", words: "time schedule recent history pending" },
  { name: "cloud-alert", title: "Cloud alert", category: "status", words: "cloud-alert offline outage connection" },
  { name: "info", title: "Info", category: "status", words: "about help details circle-info" },
  { name: "shield", title: "Shield", category: "status", words: "security protect safe privacy" },
  { name: "star", title: "Star", category: "status", words: "favourite rate bookmark save" },
  { name: "triangle-alert", title: "Warning", category: "status", words: "triangle-alert caution danger alert" },
  { name: "trophy", title: "Trophy", category: "status", words: "award prize win achievement cup" },
  { name: "app-window", title: "App window", category: "layout", words: "app-window browser screen" },
  { name: "blocks", title: "Blocks", category: "layout", words: "block parts build components" },
  { name: "columns", title: "Columns", category: "layout", words: "columns-3 table view split" },
  { name: "grid", title: "Grid", category: "layout", words: "layout-grid gallery tiles view cards" },
  { name: "kanban", title: "Board", category: "layout", words: "kanban folder-kanban project columns cards" },
  { name: "layers", title: "Layers", category: "layout", words: "stack views group" },
  { name: "layout", title: "Layout", category: "layout", words: "layout-template page section block" },
  { name: "menu", title: "Menu", category: "layout", words: "hamburger navigation open" },
  { name: "panel-left", title: "Sidebar", category: "layout", words: "panel-left sidebar collapse toggle" },
  { name: "rows", title: "Rows", category: "layout", words: "rows-3 table view density split" },
  { name: "shapes", title: "Shapes", category: "layout", words: "icons assets library elements" },
  { name: "swatch-book", title: "Swatches", category: "layout", words: "swatch-book colours palette theme design tokens" },
  { name: "table", title: "Table", category: "layout", words: "cells spreadsheet database columns rows" },
  { name: "align-center", title: "Align center", category: "text", words: "text paragraph format center" },
  { name: "align-left", title: "Align left", category: "text", words: "text paragraph format left" },
  { name: "align-right", title: "Align right", category: "text", words: "text paragraph format right" },
  { name: "bold", title: "Bold", category: "text", words: "strong heavy weight format" },
  { name: "italic", title: "Italic", category: "text", words: "emphasis slant oblique format" },
  { name: "list", title: "List", category: "text", words: "bullets items rows" },
  { name: "list-checks", title: "Checklist", category: "text", words: "list-checks todo tasks done" },
  { name: "list-ordered", title: "Numbered list", category: "text", words: "ordered list-ordered steps numbers" },
  { name: "quote", title: "Quote", category: "text", words: "blockquote citation" },
  { name: "strikethrough", title: "Strikethrough", category: "text", words: "strike crossed text" },
  { name: "type", title: "Type", category: "text", words: "text letter font heading title" },
  { name: "underline", title: "Underline", category: "text", words: "format line under" },
  { name: "bar-chart", title: "Bar chart", category: "code", words: "bar-chart-3 analytics report stats graph" },
  { name: "braces", title: "Braces", category: "code", words: "json code object file-json" },
  { name: "code", title: "Code", category: "code", words: "brackets angle inline source" },
  { name: "git-branch", title: "Branch", category: "code", words: "git-branch fork version source" },
  { name: "git-commit", title: "Commit", category: "code", words: "git-commit-horizontal save version history" },
  { name: "git-merge", title: "Git merge", category: "code", words: "merged branch pull request" },
  { name: "git-pull-request", title: "Pull request", category: "code", words: "git-pull-request merge review code" },
  { name: "terminal", title: "Terminal", category: "code", words: "console shell command cli prompt" },
] as const satisfies readonly { name: string; title: string; category: IconCategory; words: string }[];

export type IconName = (typeof ICONS)[number]["name"];
export type IconItem = (typeof ICONS)[number];

/** "arrow-up-right" becomes "ArrowUpRightIcon". */
export const iconExport = (name: string) => `${name.replace(/(^|-)([a-z])/g, (_, __, c: string) => c.toUpperCase())}Icon`;

export const findIcon = (name: string) => ICONS.find((i) => i.name === name);

/** Best matches first: the name, then the title, then the words. */
export function searchIcons(query: string, limit: number = ICONS.length): IconItem[] {
  const terms = query.toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
  if (!terms.length) return ICONS.slice(0, limit);
  const score = (i: IconItem) => {
    let total = 0;
    for (const t of terms) {
      const parts = i.name.split("-");
      const found = parts.includes(t) ? 4 : parts.some((p) => p.startsWith(t)) ? 3 : i.title.toLowerCase().includes(t) ? 2 : i.words.split(/[\s-]/).some((w) => w.startsWith(t)) ? 1 : 0;
      if (!found) return 0;
      total += found;
    }
    return total;
  };
  return ICONS.map((i) => ({ i, s: score(i) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.i);
}

export function iconNav(): IconNav {
  return ICON_CATEGORIES.map((c) => ({ ...c, items: ICONS.filter((i) => i.category === c.id).map(({ name, title, words }) => ({ name, title, words })) }));
}
