import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  button: {
    avoid: [
      { text: "To go to another page. A link reads as a link to screen readers and opens in a new tab. If it must look like a button, pass asChild and a Link." },
      { text: "To turn a setting on and off.", use: "switch" },
      { text: "To pick one of a few views that sit side by side.", use: "tabs" },
      { text: "For a row of buttons that act as one control, like bold, italic and underline.", use: "toggle-group" },
    ],
    examples: [
      { id: "Variants", title: "Variants", text: "One ink button for the main action, grey and outlined ones for the rest." },
      { id: "Sizes", title: "Sizes", text: "Default and icon follow the density. The others keep their size." },
      { id: "WithIcons", title: "With icons", text: "An icon before the label adds meaning. An arrow after it points somewhere, here through a Link." },
      { id: "Loading", title: "Loading", text: "Disable the button and swap the label while the work runs." },
    ],
    keyboard: [
      ["Enter / Space", "Presses the button."],
      ["Tab", "Moves focus to the next button."],
    ],
    a11y: [
      "It renders a real button element, so it is in the tab order and answers Enter and Space without extra code.",
      "An icon button has no text, so give it an aria-label. The icon itself is hidden from screen readers.",
      "disabled takes the button out of the tab order, a link drawn with asChild too. If people need to know why it is off, use aria-disabled with a Tooltip, or keep it enabled and explain on press.",
      "The focus ring shows only from the keyboard, through focus-visible.",
    ],
    motion: [
      "A press shrinks the button to 97 percent in 120ms and it springs back on release over 180ms.",
      "Colour changes on hover take 120ms. Nothing lifts or moves.",
      "With ripple, a ring of the text colour spreads from the press point and fades over 800ms.",
      "Under reduced motion the press does not scale and ripple is off.",
    ],
    responsive: [
      "Buttons keep their height on a phone. Use size lg for the main action on a screen that is mostly one form.",
      "Labels never wrap. In a narrow row, drop to icon buttons with aria-labels or move actions into a Dropdown menu.",
    ],
    ai: [
      "Use one default (ink) button per view. Every other button is secondary, outline or ghost.",
      "Use destructive for a delete action. Only the confirm button inside an Alert dialog may be solid red.",
      "Never set a colour on a Button with className. Pick a variant, and a size before a height of your own.",
      "An icon-only button needs size=\"icon\" and an aria-label.",
      "Inside a form, add type=\"button\" to every button that does not send it. The default is submit, as in plain HTML.",
      "Use asChild with a Link for navigation, not onClick with router.push.",
    ],
    related: ["button-group", "toggle", "toggle-group", "copy-button", "dropdown-menu", "alert-dialog"],
  },
  "copy-button": {
    avoid: [
      { text: "To copy a block of code or a command that people should read first. Code block has a copy button built in.", use: "code-block" },
      { text: "For any action other than copy, such as share, download or export.", use: "button" },
      { text: "On a page served over plain http. The clipboard needs a secure context, so every copy fails and the button shows its red cross." },
    ],
    examples: [
      { id: "SecretField", title: "Beside a secret", text: "An icon button sits inside a field, next to a value people should not retype." },
      { id: "CustomLabels", title: "Custom labels", text: "A string child makes a text button, and copiedLabel sets the word it rolls into." },
      { id: "InAList", title: "In a list", text: "Each row has its own button, labelled with the row it copies." },
    ],
    keyboard: [
      ["Enter / Space", "Copies the value."],
      ["Tab / Shift Tab", "Moves focus to and from the button."],
    ],
    a11y: [
      "It is a real button. An icon button has no text, so label sets its name, and the name reads Copied for 1.8 seconds after a click, or Not copied when the browser refused. copiedLabel and failedLabel change those words.",
      "A text button takes its name from its text. The rolling letters are hidden from screen readers, and a hidden span holds the current word.",
      "In a list, give each button its own label, such as Copy INV-2041. A bare Copy does not say what it copies.",
      "It does not use a live region, so nothing is announced on its own after the copy.",
    ],
    motion: [
      "The copy icon shrinks and blurs away in 120ms. The check, or the cross after a failed copy, grows in over 180ms with a spring, and its stroke draws over 260ms.",
      "A text label rolls letter by letter into the copied word. Shared letters stay put, and the button width follows the word over 260ms. Scripts whose letters join, like Arabic, roll as one word.",
      "Under reduced motion nothing scales or travels. Icons and letters fade, the width changes at once, and the check appears without drawing its stroke.",
    ],
    responsive: [
      "The default icon-sm is 28px square. On a phone, pass size icon-md (36px) or use a text label so it is easier to tap.",
      "Give the value min-w-0 and truncate, so a long value does not push the button off the row.",
    ],
    ai: [
      "Always pass value. It is the string that lands on the clipboard, whatever the screen shows. For a long text that is not on the page, pass a function that gets it.",
      "For an icon button, set label to say what is copied, such as Copy API key. Do not leave the default Copy in a list.",
      "Pass a plain string child for a text button. An element child is shown as it is and does not roll into Copied.",
      "When you pass variant secondary or outline, add className=\"text-ink\". The base is a grey ghost button, an icon button without children and size sm with them.",
      "Use onClick only for side effects such as analytics. The button already writes to the clipboard, and it never submits a form. Use onCopyError to show the value some other way when the copy fails.",
    ],
    related: ["button", "code-block", "input-group", "tooltip", "toast"],
  },
  "toggle-group": {
    avoid: [
      { text: "To switch between views that each have their own content. Tabs link each segment to a panel.", use: "tabs" },
      { text: "For one setting that is on or off in a form.", use: "switch" },
      { text: "For actions that run once, like undo or merge. A toggle group keeps its state.", use: "button-group" },
      { text: "For a single on and off tool. A group of one is a Toggle.", use: "toggle" },
    ],
    examples: [
      { id: "ViewSwitcher", title: "View switcher", text: "A single choice kept in state. Ignoring the empty value keeps one view on at all times." },
      { id: "StatusFilters", title: "Filters", text: "type multiple holds an array, so each segment turns on and off alone." },
      { id: "DisabledSegment", title: "Disabled segment", text: "A segment that cannot be picked yet stays in the track and dims." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves focus into the group and out of it. The group is one tab stop."],
      ["Arrow Left / Arrow Right", "Moves focus to the previous or next segment, and wraps at the ends. It does not change the value."],
      ["Arrow Up / Arrow Down", "Does the same as left and right."],
      ["Home / End", "Moves focus to the first or last segment."],
      ["Enter / Space", "Turns the focused segment on or off."],
    ],
    a11y: [
      "type single makes the group a radiogroup and each segment a radio with aria-checked.",
      "type multiple makes the group a toolbar and each segment a toggle button with aria-pressed.",
      "Name the group with aria-label, such as Align text. A segment with only an icon needs its own aria-label.",
    ],
    motion: [
      "With type single, one raised segment slides to the picked item over 180ms with ease-plain, the same way the segmented Tabs indicator does. It is placed without sliding on first paint.",
      "With type multiple there is no single place to slide to, so each segment fades its own fill and shadow over 180ms.",
      "Under reduced motion the segment jumps instead of sliding.",
    ],
    responsive: [
      "The track is inline-flex and segments never wrap. Three icon segments fit any phone. Text segments add up, so use short words or icons on narrow screens.",
      "A segment is 6px shorter than a control, 26px tall in comfortable density. Leave room around the group on a phone.",
      "orientation vertical stacks the segments at one width.",
    ],
    ai: [
      "Always set type to \"single\" or \"multiple\". Without it Radix throws.",
      "With type single, pressing the pressed segment sends an empty string to onValueChange. Ignore it with next && setValue(next) when one segment must stay on.",
      "type single takes a string for value. type multiple takes an array of strings.",
      "Name the group with aria-label and give every icon-only item an aria-label.",
      "Wrap an icon-only item in TooltipTrigger asChild. Its look reads the aria state, so it stays. In your own classes use aria-checked: or aria-pressed: too, since the tooltip overwrites data-state.",
    ],
    related: ["toggle", "tabs", "button-group", "switch", "radio-group"],
  },
  kbd: {
    avoid: [
      { text: "Inside a tooltip. Pass the shortcut prop to TooltipContent, which styles the key for the dark chip.", use: "tooltip" },
      { text: "Beside a menu item. DropdownMenuShortcut sets the key in the item's own style.", use: "dropdown-menu" },
      { text: "To show a command or a snippet. Kbd draws one key.", use: "code-block" },
      { text: "To make a shortcut work. Kbd only draws the key and does not listen for it." },
    ],
    examples: [
      { id: "ShortcutList", title: "Shortcut list", text: "Rows with a label on the left and keys on the right, with a then between keys pressed one after the other." },
      { id: "InsideButtons", title: "Inside buttons", text: "A shortcut hint at the end of a button, with the colours adjusted for the ink button." },
      { id: "FieldHint", title: "Hint under a field", text: "Keys inside a sentence that explains how to send." },
    ],
    keyboard: [],
    a11y: [
      "It renders a kbd element with no role or label. Symbols such as ⌘ and ⇧ may be read oddly or skipped.",
      "Put the real shortcut on the control it triggers with aria-keyshortcuts, such as Meta+K. Do not rely on the Kbd to say it.",
      "It is not focusable and is not in the tab order.",
    ],
    motion: ["It does not move."],
    responsive: [
      "A key is 20px tall and at least 20px wide, in 11px mono. It stays on one line inside text.",
      "A phone often has no keyboard. Hide hints below sm with className=\"hidden sm:inline-flex\".",
    ],
    ai: [
      "Put each key in its own Kbd and wrap keys pressed together in KbdGroup. Do not write ⌘K in one Kbd.",
      "In a tooltip, pass the shortcut prop. In a menu, use the item's Shortcut part. Do not nest Kbd there.",
      "Set aria-keyshortcuts on the control that the shortcut triggers.",
      "On an ink button, add className=\"bg-page/20 text-page\" to each Kbd so it stays readable.",
      "Bind the shortcut yourself. Kbd does not listen for keys.",
    ],
    related: ["tooltip", "dropdown-menu", "command", "menubar", "button"],
  },
  "button-group": {
    avoid: [
      { text: "To pick one of a set. A button has no selected state.", use: "toggle-group" },
      { text: "For page links with numbers.", use: "pagination" },
      { text: "For buttons that are not one control, like Cancel and Save. Joining them says they belong together." },
    ],
    examples: [
      { id: "MailActions", title: "Text and icons", text: "Small outline buttons with icons, and one disabled when it does not apply." },
      { id: "MapControls", title: "Vertical", text: "orientation vertical stacks icon buttons and keeps the end corners round." },
      { id: "StarWithCount", title: "With a count", text: "ButtonGroupText at the end holds a number that follows the button's state." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves between the buttons, one stop each. Arrow keys do not move focus."],
      ["Enter / Space", "Presses the focused button."],
    ],
    a11y: [
      "The group has role group. Name it with aria-label when the buttons only make sense together, such as Message actions.",
      "Every icon-only button needs its own aria-label. The group does not name them.",
      "ButtonGroupText is a plain span. A bare number such as 1,248 has no context for a screen reader, so add sr-only text after it.",
      "A focused button rises above its neighbours (z-10), so the focus ring is not cut off by the shared border.",
    ],
    motion: [
      "The group adds no motion. Each button keeps its own press, shrinking to 97 percent in 120ms and springing back, so one button dips alone.",
      "Under reduced motion the press does not scale.",
    ],
    responsive: [
      "The group is inline-flex and never wraps. A row of text buttons can run past a phone edge, so use icon buttons, size sm or fewer buttons.",
    ],
    ai: [
      "Give every button in a group the same variant. Outline is the usual choice, because neighbours share one border.",
      "Keep the buttons as direct children. The corner and border rules use a direct child selector, so a wrapper div breaks the join. DropdownMenu and Tooltip add no element, so they are fine.",
      "For a split button, make the menu trigger size=\"icon\" with an aria-label such as More ways to merge.",
      "Use orientation=\"vertical\" for a stack. Do not add flex-col yourself.",
      "Use ButtonGroup for related actions and ToggleGroup for choosing.",
    ],
    related: ["button", "toggle-group", "dropdown-menu", "pagination", "tooltip"],
  },
  toggle: {
    avoid: [
      { text: "For a setting in a form or a settings list. A switch reads as a setting.", use: "switch" },
      { text: "For a choice among options that exclude each other.", use: "toggle-group" },
      { text: "For an action that runs once. A toggle stays pressed.", use: "button" },
      { text: "To agree to terms or to select a row.", use: "checkbox" },
    ],
    examples: [
      { id: "TextFormatting", title: "Controlled formatting", text: "Three toggles in state, with a line of text that follows them." },
      { id: "WatchIssue", title: "Outline with a label", text: "A pill toggle with an icon and a fixed label. The icon changes and the label stays." },
      { id: "Sizes", title: "Sizes", text: "sm, default and lg, with the outline variant." },
    ],
    keyboard: [
      ["Enter / Space", "Turns the toggle on or off."],
      ["Tab / Shift Tab", "Moves focus to and from it."],
    ],
    a11y: [
      "It is a button with aria-pressed. Screen readers say pressed or not pressed.",
      "An icon toggle has no text, so give it an aria-label that names the thing, such as Bold.",
      "Keep the label the same in both states. aria-pressed already carries the state.",
    ],
    motion: [
      "It presses like Button: down to 97 percent in 120ms, back on the spring over 180ms. Fill and text colour change over 180ms.",
      "Under reduced motion the press does not scale.",
    ],
    responsive: [
      "Default is one control tall (32px, or 28px in compact). sm is 28px and lg is 40px. Use default or lg in a toolbar that people tap.",
      "Toggles do not wrap. Put a row of them in a flex-wrap container.",
    ],
    ai: [
      "Give an icon-only toggle an aria-label that does not change with the state.",
      "Control it with pressed and onPressedChange, or start it with defaultPressed. Do not use both.",
      "Use variant outline when a toggle sits alone on a page. Use the default inside a toolbar.",
      "Wrap an icon-only Toggle in TooltipTrigger asChild. The pressed look reads aria-pressed, so it stays. In your own classes use aria-pressed: too, since the tooltip overwrites data-state.",
      "For several toggles that exclude each other, use ToggleGroup, not a row of Toggles.",
    ],
    related: ["toggle-group", "switch", "button", "checkbox", "button-group"],
  },
};
