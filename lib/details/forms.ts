import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  input: {
    avoid: [
      { text: "For text that runs over a line or two.", use: "textarea" },
      { text: "For a choice from a fixed list. Typing a value that must match one of a few options invites typos.", use: "select" },
      { text: "For a count or an amount people nudge up and down. It has no step buttons, limits or number formatting.", use: "number-field" },
      { text: "For a search box with an icon and a clear button.", use: "search-field" },
    ],
    examples: [
      { id: "Types", title: "Types", text: "Email, password and file inputs, each with the autocomplete or accept value that fits." },
      { id: "DisabledAndReadOnly", title: "Disabled and read only", text: "A read only field can be focused and copied. A disabled one cannot, and it is not submitted." },
      { id: "Controlled", title: "Controlled", text: "Keep the value in state to show something derived from it as people type." },
      { id: "BesideButton", title: "Beside a button", text: "An input and a button share a row and the same height, inside a form that submits on Enter." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves focus into the field and out of it."],
      ["Enter", "Submits the form the field sits in, if the form has a submit button."],
    ],
    a11y: [
      "It renders a native input element, so autofill, spellcheck and the mobile keyboards work without extra code.",
      "Name it with a Label. Match htmlFor to the input id. A placeholder is not a name and disappears once people type.",
      "aria-invalid turns the border and ring red, but a screen reader needs the reason too. Point aria-describedby at the error text.",
      "A disabled input leaves the tab order. A read only input stays in it, is read out and is submitted with the form.",
    ],
    motion: [
      "The border colour and the focus ring change over 120ms with ease-plain. Nothing moves or scales.",
      "There is no motion to remove, so reduced motion changes nothing.",
    ],
    responsive: [
      "Text is 16px below 768px and follows the interface size from there up (14px, or 13px in compact). 16px stops iOS Safari from zooming the page on focus.",
      "It is full width with min-w-0, so it fills its container and shrinks inside a flex row. Set the width on the parent.",
      "Height follows the density: 32px comfortable, 28px compact.",
    ],
    ai: [
      "Give every Input a Label with a matching htmlFor and id. Inside a form with a hint or an error, wrap both in Field.",
      "Show an error with aria-invalid and aria-describedby that points at the message. Do not paint a red border with className.",
      "Set type, autoComplete and inputMode to match the data, for example email, tel, url or new-password.",
      "Do not set height, border, background or text size with className. Control the width with the parent.",
      "To put a button beside it, use a flex row with gap-2. Both are h-control tall and line up.",
    ],
    related: ["textarea", "label", "field", "input-group", "search-field", "number-field"],
  },

  textarea: {
    avoid: [
      { text: "For a single line, like a name or an email address.", use: "input" },
      { text: "For several short values typed one after another, like tags or email addresses.", use: "tag-input" },
      { text: "For rich text with bold, links or images. A Textarea holds plain text only." },
    ],
    examples: [
      { id: "WithCounter", title: "With a counter", text: "Cap the length with maxLength and show the count, linked to the field with aria-describedby." },
      { id: "MaxHeight", title: "Maximum height", text: "It grows with the text until max-h, then it scrolls." },
      { id: "WithError", title: "With an error", text: "Check the length on blur and show the message with FieldError." },
    ],
    keyboard: [
      ["Enter", "Adds a new line."],
      ["Tab / Shift Tab", "Moves focus to the next or previous control. It does not insert a tab character."],
    ],
    a11y: [
      "It renders a native textarea element. Name it with a Label and a matching htmlFor and id.",
      "A character counter is only read if you link it with aria-describedby.",
      "aria-invalid turns the border and ring red. Add the reason as text and point aria-describedby at it.",
    ],
    motion: [
      "The border colour and the focus ring change over 120ms with ease-plain.",
      "The height follows the text with CSS field-sizing and has no transition, so there is nothing to turn off under reduced motion.",
    ],
    responsive: [
      "Text is 16px below 768px, like Input, so iOS Safari does not zoom on focus.",
      "It is full width and grows taller as people type. A browser without field-sizing shows a resize handle instead.",
    ],
    ai: [
      "Give every Textarea a Label with a matching htmlFor and id.",
      "Set the empty height with a min-h class and the limit with a max-h class. Do not add rows or a resize handle.",
      "When there is a length limit, set maxLength and show a counter linked with aria-describedby.",
      "Put a hint or an error under it with Field, FieldDescription and FieldError.",
    ],
    related: ["input", "label", "field", "tag-input", "input-group", "form"],
  },

  label: {
    avoid: [
      { text: "To name a group of controls, such as a set of radio buttons. Use FieldSet and FieldLegend.", use: "field" },
      { text: "As a heading or caption that does not point at a control. It renders a label element, which belongs to a form control." },
      { text: "In place of a visible name. A placeholder is not a label, so keep the Label above or beside the control." },
    ],
    examples: [
      { id: "Optional", title: "Optional marker", text: "Mark the optional fields in the label and leave the required ones plain." },
      { id: "WholeRow", title: "Whole row as the target", text: "Wrap the control and its text in one Label so the whole row is clickable." },
      { id: "Dimmed", title: "Dimmed when disabled", text: "A label fades after a disabled control or inside a disabled Field." },
    ],
    keyboard: [],
    a11y: [
      "It renders a label element. Match htmlFor to the control id, or put the control inside the label. A screen reader then reads the label when the control gets focus.",
      "Clicking the label focuses a text field or toggles a checkbox or a switch.",
      "A double click on the label does not select its text.",
      "A label is not needed when the control has an aria-label, but a visible label is better for everyone.",
    ],
    motion: [
      "It does not move. Its opacity drops to 50 percent at once when its control is disabled.",
    ],
    responsive: [
      "The label is 13px with a tight line height (leading-none), so a long label that wraps has no space between its lines. Keep labels to a few words and put longer help in FieldDescription.",
      "A label that wraps its control makes the whole row the tap target, which helps on touch.",
    ],
    ai: [
      "Give every input, textarea, select trigger, checkbox, radio and switch a Label, or an aria-label when there is no room.",
      "Match htmlFor to the control id. Use useId when a form can render more than once.",
      "Inside a Field, use FieldLabel instead of Label. It turns red when the field is invalid.",
      "Write the label in sentence case with no colon, in a few words. Mark optional fields, not required ones.",
    ],
    related: ["field", "input", "checkbox", "switch", "radio-group", "select"],
  },

  select: {
    avoid: [
      { text: "For two to four options that people should compare. Show them all at once.", use: "radio-group" },
      { text: "For a long list people search by typing, such as countries or teammates.", use: "combobox" },
      { text: "For a setting that is only on or off.", use: "switch" },
      { text: "For a list of actions. A select holds a value, a menu runs commands.", use: "dropdown-menu" },
    ],
    examples: [
      { id: "Groups", title: "Groups", text: "Split a long list under headings with SelectGroup, SelectLabel and SelectSeparator." },
      { id: "Controlled", title: "Controlled with a placeholder", text: "Start empty with a placeholder and clear the choice by setting the value to an empty string." },
      { id: "SizesAndDisabled", title: "Sizes and disabled", text: "A small trigger, a disabled option with a reason, and a disabled select." },
      { id: "Invalid", title: "Invalid", text: "Mark the trigger with aria-invalid and explain the problem with FieldError." },
    ],
    keyboard: [
      ["Enter / Space / Arrow Down / Arrow Up", "Opens the list from the trigger."],
      ["Arrow Up / Arrow Down", "Moves between the options."],
      ["Home / End", "Jumps to the first or last option."],
      ["Enter / Space", "Picks the focused option and closes the list."],
      ["Any letter", "Jumps to the next option that starts with it. This also works on the closed trigger."],
      ["Escape", "Closes the list and keeps the current value."],
      ["Tab", "Moves focus to the next control. While the list is open it does nothing."],
    ],
    a11y: [
      "The trigger is a button with role combobox and aria-expanded. The list has role listbox and each item has role option.",
      "Name the trigger with a Label (htmlFor on the label, id on SelectTrigger) or with an aria-label. The value is read out after the name.",
      "Set aria-invalid on SelectTrigger and point aria-describedby at the error text.",
      "A SelectGroup has role group and takes its name from its SelectLabel. The chevron and the check mark are hidden from screen readers.",
    ],
    motion: [
      "The list grows from 95 percent out of the trigger and fades in over 180ms. It closes at 98 percent over 120ms.",
      "Under reduced motion the list does not scale. It only fades.",
    ],
    responsive: [
      "The trigger is as wide as its content (w-fit). In a form, add className=\"w-full\" so it lines up with the inputs.",
      "The list is at least as wide as the trigger and never wider than the screen, where a long option wraps. It is no taller than the space left on the screen, then it scrolls with arrows at the edges.",
      "Trigger text is 16px below 768px, like Input. The small size is 13px at every width.",
    ],
    ai: [
      "Name every SelectTrigger with a Label and a matching id, or with an aria-label.",
      "Use w-full on SelectTrigger inside a form so it lines up with the inputs.",
      "A SelectItem value cannot be an empty string. Show \"nothing chosen\" with the placeholder on SelectValue, and reset with value=\"\" on Select.",
      "Use Select for five or more options. For fewer, use RadioGroup, ToggleGroup or segmented Tabs.",
      "Inside a form, pass name to Select so the value is submitted.",
    ],
    related: ["label", "field", "combobox", "radio-group", "dropdown-menu", "toggle-group"],
  },

  checkbox: {
    avoid: [
      { text: "For a setting that applies the moment it is flipped.", use: "switch" },
      { text: "To pick exactly one option. Checkboxes allow any number to be on.", use: "radio-group" },
      { text: "For a tool state in a toolbar, like bold or pinned.", use: "toggle" },
    ],
    examples: [
      { id: "SelectAll", title: "Select all", text: "A parent checkbox shows the indeterminate state while only some rows are picked." },
      { id: "WithDescription", title: "With a description", text: "Use a horizontal Field so the label and hint sit beside the box." },
      { id: "MustAccept", title: "Must accept", text: "Show an error under the label when the box is still off after a try." },
    ],
    keyboard: [
      ["Space", "Toggles the checkbox. From indeterminate it checks it."],
      ["Tab / Shift Tab", "Moves focus to the next or previous control."],
      ["Enter", "Does nothing. The checkbox pattern leaves Enter off."],
    ],
    a11y: [
      "It renders a button with role checkbox. aria-checked is true, false or mixed for the indeterminate state.",
      "Name it with a Label and a matching htmlFor and id. Without one a screen reader announces an unnamed checkbox.",
      "The box is 16px, and the clickable area reaches 8px past each edge.",
      "For an error, set aria-invalid and point aria-describedby at the message. FieldError announces itself when it appears.",
    ],
    motion: [
      "The box fills over 180ms and the tick draws itself the way a hand does, down the short arm and up the long one, over 260ms. The indeterminate dash draws from left to right.",
      "Pressing shrinks the box to 88 percent and it springs back.",
      "Under reduced motion the tick and dash appear without drawing and the box does not shrink.",
    ],
    responsive: [
      "The box is 16px but its tap area is about 32px square, because it reaches 8px past each edge.",
      "For a long label, use a horizontal Field with FieldContent so the text wraps beside the box and not under it.",
    ],
    ai: [
      "Give every Checkbox a Label. Set id on the checkbox and htmlFor on the label.",
      "In controlled use, pass checked and onCheckedChange. The value is true, false or \"indeterminate\", so compare with === true.",
      "Use checked=\"indeterminate\" only for a parent whose children are partly picked. Do not use it as a third answer.",
      "For a setting that applies at once, use Switch. Use Checkbox when the choice is saved with a form.",
      "Inside a form, give it a name so it is submitted.",
    ],
    related: ["switch", "radio-group", "label", "field", "toggle", "form"],
  },

  switch: {
    avoid: [
      { text: "In a form that is saved with a button. A checkbox reads as a choice made at submit.", use: "checkbox" },
      { text: "To choose between two named options, like Monthly and Yearly. A switch has no names for its sides.", use: "tabs" },
      { text: "For a tool state in a toolbar, like bold or pinned.", use: "toggle" },
      { text: "For an action that runs once, like Export or Archive.", use: "button" },
    ],
    examples: [
      { id: "Small", title: "Small", text: "The sm size keeps a dense list of settings compact." },
      { id: "SavesOnChange", title: "Saves on change", text: "Disable the switch while the new value saves, and say so beside it." },
      { id: "Disabled", title: "Disabled", text: "Explain why a switch is off limits in its description." },
    ],
    keyboard: [
      ["Space", "Turns the switch on or off."],
      ["Enter", "Turns the switch on or off."],
      ["Tab / Shift Tab", "Moves focus to the next or previous control."],
    ],
    a11y: [
      "It renders a button with role switch. aria-checked is true or false, and a screen reader says \"on\" or \"off\".",
      "Name it with a Label and a matching htmlFor and id, or with an aria-label.",
      "The state is not only a colour. The thumb sits at the start when off and at the end when on, also in a right to left layout.",
      "A disabled switch leaves the tab order. Say why in text near it.",
    ],
    motion: [
      "The thumb slides in 180ms with ease-spring, which overshoots by about 4 percent. The track colour changes in 180ms with ease-plain.",
      "While pressed the thumb stretches 4px (3px for sm) and springs across on release.",
      "Under reduced motion the thumb changes sides at once and does not stretch.",
    ],
    responsive: [
      "The default switch is 32px by 19px and sm is 26px by 15px. The tap area reaches 8px out to each side and 6px above and below.",
      "The switch does not shrink (shrink-0). In a row with justify-between, a long label wraps and the switch stays in place.",
    ],
    ai: [
      "Give every Switch an id with a Label htmlFor, or an aria-label.",
      "Use it for settings that apply at once. Save in onCheckedChange and disable the switch while it saves.",
      "In a settings row, put the label on the left and the switch on the right with justify-between. In a Field, use orientation=\"horizontal\".",
      "Use size=\"sm\" only in dense lists and tables.",
      "Use defaultChecked for uncontrolled use, or checked with onCheckedChange. Do not pass both.",
    ],
    related: ["checkbox", "toggle", "field", "label", "radio-group", "tabs"],
  },

  field: {
    avoid: [
      { text: "For a form that checks itself with the browser's rules. Field only lays things out.", use: "form" },
      { text: "For a lone control that needs no visible label, like a search box in a toolbar.", use: "search-field" },
      { text: "As a panel around a form. Field is spacing and no more.", use: "card" },
    ],
    examples: [
      { id: "ErrorOnBlur", title: "Error on blur", text: "Show the hint at first and the error once the field loses focus with a bad value." },
      { id: "Fieldset", title: "Fieldset with a legend", text: "Group related radios under one legend with FieldSet and FieldLegend." },
      { id: "BillingDetails", title: "A whole form", text: "Fields in a FieldGroup, with two side by side, a select and a horizontal checkbox." },
    ],
    keyboard: [],
    a11y: [
      "Field renders a div with role group. FieldSet renders a fieldset and FieldLegend its legend, which names a set of related controls such as radios.",
      "FieldLabel is a label. It does not link itself, so set htmlFor on the label and id on the control.",
      "invalid only turns the label red. Set aria-invalid on the control as well and point aria-describedby at the hint and the error.",
      "A disabled FieldSet dims its legend and its labels, and the controls in it dim themselves.",
      "FieldError has role alert, so a screen reader reads it when it appears. It renders nothing while it has no children.",
    ],
    motion: [
      "An error drops in from 4px above and fades over 180ms. The label changes colour with no transition.",
      "Under reduced motion the error only fades.",
    ],
    responsive: [
      "A vertical Field is a column that fills its container. Set the width on the Field, for example max-w-sm.",
      "In a horizontal Field, FieldContent takes the free space and wraps long text. The control keeps its size.",
      "Field does not make columns. Put fields in your own grid, such as grid sm:grid-cols-2, so they stack on a phone.",
    ],
    ai: [
      "Wrap every labelled control in a Field, and put the fields of a form in a FieldGroup.",
      "Inside a Field, use FieldLabel with htmlFor, and give the control a matching id.",
      "Set invalid on the Field and aria-invalid on the control together. Add aria-describedby with the ids of the description and the error.",
      "Leave FieldError in the markup and pass the message, or an empty string. It renders nothing when empty.",
      "For a switch or a checkbox, use orientation=\"horizontal\" and FieldContent. For radios, use FieldSet and FieldLegend.",
    ],
    related: ["label", "input", "textarea", "form", "switch", "radio-group"],
  },

  "radio-group": {
    avoid: [
      { text: "For a yes or no.", use: "switch" },
      { text: "For several answers at once. A radio group allows one.", use: "checkbox" },
      { text: "For more than five options.", use: "select" },
      { text: "For a compact choice in a toolbar, like left, centre or right alignment.", use: "toggle-group" },
    ],
    examples: [
      { id: "BillingCycle", title: "Horizontal and controlled", text: "Two short options in a row, with text below that follows the choice." },
      { id: "ShippingCards", title: "Option cards", text: "Wrap each radio in a Label so the whole card is the target. One option is disabled." },
      { id: "MustChoose", title: "Must choose", text: "No default, so show an error and mark every radio invalid until one is picked." },
    ],
    keyboard: [
      ["Tab / Shift Tab", "Moves focus into the group onto the chosen radio, or the first one if none is chosen. Pressed again it leaves the group."],
      ["Arrow Down / Arrow Right", "Moves to the next radio and picks it. After the last it wraps to the first."],
      ["Arrow Up / Arrow Left", "Moves to the previous radio and picks it."],
      ["Space", "Picks the focused radio."],
    ],
    a11y: [
      "RadioGroup has role radiogroup and each item has role radio with aria-checked. Name the group with aria-label or aria-labelledby, and give each item a Label.",
      "Only the chosen radio is in the tab order. The others are reached with the arrow keys, like native radios.",
      "The arrow keys skip a disabled item.",
      "To explain an error, set aria-invalid on each RadioGroupItem and point aria-describedby on the group at the message.",
    ],
    motion: [
      "The dot grows out of the centre on the spring over 180ms, and the old one shrinks away in 120ms. The fill and border change over 180ms.",
      "Pressing shrinks the circle to 88 percent and it springs back.",
      "Under reduced motion the dot appears at once and the circle does not shrink.",
    ],
    responsive: [
      "The group is a column with 10px between the options. With orientation=\"horizontal\" it becomes a row that wraps, so on a narrow screen the options drop onto a new line.",
      "A radio is 16px and its tap area reaches 8px past each edge. For a bigger target, wrap the radio and its text in one Label, as in the card example.",
    ],
    ai: [
      "Name the group with aria-label or aria-labelledby, and give every item an id with a Label htmlFor.",
      "Use defaultValue, or value with onValueChange. Item values are strings.",
      "Use it for two to five options that people should compare. Use Select for more, and Switch or Checkbox for a yes or no.",
      "People cannot unpick a radio by clicking it. Set a sensible default, or add a None option.",
      "Use orientation=\"horizontal\" for a row of short options. Do not rebuild the layout with flex classes.",
    ],
    related: ["checkbox", "switch", "select", "toggle-group", "label", "field"],
  },

  slider: {
    avoid: [
      { text: "When people need an exact value. Put a number field beside the slider, or use one alone.", use: "number-field" },
      { text: "For a few fixed choices, like small, medium and large.", use: "radio-group" },
      { text: "For progress or a measure that people cannot change.", use: "progress" },
      { text: "For a very wide range, like 1 to 100000. A drag is too coarse to land on a number." },
    ],
    examples: [
      { id: "WithNumberField", title: "With a number field", text: "The slider and the number field edit the same value, so people can drag or type." },
      { id: "Range", title: "Range", text: "Two named thumbs, a step of 100 and a minimum gap between them." },
      { id: "Vertical", title: "Vertical", text: "Set orientation to vertical and give the parent a height. The last one is disabled." },
    ],
    keyboard: [
      ["Arrow Right / Arrow Up", "Raises the value by one step."],
      ["Arrow Left / Arrow Down", "Lowers the value by one step."],
      ["Page Up / Page Down", "Raises or lowers the value by ten steps."],
      ["Shift Arrow Right / Shift Arrow Left", "Changes the value by ten steps."],
      ["Home / End", "Jumps the focused thumb to the minimum or the maximum."],
      ["Tab / Shift Tab", "Moves to the next or previous thumb, then to the next control."],
    ],
    a11y: [
      "Each thumb has role slider with aria-valuemin, aria-valuenow, aria-valuemax and aria-orientation. A disabled slider leaves the tab order.",
      "With one thumb, aria-label or aria-labelledby on Slider names the thumb. A Label with htmlFor does not, so give the Label an id and point aria-labelledby at it.",
      "With several, that name is for the group, and thumbLabels names each thumb. Without it two are Minimum and Maximum, and three or more are Value 1 of 3, and so on.",
      "A screen reader hears only the number. Pass getValueText to add the unit, and show the same text beside the slider.",
    ],
    motion: [
      "The track and the range follow the pointer with no easing.",
      "The thumb grows to 115 percent while you hold it and springs back on release. Its ring fades in over 180ms on hover and keyboard focus.",
      "Under reduced motion the thumb does not grow.",
    ],
    responsive: [
      "The root sets touch-action none, so dragging on it never scrolls the page on a phone.",
      "The slider is 16px tall and full width, and takes a tap 8px above and below that. A tap moves the nearest thumb there, so the track is a bigger target than the 16px thumb.",
      "A vertical slider fills the height of its parent and is at least 128px tall.",
    ],
    ai: [
      "Always pass the value as an array, even with one thumb: value={[60]}, and read onValueChange={([next]) => ...}.",
      "Put a visible Label and the current value as text beside every slider. Point aria-labelledby at the Label's id.",
      "For a range, pass thumbLabels, like [\"Lowest price\", \"Highest price\"].",
      "Set min, max and step to fit the data. The defaults are 0, 100 and 1. Use a step of 5 or 10 for coarse ranges.",
      "Save in onValueCommit. onValueChange fires on every step of a drag.",
      "Pass two numbers for a range, and set minStepsBetweenThumbs when the thumbs must not touch.",
    ],
    related: ["number-field", "progress", "meter", "radio-group", "label", "field"],
  },

  "number-field": {
    avoid: [
      { text: "For a number people type once, like a postcode or a phone number. It stores a number, so a postcode like 01234 loses its leading zero.", use: "input" },
      { text: "For picking a rough position in a range, like volume.", use: "slider" },
      { text: "For a few fixed amounts, like 10, 50 or 100 seats.", use: "select" },
    ],
    examples: [
      { id: "Seats", title: "Seats and a total", text: "Keep the value in state, hold it above a minimum and show a total that follows it." },
      { id: "Units", title: "Units", text: "Pass format to show a unit, and set the arrow step and the Shift step." },
      { id: "Decimals", title: "Decimals", text: "A step of 0.1 and one fraction digit, with larger steps on Shift." },
    ],
    keyboard: [
      ["Arrow Up / Arrow Down", "Raises or lowers the value by one step."],
      ["Shift Arrow Up / Shift Arrow Down", "Steps by the large step, 10 unless you set largeStep."],
      ["Alt Arrow Up / Alt Arrow Down", "Steps by the small step, 0.1 unless you set smallStep."],
      ["Home / End", "Jumps to the minimum or the maximum, when that limit is set."],
      ["Tab / Shift Tab", "Moves into the input. The minus and plus buttons are skipped."],
    ],
    a11y: [
      "The input is a text input with inputMode set to numeric and an aria-roledescription of \"Number field\". A screen reader reads the formatted text, such as $49.00 or 25 MB.",
      "The step buttons are named Decrease and Increase, and point at the input with aria-controls. They are out of the tab order, so keyboard users step with the arrow keys.",
      "Put the id on NumberField, not on the input. It goes to the input, so a Label with the same htmlFor names it.",
    ],
    motion: [
      "The group border and ring, and the step buttons, change colour over 120ms. Nothing moves, so reduced motion changes nothing.",
    ],
    responsive: [
      "The input is 16px below 768px so iOS Safari does not zoom, and it sets inputMode numeric so phones open a number keypad.",
      "The field is as wide as its content (w-fit), and the input is 7ch wide. For currency or long numbers, widen it with a class on NumberFieldInput, like w-[10ch].",
      "Press and hold a step button. After 400ms it repeats every 60ms.",
    ],
    ai: [
      "Put the id on NumberField and point the Label's htmlFor at it.",
      "Inside NumberField, put one NumberFieldGroup that holds NumberFieldDecrement, NumberFieldInput and NumberFieldIncrement, in that order.",
      "Set min and max whenever the number has limits. The value is held inside them.",
      "The value is a number or null. It is null when the input is empty, so handle null in onValueChange.",
      "Pass format as Intl.NumberFormat options for currency, percent or a unit, and widen NumberFieldInput to fit.",
    ],
    related: ["input", "slider", "input-group", "label", "field", "input-otp"],
  },
};
