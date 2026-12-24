import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  "input-otp": {
    avoid: [
      { text: "For a postcode, a phone number or a card number. Those are numbers people type once, with no boxes to line up.", use: "input" },
      { text: "For a long code, like a recovery key of 16 characters or more. The boxes do not wrap and run past a phone screen.", use: "input" },
      { text: "For a quantity or an amount that people step up and down.", use: "number-field" },
      { text: "For a secret that must stay hidden. The boxes show every character." },
    ],
    examples: [
      { id: "CheckOnComplete", title: "Check on complete", text: "Digits only. The code is checked when the last digit lands, and a wrong one turns the boxes red." },
      { id: "InviteCode", title: "Letters and digits", text: "Allow letters, drop dashes from a pasted code and show it in capitals." },
      { id: "Locked", title: "Disabled", text: "After too many tries the boxes are disabled and a line says when to try again." },
    ],
    keyboard: [
      ["0 to 9", "Types into the active box and moves to the next one."],
      ["Backspace", "Deletes the character before the caret and moves back one box."],
      ["Arrow Left / Arrow Right", "Moves the active box."],
      ["Ctrl V / Cmd V", "Pastes a whole code and fills every box."],
      ["Tab", "Moves focus in once and out once. The boxes are one input, so there is one stop."],
    ],
    a11y: [
      "Focus and the value live in one real input, with autocomplete=\"one-time-code\" and inputmode=\"numeric\" by default. A screen reader sees one text field, and the boxes are drawn from its value.",
      "The boxes have no name. Name the field with aria-label, or with a Label and an id on InputOTP.",
      "aria-invalid on InputOTP tells screen readers and turns every box red.",
      "InputOTPSeparator has role=\"separator\".",
    ],
    motion: [
      "Each typed character pops in from 90 percent on the spring over 180ms. The active box changes its border and ring over 120ms.",
      "Under reduced motion characters only fade in, and the fake caret does not blink.",
    ],
    responsive: [
      "A box is 36px wide and 40px tall, with 6px between boxes. Six boxes and a separator are about 270px wide, so they fit a 320px screen.",
      "The row does not wrap. For more than about eight boxes, use Input instead.",
      "The number pad opens on phones through inputmode=\"numeric\", and one-time-code lets the phone offer the code from a text message. For letters, pass inputMode=\"text\".",
    ],
    ai: [
      "Pass maxLength and render exactly that many InputOTPSlot, with index from 0 to maxLength minus 1.",
      "Set pattern. Use REGEXP_ONLY_DIGITS from input-otp for numeric codes. For letters also set inputMode=\"text\", so the phone shows a full keyboard.",
      "Submit from onComplete. Do not add a button for the last step.",
      "Name it with aria-label, or a Label plus an id on InputOTP.",
      "On a wrong code, set aria-invalid on InputOTP and show the message with FieldError.",
    ],
    related: ["input", "field", "number-field", "form", "label", "button"],
  },

  "input-group": {
    avoid: [
      { text: "For a search box. SearchField has the icon and the clear button built in.", use: "search-field" },
      { text: "For text above or beside a field, like a label or a hint.", use: "field" },
      { text: "For the main action next to a field, like Subscribe. Put a Button beside an Input in a row. An addon button is for a small action on the value." },
      { text: "For two or more inputs in one border. The group is built around one input." },
    ],
    examples: [
      { id: "WorkspaceUrl", title: "With an error", text: "A prefix addon and live validation. aria-invalid on the input turns the whole border red." },
      { id: "PasswordToggle", title: "Show and hide", text: "A ghost icon button in the end addon switches the input between password and text." },
      { id: "TitleCounter", title: "Character count", text: "A live count in the end addon, with maxLength on the input." },
      { id: "Managed", title: "Disabled", text: "A disabled input with a lock icon. The group dims and takes the grey fill." },
    ],
    keyboard: [
      ["Tab", "Moves between the input and any button inside an addon."],
      ["Enter / Space", "Presses a focused addon button."],
    ],
    a11y: [
      "The group is a div with role=\"group\" and no name. Name the input itself, with a Label (htmlFor and an id on InputGroupInput) or an aria-label.",
      "Text addons like $ or https:// are not part of the input's name. Say the unit in the label, like aria-label=\"Amount in USD\".",
      "An icon-only button in an addon needs an aria-label. Mark purely decorative icons aria-hidden.",
      "aria-invalid=\"true\" on the input turns the border and ring red for the whole group. Point aria-describedby at the error text.",
    ],
    motion: [
      "Nothing moves. The border and ring change colour over 120ms when the input gets focus or an error.",
    ],
    responsive: [
      "The group fills its container. Its height follows the density, 32px or 28px in compact.",
      "Text is 16px below the md breakpoint, so iOS Safari does not zoom in on focus. From md it uses the interface size.",
      "A press on a prefix, a unit or an icon focuses the input, so the whole box is the target.",
      "Addons never shrink or wrap, so a long prefix like https:// takes room from the input on a narrow screen.",
    ],
    ai: [
      "Put every part inside InputGroup: one InputGroupInput and any InputGroupAddon. Use align=\"inline-end\" for the far side.",
      "Pass type, value, disabled and aria-invalid to InputGroupInput, not to InputGroup. The group reads them from the input.",
      "Do not give InputGroupInput its own border or ring. The group draws both.",
      "For an action inside an addon, use a ghost Button with size=\"icon-sm\" and an aria-label, as a direct child of the addon.",
      "For a search box, use SearchField.",
    ],
    related: ["input", "search-field", "field", "button", "number-field", "copy-button"],
  },

  "search-field": {
    avoid: [
      { text: "For search across the whole app. Open a Command menu instead.", use: "command" },
      { text: "To pick one value from a long list.", use: "combobox" },
      { text: "For free text with suggestions, like a city or a label.", use: "autocomplete" },
      { text: "For a plain text answer, like a name or a title.", use: "input" },
    ],
    examples: [
      { id: "FocusShortcut", title: "Focus with a key", text: "The shortcut prop only shows the key. A window listener binds it and skips the key while someone types elsewhere." },
      { id: "SubmitToSearch", title: "Search on Enter", text: "Inside a form with role=\"search\", Enter runs the search, and clearing the field resets the result." },
      { id: "InToolbar", title: "In a toolbar", text: "A starting value shows the clear button. The field shrinks while the buttons keep their size." },
    ],
    keyboard: [
      ["Escape", "Clears the text and keeps focus in the field. In a dialog or a popover, that press leaves it open and the next one closes it. While a Japanese, Chinese or Korean word is being composed, it does nothing."],
      ["Enter", "Submits the form around it, if there is one. The field does nothing else."],
      ["Tab", "Moves on to the clear button when there is text."],
      ["Enter / Space", "On the clear button, clears the text and returns focus to the input."],
    ],
    a11y: [
      "It renders input type=\"search\", which screen readers announce as a search field. The magnifier icon is hidden from them.",
      "Give it a name with aria-label or a Label. A placeholder is not a label.",
      "The clear button is named \"Clear search\" and sends focus back to the input. Pass clearLabel for another language. A disabled or read only field has none.",
      "The key hint is plain text. If you bind the key, also pass aria-keyshortcuts to the field. Put the result count in an element with aria-live=\"polite\".",
    ],
    motion: [
      "The border and ring change colour over 120ms on focus.",
      "The clear button pops in from 75 percent on the spring once there is text. The key hint fades back in when the field is empty.",
      "Under reduced motion the clear button only fades.",
    ],
    responsive: [
      "It fills its container, and its height follows the density. Text is 16px below md, so iOS does not zoom in.",
      "The key hint shows at every width, even on a phone with no keyboard. Leave shortcut off in layouts for touch.",
      "The clear button is 20px with a tap area of 32px.",
    ],
    ai: [
      "Use it to filter what is already on the page. For search across the app, open a Command menu.",
      "Always pass aria-label, since the field has no visible label.",
      "Control it with value and onValueChange when something else depends on the text. value with onChange works too, and clearing calls both. Otherwise use defaultValue.",
      "Pass a ref to focus it from your code. Your onKeyDown runs first, and event.preventDefault() in it keeps Escape from clearing.",
      "Pass shortcut only when you also bind the key. Bind it with a window keydown listener that ignores events from inputs. The prop draws a hint and nothing else.",
      "onValueChange fires on every keystroke and on clear. Debounce it before you call a server.",
    ],
    related: ["input", "input-group", "command", "combobox", "autocomplete", "data-table"],
  },

  combobox: {
    avoid: [
      { text: "For fewer than about eight options. A plain list is quicker to scan and to pick from.", use: "select" },
      { text: "When people may type a value that is not in the list.", use: "autocomplete" },
      { text: "To pick several values. The kit has no chip parts for a multi select, so use checkboxes for a short list, or a tag input for free values.", use: "tag-input" },
      { text: "For a list of actions to run, like Go to settings or Create issue.", use: "command" },
    ],
    examples: [
      { id: "MoveToProject", title: "Controlled, in a popover", text: "Keep the pick in state, and turn on a button once something is chosen. A pick closes the list and leaves the popover open." },
      { id: "SearchByEmail", title: "Custom filter", text: "A filter function matches the name or the email, and each row shows both." },
      { id: "InADialog", title: "In a dialog", text: "The list opens over the dialog. Escape closes the list first, and the dialog on the next press. A popover works the same way, in a dialog too." },
      { id: "RequiredReviewer", title: "Required with an error", text: "Submitting with nothing picked shows a message, and aria-invalid turns the field red." },
    ],
    keyboard: [
      ["Arrow Down / Arrow Up", "Opens the list, then moves the highlight through the options."],
      ["Enter", "Picks the highlighted option and closes the list. With nothing highlighted, it closes the list and lets a form submit."],
      ["Space", "Picks the highlighted option while the list is open and the input is empty. Otherwise it types a space."],
      ["Escape", "Closes the list, and leaves a dialog around it open. Press it again with the list closed to clear the text and the picked value."],
      ["Home / End", "Move the caret to the start or the end of the text. They do not jump in the list."],
      ["Backspace", "Deleting all the text also clears the picked value."],
    ],
    a11y: [
      "The input has role=\"combobox\" with aria-expanded, aria-controls and aria-autocomplete=\"list\". The list is a listbox of options, and the picked option is marked selected.",
      "Focus stays in the input while you arrow through the options, so people can keep typing. The highlighted option is reported with aria-activedescendant.",
      "Name it with a Label (htmlFor and an id on ComboboxInput) or an aria-label. The two buttons are named \"Clear\" and \"Open list\". clearLabel and openLabel change the words.",
      "ComboboxEmpty is a polite live region with role=\"status\", so \"No one by that name\" is announced when the list runs out.",
    ],
    motion: [
      "The popup grows from 95 percent out of the field and fades in over 180ms. It closes at 98 percent in 120ms.",
      "The highlighted option changes background at once, so the keyboard never waits on a transition.",
      "Under reduced motion the popup only fades. It does not scale.",
    ],
    responsive: [
      "Inside a Dialog, an Alert dialog, a Sheet or a Drawer the popup is drawn in that panel but placed against the screen, so it is not cut off when the panel scrolls.",
      "The popup is as wide as the field and never wider than the space left on screen. It stops at 20rem tall, or the available height if that is less, and scrolls inside.",
      "Text is 16px below md, so iOS does not zoom in. Options are 32px tall.",
      "The clear and open buttons are 24px, which is small for a finger. Clicking the field also opens the list.",
    ],
    ai: [
      "Pass items to Combobox and render ComboboxItem from a function child of ComboboxList. Filtering only works that way, so do not map your own array.",
      "Name the field with a Label (htmlFor and an id on ComboboxInput) or an aria-label.",
      "Always render ComboboxEmpty, and say what to try.",
      "For object items use { value, label } and pass the whole object as the value of ComboboxItem. When you control value with objects, keep the items array stable (outside the component or in state), or pass isItemEqualToValue. Strings avoid the problem.",
      "Set name, required and disabled on Combobox, not on ComboboxInput.",
      "Use it only when the list is too long to scan. Under about eight options, use Select.",
    ],
    related: ["select", "autocomplete", "command", "tag-input", "field", "dropdown-menu"],
  },

  autocomplete: {
    avoid: [
      { text: "When the value has to come from the list. A suggestion here is only a shortcut.", use: "combobox" },
      { text: "For a short list of fixed options.", use: "select" },
      { text: "For a search that jumps to pages or runs actions.", use: "command" },
      { text: "To collect several short values.", use: "tag-input" },
    ],
    examples: [
      { id: "ShipToCity", title: "Free text", text: "The value is whatever sits in the box. A suggestion fills it, and so can anything else." },
      { id: "RecentSearches", title: "Recent searches", text: "Clicking an empty field opens the list, and icons in the rows take the muted colour." },
      { id: "TakeTopMatch", title: "Enter takes the top match", text: "autoHighlight marks the first match as you type, so Enter takes it." },
    ],
    keyboard: [
      ["Arrow Down / Arrow Up", "Opens the list, then moves the highlight."],
      ["Enter", "Puts the highlighted suggestion in the field and closes the list. With nothing highlighted, the typed text stays and a form can submit."],
      ["Escape", "Closes the list. Press it again with the list closed to clear the text."],
      ["Home / End", "Move the caret to the start or the end of the text."],
      ["Tab", "Moves focus on and keeps what you typed."],
    ],
    a11y: [
      "The input has role=\"combobox\" with aria-expanded, aria-controls and aria-autocomplete. The mode prop sets the last one: \"list\" by default, or \"both\", \"inline\" or \"none\".",
      "Focus stays in the input while the highlight moves, so people can keep typing. The highlighted option is reported with aria-activedescendant.",
      "Name it with a Label (htmlFor and an id on AutocompleteInput) or an aria-label.",
      "AutocompleteEmpty is a polite live region, so the empty message is announced.",
    ],
    motion: [
      "The popup grows from 95 percent out of the field and fades in over 180ms. It closes at 98 percent in 120ms.",
      "Under reduced motion the popup only fades. It does not scale.",
    ],
    responsive: [
      "Inside a Dialog, an Alert dialog, a Sheet or a Drawer the popup is drawn in that panel but placed against the screen, so it is not cut off when the panel scrolls.",
      "The popup is as wide as the field and stops at the screen edge. It scrolls past 20rem or the available height.",
      "Text is 16px below md, so iOS does not zoom in.",
      "There is no clear or open button, only a plain input, so nothing extra to tap.",
    ],
    ai: [
      "Treat the value as free text and validate it on submit. It can be anything.",
      "Pass items to Autocomplete and render AutocompleteItem from a function child of AutocompleteList, so filtering works.",
      "Control it with value and onValueChange. Both are the text in the box, not an item.",
      "Write the empty message so it says typing is fine, like \"No label yet. Press Enter to keep what you typed.\"",
      "If you must store the picked item by id, use Combobox. Autocomplete only returns text.",
      "Name the field with a Label (htmlFor and an id on AutocompleteInput) or an aria-label.",
    ],
    related: ["combobox", "command", "tag-input", "search-field", "input", "select"],
  },

  "tag-input": {
    avoid: [
      { text: "To pick from a fixed list. Checkboxes show every option and need no typing.", use: "checkbox" },
      { text: "For one free value, like a title or a name.", use: "input" },
      { text: "For entries that are more than a short string, like a person with a role. A tag is one piece of text." },
      { text: "When each entry needs its own error. There is no error state on a single tag, only on the field." },
    ],
    examples: [
      { id: "InviteByEmail", title: "Validate in onValueChange", text: "Drop what is not an email address, say why under the field and turn the field red." },
      { id: "States", title: "Limit reached and disabled", text: "At max the input stops taking text. Disabled dims the field and its remove buttons." },
      { id: "InAForm", title: "Send it with a form", text: "With a name each tag posts as its own value, and required asks for at least one." },
    ],
    keyboard: [
      ["Enter", "Adds the typed text as a tag. It does not submit the form while there is text."],
      ["Comma", "Adds the text before the comma. A pasted list with commas adds every part."],
      ["Backspace", "On an empty input, removes the last tag. Holding it down stops at the tags."],
      ["Shift Tab", "From the input, goes back through the remove buttons."],
      ["Enter / Space", "On a remove button, removes that tag."],
    ],
    a11y: [
      "The text input is the labelled control. A Label with htmlFor works because TagInput passes id to the input.",
      "Each remove button is named \"Remove\" plus the tag, like \"Remove billing\". Pass removeLabel for another language.",
      "After a tag is removed with its button, focus goes to the next remove button, or to the input after the last one.",
      "Tags are plain spans, not list items, and adding or removing one is not announced. If it matters, show the count in an element with aria-live.",
      "At max the input becomes read only and nothing says why. Say it in a FieldDescription and link it with aria-describedby.",
    ],
    motion: [
      "A tag you add pops in from 90 percent on the spring over 180ms. Tags already there on first paint stay still, and removed tags go at once.",
      "The field's border and ring change colour over 120ms on focus.",
      "Under reduced motion new tags only fade in.",
    ],
    responsive: [
      "Tags wrap onto new lines and the field grows taller. The input keeps a minimum width of 8 characters, so it drops to its own line before it gets too narrow to type in.",
      "A tag longer than the field is cut with an ellipsis, and its remove button stays visible.",
      "Remove buttons are 16px with a tap area of 28px. Backspace on an empty input is the other way to remove the last tag.",
    ],
    ai: [
      "Keep the tags in state as string[], with value and onValueChange, when anything else depends on them.",
      "Give it a name to post it with a form. It sends one value per tag, so read them with formData.getAll(name). Do not add a hidden input of your own.",
      "Your ref, onKeyDown and onBlur run beside the built-in ones. Call event.preventDefault() in yours to stop a key from adding or removing a tag.",
      "Validate in onValueChange and drop what is not valid. Show the message under the field with FieldError.",
      "Set max when the count is limited, and say the limit in the description.",
      "Duplicates are skipped, and case counts: Design and design are two tags.",
    ],
    related: ["input", "combobox", "autocomplete", "badge", "field", "checkbox"],
  },

  calendar: {
    avoid: [
      { text: "As a field inside a form. DatePicker keeps the calendar in a popover until it is needed.", use: "date-picker" },
      { text: "For a date far away, like a birthday. Paging month by month takes too long. Pass captionLayout=\"dropdown\", or use a typed field." },
      { text: "To pick a time of day. It picks days only." },
    ],
    examples: [
      { id: "StayRange", title: "Range across two months", text: "A start and an end day, with the nights counted below." },
      { id: "BookingDays", title: "Disabled days", text: "Past days, weekends and two booked days cannot be picked, and the week starts on Monday." },
      { id: "Birthday", title: "Month and year lists", text: "captionLayout=\"dropdown\" with a first and a last month, for a day that is years away." },
      { id: "PickSeveral", title: "Several days with a limit", text: "Multiple mode with max, and a footer that counts the days chosen." },
    ],
    keyboard: [
      ["Arrow Left / Arrow Right", "Moves focus to the previous or next day."],
      ["Arrow Up / Arrow Down", "Moves focus to the same day in the previous or next week."],
      ["Home / End", "Moves focus to the first or last day of the week."],
      ["Page Up / Page Down", "Moves focus to the same day in the previous or next month."],
      ["Shift Page Up / Shift Page Down", "Moves focus to the previous or next year."],
      ["Shift Arrow Left / Shift Arrow Right", "Moves focus to the previous or next month."],
      ["Shift Arrow Up / Shift Arrow Down", "Moves focus to the previous or next year."],
      ["Enter / Space", "Picks the focused day."],
      ["Tab", "Moves between the month buttons and the grid. The grid is one tab stop."],
    ],
    a11y: [
      "The month is a role=\"grid\" labelled with its month and year. Each day is a button named with its full date, like \"Thursday, December 24th, 2026\". Today adds \"Today\" and the picked day adds \"selected\".",
      "The month caption is a polite live region, so changing month is announced. In multiple and range modes the grid is marked aria-multiselectable.",
      "The arrow at startMonth or endMonth is aria-disabled and dimmed.",
      "Only the focused day is in the tab order. People reach the others with the arrow keys.",
      "Today is a bold, underlined number, so it does not rely on colour. A footer passed to Calendar is also a polite live region.",
    ],
    motion: [
      "Changing month slides the weeks 24px toward the way you moved and fades them over 180ms. The caption crossfades.",
      "A day you select pops from 90 percent on the spring. Days change background on hover over 120ms.",
      "Under reduced motion the weeks crossfade without sliding and the selected day does not scale.",
    ],
    responsive: [
      "One month is 7 columns of 32px, about 250px wide with its padding.",
      "With numberOfMonths above 1, the months stack below 640px and sit side by side from there. The breakpoint follows the viewport, not the container.",
      "Days are 32px, smaller than the usual 44px touch target.",
    ],
    ai: [
      "Always set mode. The type of selected and onSelect follows it: Date | undefined for single, Date[] for multiple and DateRange for range.",
      "Disable days with the disabled prop and matchers, like { before: today } or { dayOfWeek: [0, 6] }. Do not reject picks inside onSelect.",
      "Calendar marks today from the clock. On a page rendered on the server, pass today, or render the calendar after mount, so the server and the browser agree.",
      "Set locale, from react-day-picker/locale, and weekStartsOn for the reader's region. The default week starts on Sunday.",
      "Keep classNames and components outside your component, or in useMemo. New objects on every render make the calendar work everything out again.",
      "Do not resize days with className. The weekday row, the days and the month buttons are all sized for 32px.",
      "In a form, use DatePicker.",
    ],
    related: ["date-picker", "popover", "field", "select", "button", "toggle-group"],
  },

  "date-picker": {
    avoid: [
      { text: "For a date far from today, like a birthday. Paging months takes too long. Pass calendar={{ captionLayout: \"dropdown\" }}, or use a typed field.", use: "input" },
      { text: "For a range. It picks one day. Use two pickers, or Calendar in range mode.", use: "calendar" },
      { text: "When people know the date and want to type it. The field is a button with no text entry.", use: "input" },
      { text: "For a calendar that should stay on screen, as in a booking view.", use: "calendar" },
    ],
    examples: [
      { id: "RequiredDate", title: "Required with an error", text: "Saving with no date shows a message and turns the field red. Past days are disabled." },
      { id: "WeekdayFormat", title: "Format and disabled", text: "format adds the weekday to the field. A disabled picker keeps its date and dims." },
      { id: "SprintDates", title: "Start and end", text: "The end picker waits for a start and disables days before it." },
    ],
    keyboard: [
      ["Enter / Space", "On the field, opens the calendar. On a day, picks it and closes the calendar. On the picked day, keeps it."],
      ["Escape", "Closes the calendar and returns focus to the field."],
      ["Tab", "In the open calendar, moves between the month arrows, the days and Clear."],
      ["Arrow Left / Arrow Right", "Moves focus by a day in the open calendar."],
      ["Arrow Up / Arrow Down", "Moves focus by a week."],
      ["Page Up / Page Down", "Moves focus to the same day in the previous or next month."],
    ],
    a11y: [
      "The field is a button with aria-haspopup=\"dialog\" and aria-expanded. The calendar opens in a popover with role=\"dialog\", and Escape closes it and returns focus to the button.",
      "The picked day, or today, takes focus when the calendar opens, so people can use the arrow keys at once.",
      "Give it a Label with htmlFor and pass the same id to DatePicker. The button is then named after both, like \"Due date Dec 24, 2026\". With aria-label the date is added in the same way.",
      "People cannot type a date. If that matters, offer an Input as well.",
    ],
    motion: [
      "The popover grows from 95 percent out of the trigger and fades in over 180ms. It closes at 98 percent in 120ms.",
      "Inside, the Calendar slides between months and pops the selected day.",
      "Under reduced motion the popover only fades, and the calendar crossfades.",
    ],
    responsive: [
      "The field is 220px wide by default. Pass className=\"w-full\" in a stacked or narrow layout.",
      "The popover is as wide as the calendar, about 250px. Radix keeps it on screen near an edge.",
      "Clear sits under the calendar as a button of its own, so it cannot be hit by mistake while opening the field.",
      "A long date text is cut with an ellipsis. Days are 32px.",
    ],
    ai: [
      "Pair it with a Label. Pass htmlFor to the Label and the same id to DatePicker.",
      "Keep the value as a Date or undefined, with value and onValueChange. Once you pass value, the field shows only what you pass, so setting undefined clears it. To let it keep its own date, leave value out and use defaultValue.",
      "Disable days with calendar={{ disabled: ... }}. For days before today, pass a function and call new Date() inside it, because it only runs while the calendar is open. Written straight into the page, new Date() makes the server and the browser disagree near midnight, and in Next.js with cacheComponents it leaves the page out of the HTML.",
      "In a plain form, pass name. It sends yyyy-mm-dd in the reader's own calendar, or in the zone you pass as calendar={{ timeZone }}. A form reset goes back to defaultValue.",
      "To send the day yourself, use local parts: getFullYear, getMonth and getDate. toISOString converts to UTC and can give the day before in time zones ahead of UTC.",
      "Pass required when a date must stay. Without it there is a Clear button, and onValueChange can give undefined.",
      "Set className=\"w-full\" in forms. The default width is 220px.",
      "For a range or a calendar that stays visible, use Calendar.",
    ],
    related: ["calendar", "popover", "field", "input", "select", "form"],
  },

  "file-upload": {
    avoid: [
      { text: "For a short value like a link. Paste it into an Input.", use: "input" },
      { text: "For an avatar with a live preview or a crop. It lists names and sizes, not pictures." },
      { text: "When you need progress, pause or retry. It only collects files. Send them yourself and show progress with Progress.", use: "progress" },
    ],
    examples: [
      { id: "LogoUpload", title: "One file", text: "Without multiple a new file replaces the old one, and the button waits for a file." },
      { id: "AttachToTicket", title: "Send the files", text: "Collect the files, build a FormData on press, show a loading button while it runs, then empty the list through value." },
      { id: "LockedUpload", title: "Disabled", text: "The area dims and takes no files, with a line that says why." },
    ],
    keyboard: [
      ["Tab", "Focuses the drop area, then each remove button. The focus ring shows on the dashed border."],
      ["Enter / Space", "On the drop area, opens the file chooser. On a remove button, removes that file."],
    ],
    a11y: [
      "A real file input, visually hidden, sits inside the label. The title and the hint become its name, so a screen reader reads them on focus. Drag and drop is only for pointer users, and the chooser is the keyboard way.",
      "A file that was left out is named with the reason in a message with role=\"alert\", announced as soon as it appears.",
      "After a file is removed, focus goes to the next remove button, or to the drop area after the last one.",
      "Each remove button is named \"Remove\" plus the file name, or by removeLabel, and the files are a real list.",
      "Adding a file is not announced. If people need a confirmation, show one in an element with aria-live.",
    ],
    motion: [
      "Hovering fills the drop area over 180ms. While a file is dragged over it, the border turns to the accent and the icon lifts 4px and grows on the spring.",
      "Each file in the list drops in from 4px above and fades over 180ms.",
      "Under reduced motion the icon does not lift and files only fade in.",
    ],
    responsive: [
      "The drop area fills its container. On a phone there is no drag and drop, and a tap opens the system file chooser.",
      "File names are cut with an ellipsis. The size and the remove button always stay visible.",
      "Rows are 44px tall, and the remove button is 28px.",
    ],
    ai: [
      "Set accept and maxSize, and say both in hint. Do not leave people to find out by trying.",
      "accept and maxSize are checked on a drop as well as in the chooser. A name and a type can be faked, so check both again on the server.",
      "It does not upload on its own. Give it a name and the files post with the form around it, or read them in onValueChange and send them yourself.",
      "Control it with value and onValueChange when the app has to empty or fill the list. Otherwise use defaultValue. A form reset goes back to defaultValue, and leaves files you control as they are.",
      "Without multiple a new file replaces the old one, and the rest of a drop is named as left out. With multiple, new files are added, and the same file can be added twice.",
      "Do not draw your own file list under it. The component lists the files with their sizes.",
    ],
    related: ["input", "progress", "button", "field", "alert", "empty-state"],
  },

  form: {
    avoid: [
      { text: "For rules the browser cannot check, like a field that depends on three others or a schema shared with the server. Keep your form library and lay the fields out with Field.", use: "field" },
      { text: "For a setting that saves as soon as it changes. Use the control on its own.", use: "switch" },
      { text: "For a search box or a filter with no submit step.", use: "search-field" },
    ],
    examples: [
      { id: "TakenEmail", title: "Error from the server", text: "serverInvalid and forceMatch show a message that only the server can know." },
      { id: "PasswordRules", title: "Rules between fields", text: "A function in match compares the confirm field with the password." },
      { id: "PatternAndLimits", title: "Pattern and number limits", text: "patternMismatch, rangeUnderflow and rangeOverflow, each with its own message." },
    ],
    keyboard: [
      ["Enter", "In a text field, submits the form. If a field is invalid, focus moves to the first one that failed."],
      ["Tab", "Moves between the fields and the submit button."],
      ["Enter / Space", "On the submit button, submits the form."],
    ],
    a11y: [
      "FormLabel is tied to its control. The field gives the control an id, so you do not set htmlFor.",
      "Each FormMessage is linked to the control through aria-describedby. A failed submit moves focus to the first invalid field, so a screen reader reads its message.",
      "A control that fails a rule, or has serverInvalid on its field, gets aria-invalid, so its border turns red along with the label.",
      "Messages are plain spans, not live regions. Keep them short and say what to do.",
    ],
    motion: [
      "A message drops in from 4px above and fades over 180ms when its rule fails.",
      "Under reduced motion it only fades.",
    ],
    responsive: [
      "Fields stack in one column with 20px between them, so the form works at any width. Set a max width on Form.",
      "Fields are min-w-0 and messages wrap, so a long error does not push the layout.",
      "The browser rules also pick the phone keyboard: type=\"email\" shows the email keys and type=\"number\" the number pad.",
    ],
    ai: [
      "Put the rule on the control with HTML attributes: required, type, pattern, minLength, min and max. Add one FormMessage for each rule, with match set to the rule's name.",
      "Wrap Input and Textarea in FormControl with asChild. Write the label with FormLabel, not Label.",
      "Give every required field a valueMissing message. Without one, the field fails and says nothing.",
      "Submit with FormSubmit asChild around a Button. Do not validate in an onClick.",
      "For a rule between fields, pass a function to match, like (value, formData) => value !== formData.get(\"password\"). It can return a promise.",
      "For server errors, set serverInvalid on FormField and forceMatch on FormMessage, and pass onClearServerErrors to Form. Set them after an await, not inside onSubmit, because Form clears server errors right after your onSubmit returns.",
    ],
    related: ["field", "input", "textarea", "label", "button", "checkbox"],
  },
  composer: {
    avoid: [
      { text: "For a long text in a form, like a description. It has no label and Enter would send it.", use: "textarea" },
      { text: "For a single value, like a name or a search.", use: "input" },
      { text: "For rich text with bold or lists. It holds plain text only." },
    ],
    examples: [
      { id: "WithTools", title: "With tools", text: "Buttons go first in ComposerBar, and ComposerSend sits at the end." },
      { id: "StopReply", title: "Stop a reply", text: "While busy is set, the send button is a stop button. You can keep typing." },
      { id: "OneLine", title: "One line", text: "Without a ComposerBar, the send button sits beside the text and stays at the bottom as it grows." },
    ],
    keyboard: [
      ["Enter", "Sends the message. On a touch keyboard it adds a line."],
      ["Shift Enter", "Adds a line."],
      ["Tab / Shift Tab", "Moves between the text, the tools and the send button."],
    ],
    a11y: [
      "It renders a form with a native textarea. There is no visible label, so give ComposerInput an aria-label.",
      "The send button is named Send, and Stop while it can stop a reply. Change the words with label and stopLabel.",
      "The send button is disabled while there is nothing to send, so it is skipped by Tab until then. After a send or a stop, focus goes back to the text.",
      "Enter is ignored while someone picks a word in a Japanese, Chinese or Korean keyboard.",
    ],
    motion: [
      "The border and focus ring change over 120ms with ease-plain.",
      "The arrow and the stop square cross-fade and scale over 180ms. Under reduced motion they swap at once.",
      "The height follows the text with CSS field-sizing and has no transition.",
    ],
    responsive: [
      "It fills its container. Set a max width on the Composer.",
      "Text is 16px below 768px, so iOS Safari does not zoom on focus.",
      "On a touch screen Enter adds a line, because there is no Shift to hold. The button sends.",
    ],
    ai: [
      "Put ComposerInput and ComposerSend inside Composer. They throw outside it.",
      "Give ComposerInput an aria-label.",
      "Handle the message in onSend, which gets the trimmed text. Don't add your own Enter handler.",
      "Pass busy and onStop together, so people can stop a reply. An onClick of your own on ComposerSend runs first, and preventDefault in it stops the stop.",
      "Set type=\"button\" on every other button in the bar, or it sends the message.",
      "For attachments and a model menu, install the chat-composer block and change it.",
    ],
    related: ["textarea", "button", "input-group", "dropdown-menu", "form"],
  },
};
