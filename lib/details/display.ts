import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  badge: {
    avoid: [
      { text: "For something people click to do. A badge has no press state.", use: "button" },
      { text: "For a message that needs a sentence or a next step.", use: "alert" },
      { text: "For how far a task has got. A badge names a state, it does not measure one.", use: "progress" },
      { text: "For values people add and remove, like the tags on an issue.", use: "tag-input" },
    ],
    examples: [
      { id: "InvoiceList", title: "Status in a list", text: "One tinted badge per row says paid, pending, failed or draft in words." },
      { id: "WithIcons", title: "With icons", text: "An icon beside the word gives a second cue, so colour is not the only signal." },
      { id: "InboxCounts", title: "Counts", text: "A grey badge beside a folder name shows how many items it holds, and hides when there are none." },
    ],
    keyboard: [],
    a11y: [
      "A badge is a plain span with no role. A screen reader reads its text, so put the state in words. Colour never reaches it.",
      "The dot is hidden from screen readers. A label badge reads as just its text.",
      "A badge is not focusable and takes no keys. Put it inside the control, or next to it, when the control is what people use.",
      "Icons inside a badge are decoration. Keep the word next to them.",
    ],
    motion: [
      "A badge does not move and has no press or hover state of its own.",
      "Nothing animates, so reduced motion changes nothing.",
    ],
    responsive: [
      "A badge never wraps and keeps its width in a flex row. Keep it to one or two words and put badges in a flex-wrap row.",
      "It is 24px tall at every density and screen size.",
    ],
    ai: [
      "Say the state in the text: Paid, Pending, Failed. Never rely on colour alone.",
      "Use ok for done, warn for in progress and danger for failed. Use the default look with a dot for labels like Backend or Design.",
      "Pass dot only for labels a person picked, such as tags and projects. Never use it for status.",
      "Do not set colours with className. Pick a variant.",
      "Do not put onClick on a badge. Use a Button, or a Link, when people need to act.",
    ],
    related: ["table", "tag-input", "stat", "alert", "avatar", "progress"],
  },

  avatar: {
    avoid: [
      { text: "As a control. It is a plain span with no press or focus state. Put it inside a button or a menu trigger.", use: "dropdown-menu" },
      { text: "For a logo or a product picture. The circle crops it. Use a plain image." },
      { text: "For a count or a status word.", use: "badge" },
    ],
    examples: [
      { id: "Presence", title: "Presence", text: "AvatarBadge takes a state colour, and the state is also written in text beside it." },
      { id: "Assignees", title: "Assignees", text: "A small group ends in a count that is resized to match." },
      { id: "ProfileRow", title: "Profile row", text: "A large avatar with a name, an email and a role badge inside a Card." },
    ],
    keyboard: [],
    a11y: [
      "An initials fallback reads as its letters, like J R. Print the person's name in text beside the avatar, or label the group with aria-label.",
      "Give AvatarImage an alt with the person's name. Use alt=\"\" when the name is already printed next to it.",
      "AvatarBadge has no text, so a screen reader hears nothing for it. Write the status in words beside it.",
      "The fallback shows until the image has loaded, and stays if it fails.",
    ],
    motion: [
      "The fallback shows first. Once the image has loaded it takes its place and fades in over the grey circle in 260ms.",
      "A fade does not move anything, so it stays under reduced motion.",
    ],
    responsive: [
      "An avatar keeps its size in a flex row (shrink-0), so the text beside it gives way first. Add truncate to the name.",
      "AvatarGroup does not wrap. Show a few avatars and put the rest in AvatarGroupCount so the row stays short on a phone.",
    ],
    ai: [
      "Always add an AvatarFallback with the person's initials, even when you pass an AvatarImage.",
      "Set the size with the size prop, not with size classes. The fallback text and the badge scale from it.",
      "Colour AvatarBadge with bg-ok, bg-warn, bg-danger or bg-ink-3, and write the status in text next to it.",
      "AvatarGroupCount is 32px by default. When the group uses a smaller size, resize the count with className.",
      "Put the avatars in an AvatarGroup in the order they should stack. Each one overlaps the one before it by 4px, or 2px for the two small sizes, so two initials stay readable.",
      "The ring takes --avatar-ring, or the page colour. Card, Dialog, Sheet, Drawer, Popover and HoverCard set it. On any other surface set it on the group, such as className=\"[--avatar-ring:var(--fill)]\".",
    ],
    related: ["badge", "card", "dropdown-menu", "hover-card", "tooltip", "table"],
  },

  card: {
    avoid: [
      { text: "To wrap every block on a page. A page full of cards has no hierarchy. Group with space and a rule.", use: "separator" },
      { text: "For a note about the state of the page.", use: "alert" },
      { text: "For content that opens over the page and has to be dealt with.", use: "dialog" },
      { text: "For one number with its label and trend.", use: "stat" },
    ],
    examples: [
      { id: "WorkspaceSettings", title: "Settings form", text: "A header, one field and footer actions with Cancel first." },
      { id: "RecentInvoices", title: "List with no padding", text: "p-0 and gap-0 let the rows run to the edges while the header keeps its own padding." },
      { id: "LinkCard", title: "A card that is a link", text: "One link in the title stretches over the whole card, and the focus ring moves to the card." },
    ],
    keyboard: [],
    a11y: [
      "A card is a div with no role. Screen readers read its content in order.",
      "CardTitle renders an h3, which fits under an h2. Pass level={2} on a page whose only other heading is the h1, so the outline does not skip one. The look stays the same.",
      "For a clickable card, put one real link inside CardTitle and stretch it. Do not add onClick to the card, since it cannot be reached by keyboard.",
    ],
    motion: [
      "A card does not move and has no hover state of its own.",
      "Add a colour transition only on a card that is a link. Use duration-(--motion-fast) so it follows the tokens.",
    ],
    responsive: [
      "A card has no width. It fills its parent, so set w-full and a max width with className.",
      "CardHeader is a two column grid. The action keeps its own width and the title takes the rest, so keep the action to one small button or a badge.",
      "CardFooter is a row, and buttons that do not fit go to a second line. On a narrow card use short labels, or stack the buttons with flex-col-reverse, which puts the main action on top.",
    ],
    ai: [
      "Build it from the parts: CardHeader with CardTitle and CardDescription, then CardContent, then CardFooter.",
      "Put the main action in CardFooter on the right with Cancel first. Put one small secondary action in CardAction.",
      "Do not add a background colour or a shadow with className. The card is surface with shadow-card in both modes.",
      "Do not nest a card in a card.",
      "Use p-0 and gap-0 only when content must touch the edges, like list rows. Then add padding back to the header.",
    ],
    related: ["alert", "separator", "stat", "dialog", "accordion", "empty-state"],
  },

  alert: {
    avoid: [
      { text: "For something that already happened, like Saved or Copied.", use: "toast" },
      { text: "For something people must answer before they go on.", use: "alert-dialog" },
      { text: "For the error on one field. Put it in the field, under the control.", use: "field" },
      { text: "For a list that has nothing in it yet.", use: "empty-state" },
    ],
    examples: [
      { id: "TitleOnly", title: "Title only", text: "All four variants as one line each, for short notes that need no description." },
      { id: "WithAction", title: "With an action", text: "A button under the text lines up with it through col-start-2." },
      { id: "Dismissible", title: "Dismissible", text: "A ghost icon button in the corner closes the note, and a second button brings it back." },
    ],
    keyboard: [],
    a11y: [
      "The warn and danger variants have role=\"alert\", so a screen reader interrupts to announce them when they appear. The others have role=\"status\" and wait their turn. Pass role=\"note\" for a box that is on the page from the start.",
      "The variant colours only the icon, so the title has to say the state in words.",
      "The icon is decoration. The title and the description carry the meaning.",
      "A dismiss button needs an aria-label, since it shows only an icon.",
    ],
    motion: [
      "An alert does not animate. It appears and goes at once.",
      "Nothing moves, so reduced motion changes nothing.",
    ],
    responsive: [
      "The alert fills its parent. The icon sits in a 16px column, so long text wraps beside the icon and never under it.",
      "Extra children such as a button need col-start-2, or they land in the icon column.",
    ],
    ai: [
      "Put the icon first, as a direct child, and match it to the variant: InfoIcon, CircleCheckIcon, TriangleAlertIcon, CircleAlertIcon.",
      "Write the title as the fact and the description as what to do next. Keep both short.",
      "Use ok, warn and danger only for a real state. Use default for neutral information.",
      "Do not colour the alert with className. Only the icon takes the state colour.",
      "Add col-start-2 to any extra child, such as an action button.",
    ],
    related: ["toast", "alert-dialog", "dialog", "field", "badge", "empty-state"],
  },

  accordion: {
    avoid: [
      { text: "For one section. There is nothing to choose between.", use: "collapsible" },
      { text: "To switch between views of the same content.", use: "tabs" },
      { text: "For steps that people finish in order.", use: "stepper" },
      { text: "For content most people need. Hiding it costs everyone a click." },
    ],
    examples: [
      { id: "AlwaysOneOpen", title: "Always one open", text: "type=\"single\" without collapsible keeps one item open at all times." },
      { id: "ExpandAll", title: "Expand and collapse all", text: "type=\"multiple\" with a controlled value lets two buttons open or close every item." },
      { id: "LockedItem", title: "Disabled item", text: "A disabled item dims and ignores the pointer. The badge says which plan unlocks it." },
    ],
    keyboard: [
      ["Enter / Space", "Opens or closes the focused item."],
      ["Arrow Down / Arrow Up", "Moves focus to the next or previous trigger."],
      ["Home / End", "Moves focus to the first or last trigger."],
      ["Tab", "Moves focus to the next focusable element, which may be inside an open item."],
    ],
    a11y: [
      "Each trigger is a button inside a heading, with aria-expanded, and it controls a region labelled by the trigger.",
      "The heading is an h3, which fits under an h2. Pass level on AccordionTrigger when the heading above it is another one.",
      "The plus is decoration and hidden from screen readers. The trigger text is the name, so write it as a clear label.",
    ],
    motion: [
      "The content opens by height over 260ms and closes over 180ms, both with ease-plain. The plus turns 45 degrees into a cross on the spring over 180ms.",
      "Under reduced motion the content snaps open and shut, and the plus turns into a cross at once.",
    ],
    responsive: [
      "The accordion fills its parent, so set a max width on the root. Trigger text wraps and the plus stays at the right edge.",
      "Each trigger has 16px of padding above and below its text, which makes a comfortable touch target.",
    ],
    ai: [
      "type is required. Use \"single\" or \"multiple\", and give every AccordionItem a unique value.",
      "Add collapsible with type=\"single\" so an open item can close. Leave it out when one item must stay open.",
      "Put text and simple controls in AccordionContent. Do not put a button or a link inside AccordionTrigger.",
      "className on AccordionContent goes to the inner padded div, so it is safe to change the padding there.",
      "Control it with value and onValueChange when other buttons need to open items. Use an array for multiple.",
    ],
    related: ["collapsible", "tabs", "stepper", "card", "separator", "tree-view"],
  },

  collapsible: {
    avoid: [
      { text: "For several sections that belong together. Open one at a time or all at once.", use: "accordion" },
      { text: "For a list of actions that closes when one is picked.", use: "dropdown-menu" },
      { text: "For a panel that floats over the page and closes on an outside click.", use: "popover" },
    ],
    examples: [
      { id: "ShowMore", title: "Show more", text: "A controlled list reveals the rest of its rows, and the label and chevron follow the state." },
      { id: "RequestDetails", title: "Row with details", text: "The whole row is the trigger, and the content holds a Code block." },
      { id: "Locked", title: "Disabled", text: "disabled on the root turns the trigger off while the badge says which plan unlocks it." },
    ],
    keyboard: [
      ["Enter / Space", "Opens or closes the content when the trigger has focus."],
      ["Tab", "Moves focus to the trigger, then on to anything inside open content."],
    ],
    a11y: [
      "The trigger is a button with aria-expanded and aria-controls, so a screen reader hears whether the content is open.",
      "An icon-only trigger needs an aria-label that says what it opens.",
      "Closed content is out of the tab order and screen readers skip it.",
    ],
    motion: [
      "The content opens by height over 260ms and closes over 180ms, both with ease-plain.",
      "There is no motion on the trigger. Turn a chevron with transition-transform duration-(--motion-base) ease-plain and group-data-[state=open], and add motion-reduce:transition-none.",
      "Under reduced motion the content opens and closes at once.",
    ],
    responsive: [
      "It has no breakpoints. The trigger and the content take the width of the Collapsible, and text wraps.",
      "The content is cut off 4px outside its edge, so the focus outline of a field that touches the edge shows. A browser without overflow-clip-margin cuts at the edge itself. Give the content some padding inside to be sure.",
    ],
    ai: [
      "Use asChild on CollapsibleTrigger with a Button. Never put a Button inside a trigger that is already a button.",
      "Pass defaultOpen for a section that starts open. Use open and onOpenChange when the label or an icon follows the state.",
      "Put padding on a child inside CollapsibleContent, not on CollapsibleContent, or the height animation does not close fully.",
      "Give an icon-only trigger an aria-label.",
      "Use Accordion when there are several related sections.",
    ],
    related: ["accordion", "dropdown-menu", "popover", "button", "switch", "tree-view"],
  },

  "code-block": {
    avoid: [
      { text: "For a key or a shortcut inside a sentence.", use: "kbd" },
      { text: "To let people edit code. It is read only.", use: "textarea" },
      { text: "For a long log or a whole file. There are no line numbers and no folding. Link to the file instead." },
    ],
    examples: [
      { id: "Bare", title: "Without a name", text: "No header. The copy button floats in the top right corner." },
      { id: "PackageManagers", title: "Package manager switch", text: "The head slot holds a small group of buttons that swap the command." },
      { id: "LongLines", title: "Long lines", text: "Lines do not wrap. They scroll sideways inside the block." },
    ],
    keyboard: [
      ["Tab", "Moves focus to the copy button, then to the code."],
      ["Arrow Left / Arrow Right", "On the code, scrolls a long line."],
      ["Enter / Space", "Copies the code."],
    ],
    a11y: [
      "The code sits in a pre with a code element, so a screen reader reads it as text.",
      "The copy button is named Copy plus the file name, or Copy code without one. After a click its name becomes Copied. copyLabel and copiedLabel change the words.",
      "The file name is plain text in the header, not a heading.",
    ],
    motion: [
      "The block does not move. The copy button swaps its icon for a check that draws in, and swaps back after about 1.8 seconds.",
      "Under reduced motion the icons fade without scaling, and the check appears without drawing.",
    ],
    responsive: [
      "The block fills its parent. Long lines scroll sideways, so set a max width on it.",
      "A long file name is cut with an ellipsis, so the copy button always stays in view.",
      "Without a name the copy button sits over the end of the first line. Keep that line short, or add a name.",
    ],
    ai: [
      "Always pass the raw code. The copy button copies code, even when you also pass html.",
      "Pass name for a file or a label like terminal. Leave it out for a short command.",
      "With Shiki, pass a light and a dark theme and defaultColor: \"light-dark()\", so the colours follow the mode. One dark theme cannot be read on the light card.",
      "Pass html only from your own highlighter, such as Shiki on the server. It is set as raw HTML, so never build it from user input.",
      "Do not wrap it in a pre or add another copy button.",
      "Use plain code for a word inside a sentence. Use Kbd for keys.",
    ],
    related: ["copy-button", "kbd", "tabs", "card", "scroll-area", "textarea"],
  },

  skeleton: {
    avoid: [
      { text: "For a button or an action in progress. Disable the button and show a spinner.", use: "spinner" },
      { text: "For a task whose progress you know.", use: "progress" },
      { text: "For a list that finished loading and has nothing in it.", use: "empty-state" },
    ],
    examples: [
      { id: "CardPlaceholder", title: "Card placeholder", text: "The same header, number and buttons as the real card, drawn as grey blocks." },
      { id: "RowsLoading", title: "Rows", text: "Each row keeps the row height, so the list does not jump when the data lands." },
      { id: "LoadedSwap", title: "Loading and loaded", text: "A button toggles between a profile skeleton and the real profile at the same size." },
    ],
    keyboard: [],
    a11y: [
      "A skeleton is hidden from screen readers, so a screen reader hears nothing while the page loads.",
      "Add a visually hidden line such as Loading invoices inside a role=\"status\" element, so people who cannot see the blocks still hear that something is loading.",
      "Set aria-busy on the area while it loads.",
    ],
    motion: [
      "It pulses its opacity on a 2 second loop, with Tailwind's animate-pulse.",
      "Under reduced motion the pulse stops and the block stays a still grey shape.",
    ],
    responsive: [
      "A skeleton has no size of its own. An empty one has no height, so give every block a height and a width.",
      "Percent widths shrink with the container. A fixed width such as w-52 can overflow a narrow one, so pair it with max-w-full.",
    ],
    ai: [
      "Match the size and shape of what will load, so the page does not jump when it arrives.",
      "Give every Skeleton a height and a width with className. Use rounded-full for avatars, buttons and badges.",
      "Vary the line widths a little in a list, so the rows do not read as a barcode.",
      "Use it for the first load of content. For an action, disable the button instead.",
      "Add an sr-only status line and aria-busy, since a skeleton itself is hidden from assistive tech.",
    ],
    related: ["spinner", "progress", "empty-state", "card", "table", "avatar"],
  },

  separator: {
    avoid: [
      { text: "Between rows of a table.", use: "table" },
      { text: "Between the sections of a marketing page. Those are set apart by space alone." },
      { text: "As a drag handle between two panes.", use: "resizable" },
    ],
    examples: [
      { id: "OrDivider", title: "Divider with a word", text: "Two separators share a row with the word between them." },
      { id: "Toolbar", title: "Vertical, in a toolbar", text: "Vertical separators split icon buttons into groups. h-5 sets the height." },
    ],
    keyboard: [],
    a11y: [
      "A separator is decorative by default. It renders with role=\"none\", so screen readers skip it.",
      "Pass decorative={false} when the split carries meaning. It then has role=\"separator\", and a vertical one adds aria-orientation.",
      "A separator is not focusable and is not a heading. Use a heading to name a group.",
    ],
    motion: [
      "A separator does not move.",
    ],
    responsive: [
      "A horizontal separator fills the width of its parent.",
      "A vertical one stretches to the height of a flex row. In a plain block it has no height, so put it in a flex row or give it a height such as h-5.",
    ],
    ai: [
      "Use it between groups, not around every item. Use divide-y or a border for rows in a list.",
      "Put a vertical separator in a flex row, and add a height such as h-5 when the row has none.",
      "It has no margin. Add spacing with className, like my-4 or mx-1.",
      "Do not recolour it with a bg class. The line colour is a token.",
      "Leave decorative on. Set decorative={false} only when the split carries meaning.",
    ],
    related: ["card", "table", "button-group", "resizable", "breadcrumb", "dropdown-menu"],
  },

  "scroll-area": {
    avoid: [
      { text: "To scroll the page. Let the page scroll natively." },
      { text: "For a very long list. It renders every item. Split it into pages.", use: "pagination" },
      { text: "For slides that people flick through one at a time.", use: "carousel" },
    ],
    examples: [
      { id: "Horizontal", title: "Horizontal", text: "A row of project tiles scrolls sideways with a ScrollBar set to horizontal." },
      { id: "BuildLog", title: "Both directions", text: "type=\"always\" keeps both bars visible for a log with long lines." },
      { id: "Notifications", title: "Fixed header, scrolling body", text: "A Card keeps its header in place while a list scrolls below it." },
    ],
    keyboard: [
      ["Tab", "Moves focus to the first link or button inside. Where the browser makes scrollers focusable, an area with none takes focus itself and shows a ring."],
      ["Arrow Up / Arrow Down", "Scrolls by a line. This is the browser's own scrolling."],
      ["Page Up / Page Down", "Scrolls by a page."],
      ["Home / End", "Scrolls to the top or the bottom."],
    ],
    a11y: [
      "The content scrolls natively underneath, so a screen reader reads all of it, whether it is in view or not.",
      "The custom scrollbar is only a visual. It adds no controls for assistive tech.",
      "Links and buttons inside scroll into view when they take focus.",
    ],
    motion: [
      "The scrollbar fades in over 180ms when you hover the area or scroll it, and hides again after 600ms. The thumb darkens on hover.",
      "Scrolling is the browser's own, so reduced motion has nothing to turn off here.",
    ],
    responsive: [
      "The content scrolls by touch as usual. The scrollbar track ignores touch, so dragging it does not scroll the page.",
      "Give it a width of w-full with a max width, so it fits a phone. For horizontal scroll, put the content in a w-max element.",
      "The thumb is thin (10px with padding), so people on a phone scroll by swiping the content.",
    ],
    ai: [
      "Give it a height such as h-48, a max height such as max-h-72, or a width for horizontal scroll.",
      "To scroll from code, or for a virtual list, use viewportRef. It is the element that scrolls. ref is the box around it.",
      "For horizontal scroll, wrap the content in a w-max element and add <ScrollBar orientation=\"horizontal\" /> as a child.",
      "Use type=\"always\" when the bar must stay in view, like a log. Leave the default for lists.",
      "Do not wrap a page in it. Do not nest one inside another that scrolls the same way.",
      "Round the box with className on the ScrollArea itself, along with the border.",
    ],
    related: ["table", "command", "select", "carousel", "resizable", "sheet"],
  },
};
