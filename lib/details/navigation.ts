import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  tabs: {
    avoid: [
      { text: "To go to another page. Tabs swap panels on one page. For routes, use links in a navigation bar.", use: "navigation-menu" },
      { text: "For a choice that is not a view, like text alignment or bold.", use: "toggle-group" },
      { text: "For steps that must be done in order.", use: "stepper" },
      { text: "For more than five or six sections. The list does not wrap, so a Select or a Sidebar scales better.", use: "select" },
    ],
    examples: [
      { id: "ProjectSections", title: "Sections with panels", text: "The line look with a count badge, a disabled tab and real panels." },
      { id: "BillingPeriod", title: "Controlled segmented", text: "value and onValueChange keep the choice in state, and each panel holds a price." },
      { id: "VerticalSettings", title: "Vertical", text: "orientation vertical puts the list beside the panel, with icons in the triggers." },
    ],
    keyboard: [
      ["Tab", "Moves focus to the active tab, then to its panel."],
      ["Arrow Left / Arrow Right", "Moves to the previous or next tab and opens it. It wraps at the ends."],
      ["Arrow Up / Arrow Down", "Does the same in a vertical list."],
      ["Home / End", "Moves to the first or last tab."],
      ["Enter / Space", "Opens the focused tab. Only needed with activationMode manual, since arrow keys open tabs on their own."],
    ],
    a11y: [
      "The list has role tablist, each trigger role tab with aria-selected, and each panel role tabpanel. Triggers and panels point at each other with aria-controls and aria-labelledby.",
      "aria-orientation follows the orientation prop. Arrow keys skip disabled tabs.",
      "Name the list with aria-label when a page has more than one set of tabs.",
      "An open panel takes focus and shows the focus ring, so the way from the tabs to the panel is never lost.",
      "A panel that is not open is not in the page, so a screen reader finds only the open one.",
    ],
    motion: [
      "One indicator slides to the active tab over 180ms with ease-plain. It moves and resizes, so it also fits tabs of different widths.",
      "On first paint, or when a hidden list becomes visible, the indicator is placed without sliding. It slides from the next change.",
      "Under reduced motion the indicator jumps to the new tab.",
    ],
    responsive: [
      "The list is inline-flex and triggers never wrap or shrink. More than four short labels will pass the edge of a phone. Wrap TabsList in a div with overflow-x-auto, or use a Select below sm.",
      "The line look draws its rule only as wide as the list. Add className=\"w-full\" to TabsList to run it edge to edge.",
    ],
    ai: [
      "Match every TabsTrigger value to a TabsContent value. Set defaultValue on Tabs, or value with onValueChange.",
      "Choose the look on TabsList: pill for views above a list, segmented for small settings such as 7 days or 30 days, line for page sections.",
      "Never style the active tab yourself. The sliding indicator draws it. A trigger can sit in TooltipTrigger asChild and keeps its look.",
      "A panel is unmounted when it closes, so its state resets. To keep a half-filled form, pass forceMount to TabsContent and add className=\"data-[state=inactive]:hidden\".",
      "Use Tabs for panels on one page. Do not use a trigger as a link to another route.",
    ],
    related: ["toggle-group", "navigation-menu", "sidebar", "stepper", "accordion", "select"],
  },
  breadcrumb: {
    avoid: [
      { text: "On a top-level page. The path has one item, so there is nowhere to go back to." },
      { text: "To show progress through steps.", use: "stepper" },
      { text: "As the main navigation of an app. A breadcrumb shows where you are. A sidebar shows where you can go.", use: "sidebar" },
    ],
    examples: [
      { id: "Collapsed", title: "Collapsed middle", text: "A menu holds the levels in between, so a long path stays on one line." },
      { id: "HomeAndSlash", title: "Home icon and slash", text: "An icon link as the first item, and a custom separator through children." },
      { id: "PageHeader", title: "Page header", text: "The path above a page title, with an action on the right." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves between the links in the path. The current page is not a stop."],
      ["Enter", "Follows the focused link."],
    ],
    a11y: [
      "It is a nav named Breadcrumb, and the path is an ordered list. Override aria-label on Breadcrumb when the page is not in English.",
      "BreadcrumbPage sets aria-current=\"page\" and is not a link, so screen readers say it is the current page.",
      "Separators are hidden from screen readers, so the list reads as items only.",
      "A link with only an icon, such as a home icon, needs an aria-label.",
    ],
    motion: [
      "A link changes colour on hover over 120ms. Nothing moves, so reduced motion changes nothing.",
    ],
    responsive: [
      "The list wraps, so a long path folds onto a second line on a phone. Collapse the middle levels into a DropdownMenu to keep it on one line.",
      "Text is the interface size and a link has no extra tap area. On a phone, consider showing only the parent level.",
    ],
    ai: [
      "Build it as Breadcrumb, BreadcrumbList, then a BreadcrumbItem for each level. Put the link or the page inside the item.",
      "Put one BreadcrumbSeparator between items. It is an li and a sibling of the items, not a child of one.",
      "End the path with BreadcrumbPage, never a link.",
      "Use BreadcrumbLink asChild with a router Link. Do not use onClick with router.push.",
      "Pass a child to BreadcrumbSeparator to change the glyph, such as a slash.",
    ],
    related: ["sidebar", "tabs", "dropdown-menu", "pagination", "navigation-menu"],
  },
  sidebar: {
    avoid: [
      { text: "For the top navigation of a marketing site, where links open panels.", use: "navigation-menu" },
      { text: "For switching panels inside one page.", use: "tabs" },
      { text: "As a drawer on a phone by itself. It has no breakpoint, so open it inside a Sheet below lg.", use: "sheet" },
      { text: "For actions on one item, like rename and delete.", use: "dropdown-menu" },
    ],
    examples: [
      { id: "NestedItems", title: "Nested items", text: "A Collapsible opens a SidebarMenuSub under Projects, with a count on Inbox." },
      { id: "WorkspaceSidebar", title: "Header and footer", text: "A workspace switcher in the header and the signed-in person in the footer." },
      { id: "IconRail", title: "Icon rail with tooltips", text: "collapsed turns labels into tooltips and the count into a dot." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves through the items, one stop each."],
      ["Enter / Space", "Presses the focused item. A link opens on Enter."],
    ],
    a11y: [
      "It renders an aside, a complementary landmark. Name it with aria-label. If it holds site navigation, wrap the menu in a nav element.",
      "An item with isActive set gets aria-current=\"page\" along with the raised pill. Set it only on the item for the current page.",
      "On the icon rail, labels stay in the page as hidden text, so each item is still read by name. Sighted people lose the label, so add a Tooltip to each item, with delayDuration={0}.",
      "A count is plain text after its button. On the rail it shrinks to a dot, and the number stays in the page.",
    ],
    motion: [
      "Collapsing animates the width between 264px and 64px over 260ms with ease-plain. The icons hold still.",
      "Labels fade out over 180ms while counts turn into dots and group labels into dividers.",
      "Item fill, colour and the active pill's shadow change over 120ms.",
      "Under reduced motion the width and the labels change at once.",
    ],
    responsive: [
      "It is 264px wide, or 64px collapsed, with no breakpoint of its own. On a phone, hide it and render the same Sidebar inside a Sheet.",
      "Item labels truncate instead of wrapping, before the count when there is one. SidebarContent scrolls on its own, so the Sidebar needs a parent with a set height.",
    ],
    ai: [
      "Put the Sidebar in a parent with a set height. It fills it with h-full and scrolls inside SidebarContent.",
      "Wrap every item label in a span. The icon rail hides labels through that span.",
      "Put the icon first inside SidebarMenuButton and leave its size alone.",
      "Put SidebarMenuBadge after the SidebarMenuButton, inside the same SidebarMenuItem.",
      "Use SidebarMenuButton asChild with a Link for navigation, and set isActive from the current route.",
      "Switch to the rail with the collapsed prop and keep that state yourself. Do not set the width.",
    ],
    related: ["navigation-menu", "tabs", "collapsible", "sheet", "tooltip", "breadcrumb"],
  },
  pagination: {
    avoid: [
      { text: "For a feed or log that people read from the top. A Load more button is simpler.", use: "button" },
      { text: "For steps in a flow.", use: "stepper" },
      { text: "Inside a Data table. It already pages its own rows.", use: "data-table" },
      { text: "For a list of ten items or fewer. Show them all." },
    ],
    examples: [
      { id: "UnderAList", title: "Under a list", text: "Numbered pages that change the rows above, with labels like Page 2." },
      { id: "OlderAndNewer", title: "Older and newer", text: "Custom text in Previous and Next, for a list with no page numbers." },
      { id: "WithSummary", title: "With a summary", text: "A range on one side and icon-only arrows on the other." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves between the links."],
      ["Enter", "Follows the focused link. On a disabled one it does nothing."],
    ],
    a11y: [
      "It is a nav named Pagination. Set aria-label when a page has two, such as Release notes.",
      "A link with isActive gets aria-current=\"page\". The ellipsis is hidden from screen readers.",
      "A number link reads only as 1 or 2. Add aria-label=\"Page 2\" to each.",
      "A disabled link has aria-disabled and no address, so nothing follows it. It keeps its place in the tab order, so focus is not lost on the last page.",
    ],
    motion: [
      "A link changes colour on hover over 120ms. Nothing moves, so reduced motion changes nothing.",
    ],
    responsive: [
      "Links that do not fit go to a second line, so a long row stays on the screen. Beside a text, such as a count, add shrink-0 to the Pagination to keep its links on one line.",
      "To keep one line on a phone, hide the numbers with className=\"hidden sm:block\" on each number's PaginationItem, and keep Previous and Next.",
      "Pass an sr-only span as the child of Previous or Next, and className=\"px-2\", to keep only the arrow.",
    ],
    ai: [
      "Use real hrefs such as ?page=3, so each page can be opened and shared. Keep the page in the URL.",
      "Mark the current page with isActive. Do not style it yourself.",
      "Show the first and last page, the current page and its neighbours. Put PaginationEllipsis where pages are skipped.",
      "Wrap each link in a PaginationItem inside PaginationContent. With a router, use asChild with its Link, on Previous and Next too. They keep their arrow.",
      "On the first page, pass disabled to Previous. Do the same for Next on the last page. Your onClick is not called.",
    ],
    related: ["button", "button-group", "data-table", "table", "tabs"],
  },
  "navigation-menu": {
    avoid: [
      { text: "Inside an app. Use a sidebar for sections and tabs for views.", use: "sidebar" },
      { text: "For a list of actions. That is a dropdown menu.", use: "dropdown-menu" },
      { text: "For the File, Edit and View menus of an editor.", use: "menubar" },
      { text: "When every item is a plain link. Links in a row need no panels." },
    ],
    examples: [
      { id: "FeaturedPanel", title: "Featured panel", text: "A two column panel with one large link beside a list, next to a plain link in the bar." },
      { id: "IconRows", title: "Icon rows", text: "Each row has an icon, a title and a line of text, laid out in a row." },
      { id: "ActiveLink", title: "Active link", text: "A bar of links with no panels. active marks the current page." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves along the bar. From an open item it goes into its panel, then on to the next item."],
      ["Enter / Space", "Opens or closes the panel of the focused trigger. Enter follows a link."],
      ["Arrow Down", "On an open trigger, moves focus into its panel."],
      ["Arrow Left / Arrow Right", "Moves focus between the triggers and links in the bar."],
      ["Home / End", "Moves focus to the first or last item in the bar."],
      ["Escape", "Closes the open panel."],
    ],
    a11y: [
      "The root is a nav with aria-label Main. Pass your own aria-label when a page has more than one nav.",
      "An open trigger has aria-expanded and aria-controls. A link with active set gets aria-current=\"page\".",
      "Links inside a panel are plain anchors, so give them real hrefs.",
    ],
    motion: [
      "The panel fades in and grows from 95 percent over 180ms and closes at 98 percent in 120ms. Its width and height follow the open item over 180ms, so moving between items resizes it.",
      "Moving between items slides the content in from the side you moved toward, by 32px. The chevron turns 180 degrees over 180ms.",
      "Under reduced motion the resize, the slide, the scale and the chevron turn are switched off.",
    ],
    responsive: [
      "A tap opens a panel on a touch screen. Hover is only for a mouse.",
      "Below 640px the panel takes the width of the bar, not of its content. The bar does not collapse, so on a phone swap it for a menu button that opens a Sheet.",
    ],
    ai: [
      "Give each panel a fixed width on its inner list, such as w-[280px] on the ul. The shared viewport sizes itself to it.",
      "Each NavigationMenuItem holds either a Trigger with Content, or a Link. Not both.",
      "For a plain link in the bar, pass className={navigationMenuTriggerClasses} to NavigationMenuLink, and set active on the link for the current page.",
      "Put panel links in a ul with an li for each. Give the link a title span and a text span.",
      "Do not put the menu in a parent with overflow hidden. The panel is positioned inside the menu, not in a portal, so a clipping parent cuts it off.",
    ],
    related: ["menubar", "sidebar", "tabs", "dropdown-menu", "sheet", "breadcrumb"],
  },
  menubar: {
    avoid: [
      { text: "For a few actions. One dropdown menu or a few buttons are easier to learn.", use: "dropdown-menu" },
      { text: "For site navigation with links.", use: "navigation-menu" },
      { text: "For a menu on one item or on right click.", use: "context-menu" },
    ],
    examples: [
      { id: "ViewOptions", title: "Checkboxes and radios", text: "A View menu with panel toggles and a density choice, and a line that reads the state." },
      { id: "Submenus", title: "Submenus", text: "An Export as submenu, and a line that shows the last item picked." },
      { id: "ProjectMenu", title: "Disabled and destructive items", text: "A label, a disabled item and a red Delete item, with a second menu beside it." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves focus onto the bar and off it. The bar is one tab stop."],
      ["Arrow Left / Arrow Right", "Moves between the menu names. With a menu open, the next or previous menu opens."],
      ["Enter / Space / Arrow Down", "On a menu name, opens the menu and focuses its first item."],
      ["Arrow Down / Arrow Up", "Moves between the items in an open menu."],
      ["Home / End", "Moves to the first or last item."],
      ["Enter / Space", "Picks the focused item."],
      ["Arrow Right", "On an item with a submenu, opens it."],
      ["Arrow Left", "Inside a submenu, closes it and returns to its item."],
      ["Escape", "Closes the open menu."],
    ],
    a11y: [
      "The bar has role menubar. Each menu name is a menuitem with aria-haspopup and aria-expanded.",
      "Items are menuitem, menuitemcheckbox or menuitemradio. The last two carry aria-checked.",
      "A shortcut shown in MenubarShortcut is only text. It does not bind a key and a screen reader does not know it is a shortcut.",
    ],
    motion: [
      "A menu fades in and grows from 95 percent over 180ms. It closes in 120ms at 98 percent.",
      "Menu names change fill over 120ms.",
      "Under reduced motion the menu does not scale. It only fades.",
    ],
    responsive: [
      "A menu is never taller than the space left on the screen. Past that it scrolls.",
      "The bar is a w-fit row that does not wrap. Three or four short names fit a phone, and more run off the edge.",
      "It is a desktop pattern. On a phone, a DropdownMenu or a Sheet is easier to use.",
    ],
    ai: [
      "Put one MenubarMenu for each name inside the Menubar. Each holds a MenubarTrigger and a MenubarContent.",
      "Run the action in onSelect on MenubarItem, not onClick.",
      "Control a MenubarCheckboxItem with checked and onCheckedChange. Put MenubarRadioItem inside a MenubarRadioGroup with value and onValueChange.",
      "Use variant=\"danger\" on an item that deletes, and confirm in an Alert dialog.",
      "Build submenus with MenubarSub, MenubarSubTrigger and MenubarSubContent. Use MenubarLabel for group titles and MenubarSeparator between groups.",
      "Add a menubar only for a tool with many commands. For anything smaller, use a DropdownMenu.",
    ],
    related: ["dropdown-menu", "context-menu", "navigation-menu", "command", "kbd"],
  },
  stepper: {
    avoid: [
      { text: "For views that people can open in any order.", use: "tabs" },
      { text: "For a record of what happened and when.", use: "timeline" },
      { text: "For a long process with many steps. A progress bar says enough.", use: "progress" },
      { text: "As buttons that move between steps. It shows progress and nothing in it is clickable." },
    ],
    examples: [
      { id: "OrderTracking", title: "Vertical order tracking", text: "orientation vertical with a time or a date under each finished step." },
      { id: "TitlesOnly", title: "Titles only", text: "Four short steps with no descriptions, for a tight header." },
      { id: "CheckoutFlow", title: "Inside a checkout form", text: "The stepper above one form step at a time, with Back and Continue." },
    ],
    keyboard: [],
    a11y: [
      "It is an ordered list. The current step has aria-current=\"step\".",
      "A finished step adds hidden text, (done), after its title. Pass doneLabel for another language. An upcoming step has no extra label.",
      "The numbers, the checks and the connecting lines are hidden from screen readers.",
      "Stepper has no name of its own. Pass aria-label, such as Checkout.",
    ],
    motion: [
      "When a step is done its line fills in the reading direction over 260ms, the circle turns ink over 180ms and the check pops in on the spring.",
      "Under reduced motion the line fills at once and the check does not scale.",
    ],
    responsive: [
      "Horizontal steps share the width equally and titles wrap. The last one is as wide as its text, up to the same share. Three steps fit a phone. Four or five get tight.",
      "Below sm, show a vertical Stepper and hide the horizontal one, with className=\"hidden sm:flex\" on the first and className=\"sm:hidden\" on the second.",
    ],
    ai: [
      "Set value to the current step, counted from 0. Set it to the number of steps to mark them all done.",
      "Keep the step in your own state. Stepper never changes value, so your Back and Continue buttons do.",
      "Use three to five steps in a fixed order. For more, use Progress.",
      "Pass aria-label to Stepper.",
      "Pass StepperItem as direct children. A Fragment around them counts as one step.",
      "Set title and description as props. StepperItem ignores children.",
    ],
    related: ["tabs", "progress", "timeline", "breadcrumb", "button"],
  },
};
