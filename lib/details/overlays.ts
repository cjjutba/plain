import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  dialog: {
    avoid: [
      { text: "To confirm something that cannot be undone. A click outside closes a dialog, so a rushed click can dismiss the warning.", use: "alert-dialog" },
      { text: "For a long form, or a panel people read against the page behind it.", use: "sheet" },
      { text: "To say that something worked, like Saved or Copied.", use: "toast" },
      { text: "For a small panel that points at a button, like a filter or a rename field.", use: "popover" },
    ],
    examples: [
      { id: "InviteForm", title: "Form in a dialog", text: "A form inside the card. Open state is controlled, so a submit closes the dialog and shows a toast." },
      { id: "ReleaseNotes", title: "Long content", text: "DialogBody scrolls while the title and the footer stay in view." },
      { id: "PublishConfirm", title: "Cancel in the footer", text: "showCloseButton on DialogFooter adds a Cancel button, so the corner button can go." },
    ],
    keyboard: [
      ["Escape", "Closes the dialog and returns focus to the trigger."],
      ["Tab", "Moves to the next control inside the dialog. From the last one it wraps to the first."],
      ["Shift Tab", "Moves to the previous control, wrapping the other way."],
      ["Enter / Space", "Presses the focused button, including the corner Close button."],
    ],
    a11y: [
      "It has role dialog. DialogTitle gives it a name and DialogDescription gives it a description. Without a title it has no name, so always render one.",
      "Focus moves into the dialog on open, stays inside while it is open and returns to the trigger on close. The page behind is hidden from screen readers.",
      "To hide the title or the description on screen, put sr-only on it or on DialogHeader. CommandDialog does this.",
      "The corner button reads as Close through a label for screen readers only. closeLabel changes the word.",
      "Escape closes one thing at a time. A Combobox list open in the dialog closes first, and a Search field with text in it is cleared first. A toast can be pressed while the dialog is open, and the dialog stays.",
    ],
    motion: [
      "The overlay fades in over 260ms and out over 180ms.",
      "The card fades in, rises 8px and grows from 95 percent over 260ms. Closing is a 120ms fade to 98 percent.",
      "Under reduced motion the card only fades. It does not rise or scale.",
    ],
    responsive: [
      "On a phone the card is the screen width minus 2rem. From the sm breakpoint it is capped at 440px.",
      "The footer stacks on a phone with the main action on top, and sits in a row at the bottom right from sm.",
      "The card is never taller than the screen minus 2rem. Past that it scrolls as a whole, or only DialogBody does when you use it.",
    ],
    ai: [
      "Always render DialogTitle and DialogDescription. If the design shows no text, hide them with sr-only. Never leave them out.",
      "Open with DialogTrigger asChild around a Button. To open from code, pass open and onOpenChange to Dialog.",
      "In DialogFooter put Cancel first, inside DialogClose asChild, and the main action last.",
      "For a form, put a form element inside DialogContent that wraps the header, the fields and the footer. Make the main button type=\"submit\". With a DialogBody inside, give the form className=\"flex min-h-0 flex-col gap-5\", or the body cannot scroll.",
      "Do not use Dialog to confirm a delete. Use AlertDialog.",
      "DialogContent is a flex column. Set a width with a class such as sm:max-w-[600px].",
      "It is centred with margins, not a transform. To place it near the top, use top-[10%] mt-0, not top-[10%] translate-y-0.",
    ],
    related: ["alert-dialog", "sheet", "drawer", "popover", "command", "toast"],
  },

  sheet: {
    avoid: [
      { text: "For a short yes or no question.", use: "dialog" },
      { text: "For a bottom panel on a phone that people drag down to close.", use: "drawer" },
      { text: "For a small panel that points at a button.", use: "popover" },
      { text: "For main navigation that stays on screen at desktop widths.", use: "sidebar" },
    ],
    examples: [
      { id: "Sides", title: "Sides", text: "side takes top, right, bottom or left. Each sheet here has its own trigger." },
      { id: "Filters", title: "Filters", text: "A form with checkboxes, a select and a switch. Applying closes the sheet from code and shows a toast." },
      { id: "MobileMenu", title: "Mobile menu", text: "A left sheet used as a menu. Each link sits in SheetClose, so choosing one closes it." },
    ],
    keyboard: [
      ["Escape", "Closes the sheet and returns focus to the trigger."],
      ["Tab", "Moves to the next control inside the sheet. From the last one it wraps to the first."],
      ["Shift Tab", "Moves to the previous control, wrapping the other way."],
      ["Enter / Space", "Presses the focused button, including the corner Close button."],
    ],
    a11y: [
      "It is a Radix Dialog, so it has role dialog. SheetTitle gives it a name and SheetDescription gives it a description. closeLabel changes the word on the corner button.",
      "Focus moves into the sheet on open, stays inside while it is open and returns to the trigger on close. The page behind is hidden from screen readers.",
      "If a sheet needs no visible description, keep SheetDescription and add sr-only, as the Mobile menu example does.",
    ],
    motion: [
      "The panel slides in from its edge over 260ms and back out over 180ms, both with ease-plain. The overlay fades over the same times.",
      "Under reduced motion the panel fades in place instead of sliding.",
    ],
    responsive: [
      "Left and right sheets are at most 380px wide and never wider than the screen minus 3rem, so a strip of the page stays visible to tap. A width class on SheetContent replaces that.",
      "Top and bottom sheets span the full width. Their height follows the content and stops 3rem short of the screen.",
      "The padding grows on the edges with a notch or a home bar.",
      "The footer stacks on a phone with the main action on top, and sits in a row from sm.",
    ],
    ai: [
      "The default side is right. Use left for navigation. Use top or bottom only for short content.",
      "Always render SheetTitle and SheetDescription. If the design shows no text, hide them with sr-only.",
      "Put long content in SheetBody between SheetHeader and SheetFooter. It scrolls while they stay. Without it the whole panel scrolls.",
      "Close from code with a controlled open prop, or wrap a button in SheetClose asChild.",
      "Change the width with a plain class on SheetContent, like w-[600px] max-w-full. It needs no important mark.",
    ],
    related: ["dialog", "drawer", "popover", "sidebar", "scroll-area"],
  },

  popover: {
    avoid: [
      { text: "For a list of actions.", use: "dropdown-menu" },
      { text: "For a hint of a few words.", use: "tooltip" },
      { text: "For a decision that must be made before anything else.", use: "dialog" },
      { text: "For picking one value in a form field.", use: "select" },
    ],
    examples: [
      { id: "Placement", title: "Placement", text: "side picks the edge. Radix moves the panel to the other side when there is no room." },
      { id: "ShareLink", title: "Controlled, with a form", text: "Open state lives in your code, so Copy link can close the popover and show a toast." },
      { id: "Anchored", title: "Anchored to another element", text: "PopoverAnchor lines the panel up with the whole field instead of the small trigger button." },
    ],
    keyboard: [
      ["Enter / Space", "On the trigger, opens or closes the popover."],
      ["Escape", "Closes the popover and returns focus to the trigger. An open Combobox list inside it closes first, and a Search field with text is cleared first."],
      ["Tab", "Moves through the controls in the panel. From the last one it wraps to the first."],
      ["Shift Tab", "Moves to the previous control, wrapping the other way."],
    ],
    a11y: [
      "The panel has role dialog and the trigger carries aria-haspopup, aria-expanded and aria-controls.",
      "There is no title part. Give PopoverContent an aria-label, or aria-labelledby, so the panel has a name. The examples do.",
      "Focus moves into the panel on open and returns to the trigger on Escape. The page behind is not locked. A click outside closes the panel and still reaches the page.",
    ],
    motion: [
      "It grows from 95 percent out of its trigger and fades in over 180ms. It closes at 98 percent in 120ms.",
      "Under reduced motion it only fades. It does not scale.",
    ],
    responsive: [
      "The panel is 288px wide (w-72) unless you pass another width in className.",
      "Radix flips the panel to the other side and shifts it so it stays inside the screen. A long one is as tall as the space left and scrolls.",
    ],
    ai: [
      "Open with PopoverTrigger asChild around a Button.",
      "Give PopoverContent an aria-label when it holds a form or controls without a visible heading.",
      "Set the width with className on PopoverContent, like w-56 or w-64. The default is w-72.",
      "Close from inside with PopoverClose asChild, or control open and call setOpen(false).",
      "Use PopoverAnchor when the panel should line up with something other than the trigger.",
      "Do not put a list of actions in a popover. Use DropdownMenu.",
    ],
    related: ["dropdown-menu", "tooltip", "hover-card", "dialog", "select", "command"],
  },

  "dropdown-menu": {
    avoid: [
      { text: "To pick a value in a form. The trigger should show the chosen value and the field should post it.", use: "select" },
      { text: "For content with fields or buttons that are not menu rows.", use: "popover" },
      { text: "For a search through many options.", use: "command" },
      { text: "For a row of menus across the top of an app, like File, Edit and View.", use: "menubar" },
    ],
    examples: [
      { id: "SortBy", title: "Radio items", text: "One choice from a group. The label says what the group sets and the trigger shows the current value." },
      { id: "Columns", title: "Checkbox items that stay open", text: "preventDefault in onSelect keeps the menu open, so people can toggle several rows." },
      { id: "Submenus", title: "Submenus", text: "DropdownMenuSub nests menus. This one goes two levels deep and shows a toast when an item is picked." },
    ],
    keyboard: [
      ["Enter / Space / Arrow Down", "On the trigger, opens the menu with the first item focused."],
      ["Arrow Down / Arrow Up", "Moves to the next or the previous item."],
      ["Home / End", "Moves to the first or the last item."],
      ["Arrow Right", "On a submenu item, opens the submenu."],
      ["Arrow Left", "Closes the submenu and returns to its item."],
      ["Enter / Space", "Runs the focused item. Checkbox and radio items toggle, then the menu closes."],
      ["Escape", "Closes the menu and returns focus to the trigger."],
      ["A to Z", "Jumps to the next item whose label starts with the letters typed."],
    ],
    a11y: [
      "The trigger has aria-haspopup=\"menu\" and aria-expanded. The panel has role menu. Rows are menuitem, menuitemcheckbox or menuitemradio, and the checked ones report aria-checked.",
      "An icon-only trigger has no text. Give it an aria-label.",
      "Focus moves into the menu on open and returns to the trigger on close.",
      "DropdownMenuShortcut is text only. It shows a key but binds nothing, and screen readers read it as part of the row.",
    ],
    motion: [
      "The panel grows from 95 percent out of its trigger over 180ms and closes in 120ms with a fade to 98 percent.",
      "Submenus use the same panel and the same timing.",
      "Under reduced motion the panel only fades. It does not scale.",
    ],
    responsive: [
      "The panel is at least 192px wide. Its height is capped at the space Radix finds on screen, and it scrolls past that. So do submenus.",
      "Radix flips and shifts the panel to keep it inside the screen.",
      "Rows are 32px tall at every width, and a long name wraps. For a long list of actions on a phone, a Drawer is easier to hit.",
    ],
    ai: [
      "Open with DropdownMenuTrigger asChild around a Button. An icon-only trigger needs size=\"icon\" and an aria-label.",
      "Use onSelect on items, not onClick. Call event.preventDefault() in it to keep the menu open.",
      "For a link, use DropdownMenuItem asChild around it. Its own onClick may stop the click and call your router: the menu still closes.",
      "Put destructive items last, after a DropdownMenuSeparator, with variant=\"destructive\".",
      "Do not render a confirm dialog inside DropdownMenuContent. Keep AlertDialog outside the menu with its own open state and set it from onSelect.",
      "DropdownMenuShortcut only displays text. Bind the key yourself.",
    ],
    related: ["context-menu", "menubar", "select", "popover", "alert-dialog", "button"],
  },

  tooltip: {
    avoid: [
      { text: "For text longer than a few words, or anything with a link or a button.", use: "popover" },
      { text: "For a rich preview with an avatar or details.", use: "hover-card" },
      { text: "To confirm that something happened.", use: "toast" },
      { text: "For information people need. Touch users never see a tooltip, so it can never be the only place for it." },
    ],
    examples: [
      { id: "Sides", title: "Sides", text: "side takes top, right, bottom or left. Radix moves the tooltip when there is no room." },
      { id: "DisabledReason", title: "Reason on a disabled button", text: "aria-disabled keeps the button focusable, so the tooltip can explain why it is off." },
      { id: "Toolbar", title: "Toolbar with a slower delay", text: "A local TooltipProvider sets the delay for one group, and each tooltip shows its shortcut." },
    ],
    keyboard: [
      ["Tab", "Focusing the trigger opens the tooltip. Moving focus away closes it."],
      ["Escape", "Closes the tooltip and leaves focus where it is."],
    ],
    a11y: [
      "While it is open the trigger has aria-describedby pointing at the tooltip, so a screen reader reads the text as a description after the control's name.",
      "A tooltip does not name the control. An icon button still needs an aria-label, with the same words as the tooltip.",
      "It opens on keyboard focus, and a click or a press closes it.",
      "A disabled button cannot take focus. Use aria-disabled instead when the tooltip explains why.",
    ],
    motion: [
      "The first tooltip fades in and grows from 96 percent over 120ms after a 250ms wait. It closes with a 120ms fade.",
      "Moving to another trigger within 300ms opens the next tooltip at once with no animation, so a row of icons reads quickly.",
      "Under reduced motion it only fades.",
    ],
    responsive: [
      "A tap does not open a tooltip. Radix ignores touch pointers and skips the focus that a press causes. Do not rely on one on a phone.",
      "The width is capped at 320px (max-w-xs) and the text wraps. Radix moves the tooltip to stay inside the screen.",
    ],
    ai: [
      "TooltipProvider is mounted once in the root layout. Do not add another unless you want a different delay for a group.",
      "Every icon-only button gets an aria-label and a Tooltip with the same words. Pass the key through shortcut.",
      "Use TooltipTrigger asChild around the control. Keep the text to a few words.",
      "To explain a disabled button, use aria-disabled, not the disabled attribute. It dims the button and leaves the pointer on. onClick still runs, so return early in it.",
      "shortcut only displays keys. Bind them yourself.",
    ],
    related: ["popover", "hover-card", "button", "kbd", "toggle-group", "dropdown-menu"],
  },

  command: {
    avoid: [
      { text: "To pick one value for a form field.", use: "combobox" },
      { text: "For a short list of actions on a button.", use: "dropdown-menu" },
      { text: "To filter a table or a list that is already on the page.", use: "search-field" },
      { text: "For suggestions while someone types free text.", use: "autocomplete" },
    ],
    examples: [
      { id: "IssueSwitcher", title: "Issue switcher", text: "A CommandDialog opened from a button. Each item's value holds the number and the title, so both are searchable." },
      { id: "ChangeStatus", title: "Nested pages", text: "One dialog with pages. Picking an item swaps the list, and Backspace on an empty input goes back." },
      { id: "LabelPicker", title: "Inside a popover", text: "Command without the dialog, for a short list people search and toggle." },
    ],
    keyboard: [
      ["Arrow Down / Arrow Up", "Moves to the next or the previous item."],
      ["Ctrl N / Ctrl J", "Moves to the next item, like Arrow Down."],
      ["Ctrl P / Ctrl K", "Moves to the previous item, like Arrow Up."],
      ["Home / End", "Moves to the first or the last item."],
      ["Alt Arrow Down / Alt Arrow Up", "Jumps to the first item of the next or the previous group."],
      ["Enter", "Runs the selected item's onSelect."],
      ["Escape", "In CommandDialog, closes the dialog."],
    ],
    a11y: [
      "The input is a combobox that controls a listbox, and the items are options. Focus stays in the input and the selected item is announced as you move.",
      "CommandDialog is a Dialog. Its title and description are hidden on screen but read by screen readers. Set both to say what the menu searches.",
      "Focus lands in the search field when the dialog opens.",
    ],
    motion: [
      "CommandDialog uses the Dialog card, so it fades in, rises 8px and grows from 95 percent over 260ms, and closes in 120ms.",
      "The list grows and shrinks to fit the results over 180ms as you type.",
      "Under reduced motion the card only fades and the list height changes at once.",
    ],
    responsive: [
      "On a phone the dialog is the screen width minus 2rem. From sm it is capped at 560px.",
      "It opens 18% from the top of the screen, not in the middle, so the input stays put as results appear and disappear.",
      "The list is capped at 340px tall and scrolls.",
    ],
    ai: [
      "Mount one CommandDialog for the app and open it from state. Bind the shortcut in an effect, as the usage snippet does.",
      "Set title and description on CommandDialog. They are read aloud and never shown.",
      "Give each CommandItem a value, or keywords, that holds the words people search for. Search matches the value and the keywords.",
      "When a server does the search, pass shouldFilter={false} to CommandDialog, or cmdk filters the results a second time.",
      "Close the dialog inside onSelect, and always render CommandEmpty.",
      "Inline, outside a dialog, pass value and onValueChange to Command so it does not scroll its first item into view on mount.",
    ],
    related: ["dialog", "combobox", "autocomplete", "search-field", "popover", "kbd"],
  },

  toast: {
    avoid: [
      { text: "For an error the person must fix before moving on. A toast leaves after a few seconds.", use: "alert" },
      { text: "For a message that has to stay on the page.", use: "alert" },
      { text: "For a question or a decision.", use: "alert-dialog" },
      { text: "For progress that takes a while and that people watch.", use: "progress" },
    ],
    examples: [
      { id: "PromiseToast", title: "Promise", text: "toast.promise shows a loading toast, then turns it into a success or an error when the work finishes." },
      { id: "UndoArchive", title: "Undo", text: "Do the action at once and offer Undo in the toast, instead of asking first." },
      { id: "Persistent", title: "Stays until dismissed", text: "duration Infinity keeps a toast up. A fixed id means a second press updates it instead of stacking." },
    ],
    keyboard: [
      ["Alt T", "Moves focus to the notifications region and expands the stack."],
      ["Tab", "Once the region has focus, moves between the toasts and their action and cancel buttons."],
      ["Enter / Space", "Presses the focused action or cancel button. Either one also dismisses the toast."],
      ["Escape", "Collapses the stack while focus is inside the region."],
    ],
    a11y: [
      "The region is labelled Notifications alt+T and set to aria-live polite. Screen readers read new toasts without moving focus.",
      "A toast lasts 4 seconds unless you set a duration. The timers pause while the stack is expanded, on hover or after Alt T.",
      "Action and cancel are real buttons. A toast leaves after 4 seconds, so never make it the only way to do something.",
      "While a modal dialog is open a toast can be pressed, but the keyboard stays in the dialog. Close the dialog first to reach the toast with Alt T.",
    ],
    motion: [
      "Toasts slide up and fade over 400ms. Older ones shrink behind the newest, and a swipe sends one off in 200ms.",
      "Under reduced motion Sonner removes its transitions, so toasts appear and leave at once. The loading spinner stops turning and pulses instead.",
    ],
    responsive: [
      "On a wide screen the stack sits at the bottom right, 24px from the edges, and each toast is 356px wide.",
      "Below 600px the stack spans the screen width minus 16px on each side.",
      "A toast can be swiped away with the pointer or a finger, to the right or down.",
    ],
    ai: [
      "Toaster is mounted once in the root layout. Never add a second one.",
      "It follows the dark class on the html element. Do not pass theme unless a page is always in one mode.",
      "Import toast from \"@/components/ui/toast\", not from sonner. Call it from event handlers, not during render.",
      "Use toast for things that already happened. Keep the title to a few words and put detail in description.",
      "For reversible actions, do the action and show a toast with an Undo action. Do not ask first.",
      "For long work use toast.promise. To change a toast that is on screen, call toast again with the same id.",
    ],
    related: ["alert", "alert-dialog", "progress", "spinner", "button"],
  },

  "alert-dialog": {
    avoid: [
      { text: "For anything that can be undone. Do it at once and show a toast with Undo.", use: "toast" },
      { text: "For a form, or a choice with more than two answers.", use: "dialog" },
      { text: "For a notice that needs no decision.", use: "alert" },
    ],
    examples: [
      { id: "FromMenu", title: "Opened from a menu", text: "Keep the AlertDialog outside the menu and open it from onSelect with controlled state." },
      { id: "UnsavedChanges", title: "Unsaved changes", text: "The default action is ink, not red. Reserve red for a delete." },
      { id: "TypeToConfirm", title: "Type to confirm", text: "The action stays disabled until the project name is typed. Use it for deletes that lose a lot." },
      { id: "Pending", title: "Pending state", text: "preventDefault on the action keeps the dialog open while the work runs, then state closes it." },
    ],
    keyboard: [
      ["Escape", "Closes the dialog without confirming, and returns focus to the trigger."],
      ["Tab", "Moves to the next control inside the dialog. From the last one it wraps to the first."],
      ["Shift Tab", "Moves to the previous control, wrapping the other way."],
      ["Enter / Space", "Presses the focused button. Focus starts on Cancel, so Enter on open cancels."],
    ],
    a11y: [
      "It has role alertdialog, so screen readers announce the title and the description as soon as it opens. Always render both.",
      "Focus starts on AlertDialogCancel, the safe choice, then stays inside the dialog and returns to the trigger on close.",
      "A click outside does nothing, so a rushed click cannot dismiss it. Escape still closes it.",
    ],
    motion: [
      "It moves like Dialog. The overlay fades in over 260ms and out over 180ms. The card fades in, rises 8px and grows from 95 percent over 260ms, and closes in 120ms.",
      "Under reduced motion the card only fades. It does not rise or scale.",
    ],
    responsive: [
      "On a phone the card is the screen width minus 2rem. From sm it is capped at 420px.",
      "The footer stacks on a phone with the action on top and Cancel below, and sits in a row from sm.",
      "The card is never taller than the screen minus 2rem. Past that it scrolls, or only AlertDialogBody does when you use it, so Cancel stays in reach.",
    ],
    ai: [
      "Always include AlertDialogCancel, first in the footer. Do not remove it.",
      "Label the action with the verb and the object, like Delete workspace. Never OK or Yes.",
      "Say what will be lost in the description, with the number.",
      "Use variant=\"destructive\" on AlertDialogAction for deletes only. For other choices keep the default.",
      "To open from a menu, control it with open and onOpenChange, render it outside the menu content and set open from onSelect.",
    ],
    related: ["dialog", "toast", "button", "dropdown-menu", "alert"],
  },

  "hover-card": {
    avoid: [
      { text: "For one short line, like the name of an icon button.", use: "tooltip" },
      { text: "For content with buttons, links or fields. Nothing inside a hover card can be reached by touch.", use: "popover" },
      { text: "For information people need. Screen readers and touch users never get the card." },
    ],
    examples: [
      { id: "IssuePreview", title: "Issue preview", text: "Two issue numbers in a sentence, each with a status, a title and an owner. The card opens above the link." },
      { id: "InvoiceList", title: "Preview in a list", text: "A shorter open delay and no close delay, so moving down a list swaps cards quickly." },
    ],
    keyboard: [
      ["Tab", "Focusing the trigger opens the card after the open delay. Moving focus away closes it."],
      ["Escape", "Closes the card."],
    ],
    a11y: [
      "The card has no role and no aria link to the trigger. A screen reader reads the link and never the card.",
      "The trigger is an anchor. Give it a real href so the link works without the card.",
      "Because focus opens it, keyboard users who can see the screen get the card too.",
    ],
    motion: [
      "It grows from 95 percent out of its trigger and fades in over 180ms. It closes at 98 percent in 120ms.",
      "Plain waits 300ms before it opens and 150ms before it closes. Radix alone would wait 700ms and 300ms.",
      "Under reduced motion it only fades. It does not scale.",
    ],
    responsive: [
      "The card never opens from touch. Radix ignores touch on the trigger.",
      "The card is 288px wide (w-72) unless you pass another width, and Radix keeps it inside the screen.",
    ],
    ai: [
      "Use HoverCardTrigger asChild around a real link with an href.",
      "Everything in the card must also be on the page the link goes to.",
      "Put no buttons, links or fields in the card. Use Popover for that.",
      "Pass openDelay and closeDelay on HoverCard for lists, where a long delay feels slow.",
    ],
    related: ["tooltip", "popover", "avatar", "badge", "card"],
  },

  drawer: {
    avoid: [
      { text: "As the only overlay on a wide screen. Use a Dialog there, or switch on width like the Responsive dialog example.", use: "dialog" },
      { text: "For a side panel on desktop.", use: "sheet" },
      { text: "For a question that must not be dismissed by a drag or a tap outside.", use: "alert-dialog" },
      { text: "For a menu that opens next to a button on desktop.", use: "dropdown-menu" },
    ],
    examples: [
      { id: "ResponsiveDialog", title: "Responsive dialog", text: "A Drawer under 640px and a Dialog above. Both share the same field and the same post action." },
      { id: "PickProject", title: "Long list", text: "A list taller than the screen scrolls inside DrawerBody. The header and the footer stay put." },
      { id: "ActionSheet", title: "Action sheet", text: "Large buttons that each close the drawer, with a Cancel at the bottom." },
    ],
    keyboard: [
      ["Escape", "Closes the drawer and returns focus to the trigger."],
      ["Tab", "Moves to the next control inside the drawer. From the last one it wraps to the first."],
      ["Shift Tab", "Moves to the previous control, wrapping the other way."],
      ["Enter / Space", "Presses the focused button."],
    ],
    a11y: [
      "Vaul builds on Radix Dialog, so the drawer has role dialog. DrawerTitle gives it a name and DrawerDescription gives it a description.",
      "Focus moves into the drawer on open, stays inside while it is open and returns to the trigger on close. On a phone a text field that comes first opens the keyboard: autoFocus={false} on Drawer leaves the focus where it was.",
      "The grab bar is decoration and hidden from screen readers. Dragging has no key, so Escape and a Cancel button are how keyboard users close it.",
    ],
    motion: [
      "The panel slides up over 500ms on cubic-bezier(0.32, 0.72, 0, 1) and the overlay fades with it. That curve comes from Vaul and suits a sheet you can drag.",
      "While you drag, the panel follows the pointer. A long drag or a quick flick down closes it, and a short drag springs back.",
      "Under reduced motion the panel appears in place with no slide.",
    ],
    responsive: [
      "The panel is full width on a phone. On wider screens it is capped at 520px and centred.",
      "Its height is capped at 88dvh. Content in DrawerBody scrolls inside while the header and the footer stay.",
      "DrawerFooter pads the bottom by the larger of 1.25rem and the safe area inset, so buttons clear the home indicator.",
    ],
    ai: [
      "Pair it with Dialog. Show Drawer below 640px and Dialog above, with one shared body.",
      "Always render DrawerTitle and DrawerDescription.",
      "Put long content in DrawerBody. Like the body of a Dialog or Sheet it takes focus itself while it scrolls and holds nothing else that does. Never put it straight in DrawerContent. Put actions in DrawerFooter with size=\"lg\" buttons.",
      "Close with DrawerClose asChild, or control open and set it from code.",
      "Add data-vaul-no-drag to a part that must not start a drag, like a slider.",
    ],
    related: ["dialog", "sheet", "alert-dialog", "popover", "dropdown-menu", "button"],
  },

  "context-menu": {
    avoid: [
      { text: "As the only way to reach an action. Many people never right click, and a keyboard cannot open it.", use: "dropdown-menu" },
      { text: "For actions that apply to the whole page or a toolbar.", use: "dropdown-menu" },
      { text: "For a phone, where a long press is easy to miss. Put the actions in a visible control.", use: "drawer" },
    ],
    examples: [
      { id: "FileList", title: "Row with a visible menu", text: "Each row opens a context menu on right click and has a button with the same actions in the same order." },
      { id: "BoardMenu", title: "Submenu, radio and checkbox", text: "A menu for an empty area with a submenu, a radio group, a checkbox and an inset item." },
    ],
    keyboard: [
      ["Arrow Down / Arrow Up", "Moves to the next or the previous item."],
      ["Home / End", "Moves to the first or the last item."],
      ["Arrow Right", "On a submenu item, opens the submenu."],
      ["Arrow Left", "Closes the submenu and returns to its item."],
      ["Enter / Space", "Runs the focused item. Checkbox and radio items toggle, then the menu closes."],
      ["Escape", "Closes the menu."],
      ["A to Z", "Jumps to the next item whose label starts with the letters typed."],
    ],
    a11y: [
      "The trigger is a span, so it cannot take focus and a keyboard cannot open the menu. Offer the same actions in a visible control, like the button in the File list example.",
      "The panel has role menu. Rows are menuitem, menuitemcheckbox or menuitemradio. Focus moves into the menu on open and returns on close.",
      "ContextMenuShortcut is text only. It shows a key but binds nothing.",
    ],
    motion: [
      "The panel uses the Dropdown menu timing. It grows from 95 percent over 180ms and closes in 120ms with a fade.",
      "Under reduced motion the panel only fades. It does not scale.",
    ],
    responsive: [
      "On touch and pen, a long press of 700ms opens the menu. A mouse opens it with a right click.",
      "The panel is at least 192px wide, its height is capped at the space on screen, the same for submenus, and Radix moves it to stay inside the screen.",
    ],
    ai: [
      "Never make it the only way to reach an action. Repeat the same items, in the same order, in a visible DropdownMenu or in buttons.",
      "Use ContextMenuTrigger asChild around an element you already have. Otherwise it renders a span, so give that span a size.",
      "Put destructive items last, after a ContextMenuSeparator, with variant=\"destructive\".",
      "Use inset on items without an icon so their text lines up with the ones that have one.",
      "Use onSelect on items, and bind keys yourself. ContextMenuShortcut only displays them.",
    ],
    related: ["dropdown-menu", "menubar", "select", "drawer", "popover", "alert-dialog"],
  },
};
