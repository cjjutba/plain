import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  table: {
    avoid: [
      { text: "For rows that people sort, filter, page or select in the browser. DataTable does that and is built on Table.", use: "data-table" },
      { text: "For a few big numbers with a label and a change.", use: "stat" },
      { text: "To line things up on a page, like form fields or a pricing layout. A table tells screen readers there is data in rows and columns. Use a grid or flex for layout." },
    ],
    examples: [
      { id: "Totals", title: "Caption and totals", text: "A caption names the table and a footer row adds the total, with the numbers lined up at the end." },
      { id: "Selectable", title: "Checkbox column", text: "A checkbox in each row, and data-state=\"selected\" tints the rows that are chosen." },
      { id: "Wide", title: "Wide table", text: "More columns than fit scroll sideways inside the box while the page stays put." },
      { id: "StickyHeader", title: "Sticky header", text: "The box has a height and the header stays in view while the rows scroll under it." },
    ],
    keyboard: [],
    a11y: [
      "It renders a real table with thead, tbody and th cells, so screen readers announce the column header as people move between cells.",
      "Name the table with TableCaption or an aria-label on Table. The caption shows under the table.",
      "A table that scrolls needs a way in from the keyboard. Pass containerProps with tabIndex 0, role region and an aria-label.",
      "A header cell with no text, like an actions column, needs one. Put a span with sr-only inside TableHead.",
      "Controls inside cells need their own names. A checkbox in a row needs an aria-label that says which row.",
    ],
    motion: [
      "A row in the body changes background on hover over 120ms. Header and footer rows do not. Nothing else moves, so reduced motion changes nothing here.",
    ],
    responsive: [
      "Table sits in a box with overflow-x-auto, so a wide table scrolls sideways inside it and the page does not. The same box is what a sticky header sticks to.",
      "Header cells never wrap. Cells do, so add whitespace-nowrap to them if you want the table to scroll instead of squeezing the text.",
      "Row height is h-row: 42px in comfortable density and 34px in compact.",
    ],
    ai: [
      "Build it from the parts: Table, TableHeader, TableBody, then TableRow with TableHead or TableCell. Add TableFooter and TableCaption only when you need them.",
      "Align a number column to the end with text-end on both its TableHead and its TableCell, and add tabular-nums to the cells.",
      "Set IDs, dates and file names in font-mono text-[12.5px] text-ink-2. Everything else stays in the interface font.",
      "Do not add row borders, row fills or a scroll wrapper. The hairlines and the sideways scroll are built in, and containerProps and containerRef reach the box.",
      "For a sticky header, pass sticky to TableHeader and a height such as max-h-80 in containerProps.className. On a background other than a card, give TableHeader the same bg class.",
      "Use Table when the server sorts and pages the rows. Use DataTable when the browser does.",
    ],
    related: ["data-table", "pagination", "badge", "checkbox", "card", "skeleton"],
  },

  "data-table": {
    avoid: [
      { text: "When the server pages the rows, or when sort and page must live in the URL. DataTable holds them in its own state and keeps every row in memory. Render a Table and sort on the server.", use: "table" },
      { text: "When you need column resizing, grouping or pinned columns. Use TanStack Table with the Table parts.", use: "table" },
      { text: "For a short list that nobody sorts or filters. A plain Table is lighter.", use: "table" },
    ],
    examples: [
      { id: "BulkActions", title: "Bulk actions", text: "onSelectedChange feeds a button above the table, and a new key clears the selection after the action." },
      { id: "CellsAndValues", title: "Cells and sort values", text: "value feeds sorting and the filter, while cell shows a formatted size and date." },
      { id: "NoMatches", title: "No matches", text: "A custom empty message with a button that clears the filter." },
    ],
    keyboard: [
      ["Tab", "Moves through the sort buttons, the checkboxes and the two page buttons."],
      ["Enter / Space", "On a column header, cycles the sort: ascending, descending, off. On a page button, changes the page."],
      ["Space", "On a checkbox, selects or clears that row, or every row on the page."],
    ],
    a11y: [
      "The header cell of the sorted column gets aria-sort of ascending or descending. Sorting is a real button inside the header, so it is in the tab order.",
      "The count under the table is an aria-live polite region. It speaks the new range and the selected count after paging, filtering or selecting.",
      "The header checkbox is named \"Select all rows on this page\" and shows as mixed when some rows are picked. A row checkbox is named after the row, like \"Select INV-2041\". It uses the first column's value, or what rowLabel returns.",
      "aria-label, aria-labelledby and aria-describedby go to the table itself. Name it when there is no heading right above.",
      "The previous and next buttons are named. At the ends they are aria-disabled, so the one that was pressed keeps its focus.",
    ],
    motion: [
      "The sort arrow turns 180 degrees on the spring between ascending and descending, and pops in when a column starts sorting.",
      "Sorting, filtering and paging swap the rows at once. A row changes background on hover over 120ms.",
      "Under reduced motion the arrow turns and appears at once.",
    ],
    responsive: [
      "The table scrolls sideways inside its own box when the columns do not fit. The count and the page buttons stay in one row under it.",
      "A column's className goes on its header and on its cells, so className: \"hidden sm:table-cell\" drops that column on a phone.",
      "The root has min-w-0, so it can shrink inside a flex or grid parent.",
    ],
    ai: [
      "Type the columns as DataTableColumn<Row>[]. Every column needs an id, a header and a value. value returns a string or a number, never JSX. Put markup in cell.",
      "Pass a stable rowId, such as the record id. Never use the array index.",
      "It has no search box. Keep the text in your own state, render a SearchField, and pass the text as filter.",
      "Give it an aria-label. Pass rowLabel when the first column does not name the row, and labels for a page that is not in English.",
      "A new filter goes back to the first page by itself.",
      "Build the columns in a client component. They hold functions, so a server component cannot pass them down.",
      "Selection, sort and page live inside the table. To clear them after the data changes, give DataTable a new key.",
    ],
    related: ["table", "search-field", "pagination", "badge", "checkbox", "empty-state"],
  },

  spinner: {
    avoid: [
      { text: "While a page, a card or a list loads. Show a Skeleton in the shape of what is coming.", use: "skeleton" },
      { text: "When you know how far along the work is.", use: "progress" },
      { text: "On its own in the middle of an empty area. With no words beside it, people cannot tell what is loading. Put it inside the thing that waits, or add text." },
      { text: "To confirm that something worked. A ring that disappears says nothing.", use: "toast" },
    ],
    examples: [
      { id: "BuildSteps", title: "Steps in progress", text: "One spinner marks the step that is running, between done steps and steps still waiting." },
      { id: "LoadMore", title: "Load more", text: "A button shows the spinner while the next batch loads, and the list is marked busy." },
      { id: "SizeAndColour", title: "Size, colour and label", text: "A size class sets the size, the text colour sets the colour, and a label names it when no words do." },
    ],
    keyboard: [],
    a11y: [
      "It is an svg with role=\"status\" and the label \"Loading\". Pass label to say what is loading. Some screen readers stay silent when a status appears together with its text, so for news that matters keep an empty role=\"status\" element on the page and write into it.",
      "Next to text that already says what is happening, pass aria-hidden so it is not announced twice.",
      "It does not mark the area it loads. Set aria-busy on the list or card yourself.",
    ],
    motion: [
      "The ring turns with animate-spin, one turn a second at a steady speed.",
      "Under reduced motion it stops turning and pulses slowly instead.",
    ],
    responsive: [
      "It is 16px at every width and has shrink-0, so it does not squash in a flex row.",
      "It ignores density. Change the size with a size class such as size-6.",
    ],
    ai: [
      "Put it inside what is waiting: a button, a row or a panel. Disable the button while the spinner shows.",
      "Set the size with a size-* class and the colour with a text colour class on the spinner or its parent. It draws in the current text colour.",
      "Use Skeleton for page and list loads, and Progress when you know the amount.",
      "Pass label when the spinner stands alone, and aria-hidden when text beside it says the same thing.",
    ],
    related: ["skeleton", "progress", "button", "toast"],
  },

  progress: {
    avoid: [
      { text: "For a level that is not going anywhere, like storage used or seats taken.", use: "meter" },
      { text: "To show where someone is in a flow with named steps, like signup or checkout.", use: "stepper" },
      { text: "While a page or a list loads.", use: "skeleton" },
      { text: "For a short wait with no known length, inside a button.", use: "spinner" },
    ],
    examples: [
      { id: "UploadQueue", title: "Upload queue", text: "One bar per file, each named for screen readers, with done and queued states." },
      { id: "SetupSteps", title: "Steps with a max", text: "max is the number of steps, and getValueLabel sets what screen readers hear." },
      { id: "RunToDone", title: "Run to done", text: "A task that runs to 100 percent, then says it has finished in a status message." },
    ],
    keyboard: [],
    a11y: [
      "It renders role=\"progressbar\" with aria-valuenow and aria-valuemax. With no value there is no aria-valuenow, so it reads as busy with an unknown length.",
      "The bar has no visible text, so it needs an aria-label or an aria-labelledby.",
      "Screen readers hear a percentage. When a count reads better, pass getValueLabel, for example \"3 of 5 steps done\".",
      "The bar is not a live region. Put the end result in text with role=\"status\".",
    ],
    motion: [
      "A known value moves the fill over 260ms with ease-plain. Under reduced motion it jumps.",
      "With no value the fill slides across the track in a 1.4 second loop on the in and out curve. Under reduced motion it fills the track and pulses.",
    ],
    responsive: [
      "The bar is w-full and 6px tall at every width. Set its width from the parent, or with max-w on the bar.",
    ],
    ai: [
      "Always pass aria-label or aria-labelledby.",
      "A value outside 0 to max is held inside it, and a max of 0 is an empty bar.",
      "Pass value as a number from 0 to max. Leave value out when the length is unknown, because 0 reads as zero percent.",
      "Show the number or the step count as text beside the bar. Progress draws none.",
      "Update value and let the component animate. Do not add your own transition or set a fill colour.",
      "Use Meter, not Progress, for a level such as storage used.",
    ],
    related: ["meter", "spinner", "skeleton", "stepper", "toast", "file-upload"],
  },

  meter: {
    avoid: [
      { text: "For a task that will finish, like an upload or an import.", use: "progress" },
      { text: "For a value that people set themselves.", use: "slider" },
      { text: "For one headline number with its change since last time.", use: "stat" },
    ],
    examples: [
      { id: "StorageQuota", title: "Tone from the level", text: "The track turns warn near the limit and danger at it, picked from the value." },
      { id: "BudgetUsed", title: "Currency format", text: "The format prop sets how the value is written, here as whole dollars." },
      { id: "CustomRange", title: "Custom range", text: "min and max can start above or below zero, like a 1 to 5 rating or a score from -100 to 100." },
    ],
    keyboard: [],
    a11y: [
      "The root has role=\"meter\" with aria-valuenow, aria-valuemin and aria-valuemax. MeterLabel names it through aria-labelledby with no extra code.",
      "MeterValue is hidden from screen readers. They hear aria-valuetext, which is a percentage unless you pass getAriaValueText or format. Make it match the text people see.",
      "Colour is not the only signal. Keep the number visible beside the bar.",
    ],
    motion: [
      "The fill changes width and colour over 260ms with ease-plain. Under reduced motion the change is instant.",
    ],
    responsive: [
      "A grid puts the label and the value on one row and the track below them at full width. The value keeps its own width on the right, and a long label wraps.",
      "It is w-full. Set the width from the parent.",
    ],
    ai: [
      "Put the parts in this order: MeterLabel, MeterValue, MeterTrack. The grid places the track on the row below.",
      "Use real units for value, min and max. Write the visible text with a function in MeterValue, and pass getAriaValueText so screen readers hear the same words.",
      "Leave tone off while there is room. Use warn when the limit is close and danger at the limit. Do not use tone for decoration.",
      "Use Progress for a task and Meter for a level. Do not pick by looks.",
    ],
    related: ["progress", "stat", "slider", "badge", "card"],
  },

  "empty-state": {
    avoid: [
      { text: "While data is still loading. A flash of \"nothing here\" reads as an error. Show a Skeleton first.", use: "skeleton" },
      { text: "When loading failed. That is an error, not an empty list. Say what went wrong and offer a retry.", use: "alert" },
      { text: "For one empty cell or a short gap inside a row. A line of grey text does the job." },
    ],
    examples: [
      { id: "NoResults", title: "No search results", text: "A search that finds nothing says so and offers to clear the search." },
      { id: "InCard", title: "First use, in a card", text: "A dashed frame inside a card, with one main action and one quiet one." },
      { id: "InPopover", title: "Small and text only", text: "No icon and no action, for a panel or popover that has nothing in it." },
    ],
    keyboard: [],
    a11y: [
      "The title is an h3. Where the heading above it is not an h2, pass asChild to EmptyStateTitle and put the right heading inside.",
      "The icon is hidden from screen readers. The title and the description carry the meaning.",
      "It has no live region. If a list empties while someone types, announce the result count in a separate role=\"status\" element.",
    ],
    motion: [
      "It does not move.",
    ],
    responsive: [
      "It is a centred column with 24px of side padding, and the description stops at 42 characters, so the text wraps neatly on a phone.",
      "The actions wrap onto a second line and stay centred when they do not fit.",
    ],
    ai: [
      "Write a title that says what is missing, like \"No issues yet\". Add one line on what goes here and one action that adds the first item.",
      "Use one default Button for the main action. A second action is a ghost Button.",
      "Write different copy for a first visit and for a filter that finds nothing. For a filter, offer to clear it.",
      "Show it only after the data has loaded and is empty.",
      "Add a frame with className, like rounded-(--card-radius) border border-dashed border-line-strong. It has no border of its own.",
    ],
    related: ["button", "card", "data-table", "skeleton", "alert"],
  },

  stat: {
    avoid: [
      { text: "For a level against a limit, like storage used or seats taken.", use: "meter" },
      { text: "For many numbers that share the same fields. Put them in rows.", use: "table" },
      { text: "For a count beside a label or a nav item.", use: "badge" },
    ],
    examples: [
      { id: "Summary", title: "Three in one card", text: "Stats split by hairlines inside a single card. They stack on a phone." },
      { id: "GoodNews", title: "Which way is good news", text: "The arrow shows the direction, and good decides whether it is green or red." },
      { id: "Loading", title: "Loading", text: "A Skeleton replaces the value and the hint while the numbers load." },
    ],
    keyboard: [],
    a11y: [
      "It is plain text in a div, so screen readers read the label, the value and the hint in order. Keep the label first.",
      "The arrow in StatDelta is hidden from screen readers, and they cannot see the colour. Put the direction in words, like \"Down 0.4 pts\", or in an sr-only span.",
      "Set aria-busy on the Stat while it loads.",
    ],
    motion: [
      "When a plain string or number value changes, each digit rolls to its new number on the spring over 260ms, the rightmost first, like an odometer. Symbols such as $ and commas stay put.",
      "The first paint is still, and the rolling is CSS only, so it works in a server component.",
      "Under reduced motion the digits change at once.",
    ],
    responsive: [
      "It has min-w-0, so it can shrink inside a grid cell. The hint wraps to a second line when the change and its comparison do not fit.",
      "The value is 28px at every width. Lay stats out in a grid with fewer columns on a phone.",
    ],
    ai: [
      "Order the parts: StatLabel, StatValue, then a StatHint that holds a StatDelta and the comparison.",
      "Always say what the change is compared with, like \"vs last month\".",
      "Set good=\"down\" when a lower number is better, as with churn, errors or latency. trend only sets the arrow.",
      "Format numbers before you pass them, for example with Intl.NumberFormat. The value uses the interface font with tabular figures, never mono.",
      "Wrap it in a Card or add border classes. Stat draws no frame.",
    ],
    related: ["card", "meter", "badge", "progress", "skeleton", "table"],
  },

  timeline: {
    avoid: [
      { text: "For steps that someone still has to do.", use: "stepper" },
      { text: "For a long log with thousands of entries, or entries that have columns of fields.", use: "data-table" },
      { text: "For a conversation. A thread needs avatars, long text and replies, which a timeline does not give you." },
    ],
    examples: [
      { id: "OrderStatus", title: "Status tones", text: "Icons and tones mark delivered, delayed and failed events, and a plain dot marks the rest." },
      { id: "IssueActivity", title: "Activity on an issue", text: "Entries from people, with a badge inside the title and a short comment as the body." },
      { id: "ShowOlder", title: "Show older", text: "Three events first, and a button that reveals the rest." },
    ],
    keyboard: [],
    a11y: [
      "It is an ordered list, so screen readers say how many items there are and which one they are on. Keep the document order the same as the order on screen.",
      "The dots are hidden from screen readers. Say what happened in the title, like \"Deploy failed\", and do not rely on the tone.",
      "TimelineTime renders a time element. Pass dateTime with a machine-readable value, most of all when the visible text is relative.",
      "Name the list with an aria-label on Timeline.",
    ],
    motion: [
      "It does not move.",
    ],
    responsive: [
      "Each item is a 24px column for the mark and a flexible column for the text, with min-w-0, so a long title wraps instead of overflowing.",
      "It is as wide as its parent. Set a max-w on a wide page.",
    ],
    ai: [
      "Nest the parts as Timeline, TimelineItem, then TimelineDot and TimelineContent side by side. TimelineTitle, TimelineTime and TimelineDescription go inside the content.",
      "Pick one order and keep it. Newest first for activity, oldest first for a process.",
      "Pass an icon to TimelineDot for a 24px badge, or nothing for a plain dot. Do not set the icon size.",
      "Use tone for state only: ok, warn and danger. brand marks the current event.",
      "Pass dateTime to TimelineTime. The mono style comes from the component.",
    ],
    related: ["stepper", "badge", "avatar", "card", "collapsible", "data-table"],
  },

  "tree-view": {
    avoid: [
      { text: "For one level of sections that open and close.", use: "accordion" },
      { text: "For navigation around an app.", use: "sidebar" },
      { text: "For picking a value in a form.", use: "select" },
      { text: "When people need to pick a folder or several items. Only a leaf can be selected, and only one at a time." },
    ],
    examples: [
      { id: "OpenFile", title: "Controlled selection", text: "The selected file lives in your state and shows beside the tree. Its folder opens on its own." },
      { id: "ExpandAll", title: "Expand and collapse all", text: "expanded holds the open branches, so two buttons can open or close them all." },
    ],
    keyboard: [
      ["Tab", "Moves focus into the tree, onto one row, and out of it. The tree is one tab stop."],
      ["Arrow Down / Arrow Up", "Moves to the next or previous visible row."],
      ["Arrow Right", "Opens a closed branch. On an open branch, moves to its first child."],
      ["Arrow Left", "Closes an open branch. Otherwise moves to the parent row."],
      ["Home / End", "Moves to the first or last visible row."],
      ["Enter / Space", "Opens or closes a branch. Selects a leaf."],
      ["Any letter", "Moves to the next visible row that starts with it."],
    ],
    a11y: [
      "The list has role=\"tree\" and each row has role=\"treeitem\" with aria-level and aria-selected, plus aria-expanded on branches. Rows are flat, so aria-level carries the depth, and aria-posinset and aria-setsize the place among its siblings.",
      "Give the tree an aria-label or an aria-labelledby.",
      "Only one row is in the tab order at a time, and focus returns to the last row you used, or to the selected row after it changes from outside.",
      "Keys held with Alt, Ctrl or Cmd are left to the browser, so Alt and Left still goes back a page.",
      "The rows of a closed branch are not rendered, so screen readers do not find them until it opens.",
      "With more than 200 rows open, only the ones near the window are rendered. The keys still reach every row, and aria-posinset and aria-setsize still count them all.",
    ],
    motion: [
      "The chevron turns 90 degrees over 180ms when a branch opens.",
      "The rows of a branch you open drop in from 4px above and fade over 180ms, one after another. Closing removes them at once, and nothing moves on first paint.",
      "Under reduced motion the chevron turns at once and the rows only fade.",
    ],
    responsive: [
      "A row is as wide as the parent and its label truncates with an ellipsis, so a long name never wraps.",
      "Each level indents 16px, so a deep tree on a phone leaves little room for the label.",
      "Row height follows the density: 34px in comfortable and 30px in compact.",
    ],
    ai: [
      "Give every node an id that is unique across the whole tree, not only among its siblings.",
      "Pass an aria-label to TreeView.",
      "Only leaves call onSelectedChange. A click on a branch opens or closes it. Do not build a folder picker with it.",
      "Control selection with selected and onSelectedChange. The branches around it open when it is selected or loaded.",
      "Use defaultExpanded for the branches open at first. Use expanded with onExpandedChange to save them, to open or close them all, or to load a branch when it opens. Then open the branches around the selected item yourself.",
      "To bring a row into view, select it first. With more than 200 rows open, one that is far from the window is not in the page unless it is selected or focused, so the browser's own find misses it too.",
      "Your ref and handlers on TreeView run beside the built-in ones. Call event.preventDefault() in yours to stop a key or a click.",
      "Pass Plain icons as elements on the node, with no size class. TreeView sizes them to 16px. It is a client component, so use it from one when you pass functions.",
    ],
    related: ["accordion", "collapsible", "sidebar", "scroll-area", "breadcrumb"],
  },

  carousel: {
    avoid: [
      { text: "When every slide matters. Most people see only the first. Lay them out in a grid." },
      { text: "For views of one page that people switch by name.", use: "tabs" },
      { text: "For steps that people complete in order.", use: "stepper" },
      { text: "For a banner that should rotate by itself. It never moves on its own, by design." },
    ],
    examples: [
      { id: "Onboarding", title: "Slides with actions", text: "Each slide holds a button, with the dots on the left and the arrows on the right." },
      { id: "ReleaseNotes", title: "Arrows in a header", text: "The controls row comes first, so the arrows sit above the slides beside a title." },
      { id: "StatsSwipe", title: "Dots only", text: "A version for touch, with no arrows and the dots centred." },
    ],
    keyboard: [
      ["Arrow Left / Arrow Right", "Goes to the previous or next slide. It works while focus is on an arrow, a dot, or a button or link inside a slide. Fields, sliders, tabs and other parts that use the arrows keep them. In a right to left page they swap."],
      ["Tab", "Moves through the arrows, the dots and any controls inside the slides."],
      ["Enter / Space", "On an arrow or a dot, goes to that slide."],
    ],
    a11y: [
      "The root is a region with aria-roledescription=\"carousel\". Give it an aria-label. Each slide is a group with aria-roledescription=\"slide\", so label each one \"2 of 5\" with aria-label.",
      "The arrows are named \"Previous slide\" and \"Next slide\" and are aria-disabled at the ends, so the one that was pressed keeps its focus. Each dot is named \"Slide 2 of 5\", and the current one has aria-current. dotLabel on CarouselDots changes the words.",
      "It never moves on its own, so there is no pause button to add.",
      "Slides out of view stay in the page. Screen readers can still read them, and a control inside one can still take Tab.",
    ],
    motion: [
      "Moving to a slide is a smooth scroll. Under reduced motion it jumps.",
      "The current dot stretches from 6px to 16px over 180ms as the slide changes. Under reduced motion it changes at once.",
    ],
    responsive: [
      "Each slide is as wide as the carousel, so one shows at a time on any screen. Swipe and trackpad scroll it natively and it snaps to a slide.",
      "The arrows and dots stay on a phone. Each dot is a 24px button around a 6px mark, so neighbours do not overlap.",
      "It measures again when its width changes or slides are added, so turning a phone keeps the right dot lit.",
    ],
    ai: [
      "Compose Carousel, CarouselContent and one CarouselItem per slide. Put CarouselControls, with CarouselDots, CarouselPrevious and CarouselNext, inside the Carousel before or after the content.",
      "Give Carousel an aria-label and each CarouselItem an aria-label like \"1 of 4\".",
      "Do not add autoplay, looping or timers.",
      "Your own ref, onScroll, onKeyDown and onClick on the parts run beside the built-in ones. Call preventDefault in onClick or onKeyDown to stop the carousel from moving.",
      "Keep one slide per view when you use dots and Next. With a smaller basis the last slides cannot reach the start of the row, so the dots stop short of the last one.",
    ],
    related: ["tabs", "stepper", "card", "scroll-area", "button"],
  },

  resizable: {
    avoid: [
      { text: "For a panel that slides over the page and closes again.", use: "sheet" },
      { text: "For a section that only opens and closes, with no dragging.", use: "collapsible" },
      { text: "On a phone, where panels side by side leave each one too narrow. Show one panel at a time with Tabs.", use: "tabs" },
      { text: "For a layout whose sizes never change. A grid is simpler." },
    ],
    examples: [
      { id: "CollapsibleSidebar", title: "Collapsible sidebar", text: "A collapsible panel that a button opens and closes through a panel ref." },
      { id: "PixelLimits", title: "Pixel limits", text: "Numbers are pixels, so the file list stays between 120 and 240 pixels wide." },
      { id: "Inbox", title: "Three panes", text: "Folders, a message list and a reading pane, with two handles and a minimum size on each panel." },
    ],
    keyboard: [
      ["Tab", "Moves focus to a handle."],
      ["Arrow Left / Arrow Right", "Resizes panels that sit side by side."],
      ["Arrow Up / Arrow Down", "Resizes stacked panels."],
      ["Home / End", "Moves the handle toward the start or the end, as far as the panel limits allow."],
      ["Enter", "Collapses or restores the panel before the handle, if that panel is collapsible."],
      ["F6", "Moves focus to the next handle."],
      ["Shift F6", "Moves focus to the previous handle."],
    ],
    a11y: [
      "The handle is a focusable role=\"separator\" with aria-orientation, aria-valuenow, aria-valuemin and aria-valuemax, and aria-controls that points at the panel.",
      "A handle has no visible text. Give it an aria-label that says what it resizes, like \"Resize sidebar\".",
      "The grip from withHandle is hidden from screen readers. It is decoration.",
      "The line turns to the brand colour on keyboard focus and while it is dragged.",
    ],
    motion: [
      "Panels follow the pointer and the keys directly. The kit adds no transition to their size.",
      "The handle line changes colour over 120ms on hover, focus and drag. Nothing scales or travels, so reduced motion changes nothing.",
    ],
    responsive: [
      "The group fills its parent with h-full and w-full, so the parent needs a height as well as a width.",
      "The grab area is the 1px line plus 6px on each side, about 13px wide. That is small for a finger, so do not rely on dragging on a phone.",
      "Panels have min-w-0 and min-h-0, so their content can shrink below its natural size.",
    ],
    ai: [
      "Give the parent a height. The group fills it.",
      "Write sizes as strings with a unit, like \"30%\". A bare number means pixels.",
      "Set minSize on every panel so none can be dragged to nothing.",
      "Put a ResizableHandle between two panels, never at an end, and give each one an aria-label. Use withHandle on the main divider only.",
      "To open and close a panel from a button, make it collapsible and use usePanelRef from react-resizable-panels.",
    ],
    related: ["sheet", "collapsible", "scroll-area", "tabs", "separator"],
  },
};
