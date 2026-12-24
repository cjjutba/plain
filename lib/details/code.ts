import type { Details } from "./types";

export const DETAILS: Record<string, Details> = {
  "log-view": {
    avoid: [
      { text: "For a short snippet or a command to copy.", use: "code-block" },
      { text: "For events with fields you sort by column.", use: "data-table" },
      { text: "For a history of a few things people did.", use: "timeline" },
    ],
    examples: [
      { id: "First", title: "Pick lines for a link", text: "Click a line, then shift click another. The ids are all a link needs." },
      { id: "Second", title: "Ten thousand lines, wrapped", text: "Search marks every match and steps through them." },
      { id: "Third", title: "Waiting", text: "Nothing has arrived yet." },
      { id: "Fourth", title: "A failed deploy", text: "The cause is marked, a button sits at the end of each error, and two variables change the look." },
    ],
    keyboard: [
      ["Tab", "Moves to the list, one stop for all lines."],
      ["Arrow Up / Arrow Down", "Moves a line. With Shift it grows the pick."],
      ["Page Up / Page Down", "Moves a screen."],
      ["Home / End", "Goes to the first or last line. End follows again."],
      ["Enter / Space", "Picks the line, or drops a pick of just that line. On a group, folds or opens it."],
      ["Shift Enter", "Picks from where the pick started to here."],
      ["Arrow Right / Arrow Left", "On a group, opens or folds it. On a line in a group, Left goes to the group when not scrolled sideways."],
      ["Ctrl C / Cmd C", "Copies the pick, or the current line."],
      ["Ctrl A / Cmd A", "Picks every line."],
      ["Escape", "Drops the pick."],
      ["N / Shift N", "Next and previous match."],
      ["F3 / Cmd G", "Next match. With Shift, the previous one."],
      ["Ctrl F / Cmd F", "With searchable, moves to the find box. Enter there steps through, Escape clears it."],
    ],
    a11y: [
      "A grid, or a treegrid with groups. aria-rowcount counts every row, also the ones not drawn, and each row has its aria-rowindex.",
      "Focus stays on the list and aria-activedescendant names the current row, which is kept in the page when it scrolls away.",
      "A warning, an error and the cause are said in words before the line, not only shown in colour.",
      "A group says its state, title and number of lines, and whether it is open.",
      "New lines are not read out. The match count and a copy from the keyboard are.",
      "The name is Log. Pass aria-label to say which one.",
      "Controls you put in renderEnd are separate tab stops. Give them tabIndex -1 if the line has another way to them.",
    ],
    motion: [
      "The chevron of a group turns, and Jump to latest rises in. New lines appear at once.",
      "Under reduced motion the chevron snaps, and the spinner pulses in place of turning.",
    ],
    responsive: [
      "The view fills its parent and keeps its height. Lines scroll sideways, or wrap with wrap.",
      "Set wrap on a phone. In a view narrower than 28rem a wrapped line then puts its text on its own row, under the number, time and source.",
      "Dragging scrolls the page or the log. A tap picks a line. The find box is 16px, so iOS does not zoom.",
      "Lines stay left to right in a right to left page.",
    ],
    ai: [
      "Give every line a stable id, and append to the array for a stream. Do not rebuild old line objects.",
      "Pass raw text with its ANSI codes. Never turn it into HTML first.",
      "Use defaultFollow for a running job and leave it off for a finished one.",
      "For your own find box pass query, match and onMatchesChange instead of searchable.",
      "Filter by passing fewer lines.",
      "Put a failed line's id in cause, and in revealLine to scroll to it.",
    ],
    related: ["code-block", "data-table", "timeline", "scroll-area"],
  },

  "diff-view": {
    "avoid": [
      {
        "text": "To show a snippet that did not change.",
        "use": "code-block"
      },
      {
        "text": "To let someone edit the text.",
        "use": "code-editor"
      },
      {
        "text": "To merge two changed copies of a file. It has no three way view."
      }
    ],
    "examples": [
      {
        "id": "FromPatch",
        "title": "From a patch",
        "text": "A patch brings its own path. The viewed box in the header folds the file."
      },
      {
        "id": "SideBySide",
        "title": "Side by side",
        "text": "Two texts in two columns. Below 560px it draws one column."
      },
      {
        "id": "FileList",
        "title": "A list of files",
        "text": "diffStats counts the changes, so a file with none starts folded."
      },
      {
        "id": "LongLines",
        "title": "Its own scroller",
        "text": "With maxHeight the diff scrolls inside, and long lines scroll sideways."
      }
    ],
    "keyboard": [
      [
        "Tab",
        "Moves through the header buttons, the diff as one stop, then the controls in comments."
      ],
      [
        "ArrowUp / ArrowDown",
        "Moves between lines."
      ],
      [
        "Shift ArrowDown / Shift ArrowUp",
        "Picks a range on one side."
      ],
      [
        "ArrowLeft / ArrowRight",
        "In split, moves between the old and the new side. In unified, scrolls long lines."
      ],
      [
        "PageUp / PageDown",
        "Moves 20 rows."
      ],
      [
        "Home / End",
        "Goes to the first or the last row."
      ],
      [
        "Enter",
        "Comments on the line or the picked range, opens folded lines, or goes into a comment."
      ],
      [
        "Shift Enter",
        "On folded lines, opens all of them."
      ],
      [
        "Escape",
        "Drops the picked range."
      ],
      [
        "⌘ C / Ctrl C",
        "Copies the picked lines, or the current one."
      ]
    ],
    "a11y": [
      "The body is a grid with one tab stop. The current row is named by aria-activedescendant, so a screen reader reads it as the arrows move.",
      "aria-rowcount and aria-rowindex give the place in the whole file, including rows that are not drawn.",
      "A changed line starts with the word Added or Removed for a screen reader, so colour and the plus or minus sign are not the only mark.",
      "Opening folded lines is announced. The line numbers and the plus button are for the pointer. Enter does the same from the keyboard.",
      "The header counts read as additions and deletions."
    ],
    "motion": [
      "Only the fold arrow turns, over the fast duration. It does not turn under reduced motion. Rows never animate."
    ],
    "responsive": [
      "Narrower than splitFrom, split is drawn in one column.",
      "A finger scrolls the page and the diff. A tap on a line number comments on that line. Dragging over numbers to pick a range is for a mouse or pen.",
      "In unified without wrap, long lines scroll sideways inside the diff. Comments keep to the visible width."
    ],
    "ai": [
      "Use one DiffView per file. For a patch of many files, cut it with splitPatch.",
      "Keep a comment composer in annotations, at the side and last line of the range onComment gave, and control selection so the lines stay marked while it is written.",
      "Keep the typed text of a composer in state outside the annotation, since folding the file takes the annotation out of the page.",
      "For a suggested change, fill the composer from range.lines. To apply it, pass a new newText.",
      "Set the look with the --diff and --code variables. Do not target class names.",
      "In a file list, set scrollTo and clear collapsed on the same press to jump to a line."
    ],
    "related": [
      "code-block",
      "code-editor",
      "log-view"
    ]
  },

  "code-editor": {
    avoid: [
      { text: "For code people only read and copy.", use: "code-block" },
      { text: "For plain writing with no line numbers, colour or variables.", use: "textarea" },
      { text: "For looking through a JSON value rather than typing it.", use: "json-tree" },
      { text: "For a whole project of files. There is no folding, no find and replace and no second caret." },
    ],
    examples: [
      { id: "Address", title: "One line with variables", text: "An address field where {{host}} is lit and a name that is not set is red. Enter sends it." },
      { id: "Prompt", title: "Wrapped text", text: "A prompt with its variables lit, wrapped and without line numbers." },
      { id: "Body", title: "Marks", text: "A trailing comma gets a wavy line and its message until you remove it." },
      { id: "LongFile", title: "A long file", text: "Two thousand read only lines in a box of fixed height. Only the lines in view are drawn." },
    ],
    keyboard: [
      ["Tab", "Indents to the next stop, or indents every picked line. In one line and read only editors it moves on."],
      ["Shift Tab", "Takes one level of indent away."],
      ["Escape Tab", "Leaves the editor. Escape then Shift Tab leaves backwards."],
      ["Enter", "A new line at the same indent, one deeper after an opening bracket. In one line, runs or submits."],
      ["Control Enter / Command Enter", "Calls onRun with the text and what is picked."],
      ["Control Slash / Command Slash", "Comments the picked lines, or takes the comment away."],
      ["Control Space", "Opens the suggestions."],
      ["Arrow Up / Arrow Down", "In the menu, moves to the row above or below."],
      ["Enter / Tab", "In the menu, puts the row in."],
      ["Escape", "Closes the menu. In a dialog, it closes the menu or lets Tab leave, and the next one closes the dialog."],
    ],
    a11y: [
      "The field is a textarea, so a screen reader reads and edits it as one. The coloured layer and the line numbers are hidden from it.",
      "label names it, and aria-label, aria-labelledby or a label element with its id take over.",
      "While Tab indents, the field is described by escapeHint, which says how to leave.",
      "Marks are a list under the text, tied to the field. Each row is a button that goes to the problem, and the field is aria-invalid when one is a danger mark.",
      "The menu is a listbox. Focus stays in the text and aria-activedescendant points at the row.",
      "When onRun fails, its message is announced as an alert.",
      "A name highlightVariables does not know differs by colour alone, so say it in a mark or beside the field too.",
      "In forced colours the coloured layer is hidden and the textarea's own text shows.",
    ],
    motion: [
      "Typing, the caret and the current line change at once.",
      "The suggestion menu fades and grows in like any popover, and only fades under reduced motion.",
    ],
    responsive: [
      "It fills its parent. Long lines scroll sideways under line numbers that stay put, or wrap with wrap.",
      "On a narrow screen the text is 16px, so a phone does not zoom in when it takes focus.",
      "A finger drag scrolls the box, and the page once the box is at its end.",
      "Phone keyboards do not say which key was pressed, so brackets may not close themselves there.",
    ],
    ai: [
      "Set language, and give it a label.",
      "It checks nothing itself. Work out problems in your app and pass them as marks with character offsets in the value you gave.",
      "Windows line ends become plain ones, as in any textarea, so onValueChange and onRun answer with \\n.",
      "suggestions must filter by context.word itself. Return an empty list to close the menu.",
      "For {{variables}} pass highlight={highlightVariables((name) => known.has(name))} and keep the function stable.",
      "Give it a height, such as className h-full inside a flex column, for an editor that fills a pane.",
      "Do not set a font, padding or line height with classes. Use the --code-editor variables.",
      "onRun runs the text. Saving is your own button, or onKeyDown for Command S.",
    ],
    related: ["textarea", "code-block", "diff-view", "json-tree", "log-view"],
  },

  "json-tree": {
    avoid: [
      { text: "For JSON a person types or edits.", use: "code-editor" },
      { text: "For a file or snippet to read and copy as written.", use: "code-block" },
      { text: "For a tree of files or pages with names of their own.", use: "tree-view" },
      { text: "For many records with the same fields.", use: "data-grid" },
    ],
    examples: [
      { id: "Filter", title: "Your own buttons", text: "A button on each field that adds it to a filter, with no root row." },
      { id: "Changes", title: "Only what changed", text: "Two requests compared, with everything that is the same left out." },
      { id: "Large", title: "Five thousand items", text: "A long array in a box of a set height, with search." },
      { id: "Dressed", title: "Dressed and controlled", text: "Colours and row height from variables, and the picked path kept outside." },
    ],
    keyboard: [
      ["Up / Down", "Move to the row above or below."],
      ["Right", "Open a branch, then step into it."],
      ["Left", "Close a branch, or go to the one around it."],
      ["Home / End", "The first or last row."],
      ["PageUp / PageDown", "A screenful up or down."],
      ["Enter / Space", "Pick the row, and open or close it. On a long string, show all of it."],
      ["*", "Open everything under the row."],
      ["a to z", "Go to the next key that starts with the letter."],
      ["Ctrl C / ⌘ C", "Copy the value of the row, when no text is selected."],
      ["Ctrl Shift C / ⌘ Shift C", "Copy its path."],
      ["Ctrl F / ⌘ F", "Go to the search field, when there is one."],
      ["Enter / Shift Enter", "In the search field: the next or previous match."],
      ["Down", "In the search field: go into the tree at the match."],
      ["Escape", "In the search field: clear it. On a button in a row: back to the row."],
      ["Tab", "From a row to its buttons and links, then out of the tree."],
    ],
    a11y: [
      "A tree with one tab stop. Each row is a treeitem with its level, its place among its siblings, and whether it is open and selected.",
      "Only the rows in view are on the page. Level, place and set size are given on each, so the count stays right, and the focused row is kept while you scroll away.",
      "A compared row starts with Added, Removed, Changed or Has changes, and a changed one reads the old value before the new, so colour is not the only mark.",
      "The match count is announced as you type and step, and so is a copy.",
      "The browser's own find does not see rows that are not drawn. Keep search on for long values.",
    ],
    motion: [
      "The chevron turns as a branch opens. Rows appear at once, with no slide, so large branches stay quick.",
      "Under reduced motion the chevron does not turn over time.",
    ],
    responsive: [
      "Rows never scroll sideways. A long value is cut short, and a button shows the rest in a box that scrolls. Indent stops growing at 16 levels.",
      "On touch, rows are taller, and the copy buttons show on the picked row, as there is no hover. A tap on a value that is cut off shows all of it.",
      "The search field takes its own line when the bar is narrow.",
    ],
    ai: [
      "Pass a parsed value. Don't pass the JSON text, or it shows as one string.",
      "Keep the value the same object between renders (state or useMemo). A new one on each render is walked again each time.",
      "To filter by a field, use actions or onActivate and read node.keys and node.value.",
      "To compare two requests, pass the newer as value and the older as compare.",
      "Restyle with the --json-* variables on the tree or a box around it, not by selecting its classes.",
    ],
    related: ["code-block", "code-editor", "diff-view", "tree-view"],
  },

  "data-grid": {
    avoid: [
      { text: "To read, sort and page records that nobody edits.", use: "data-table" },
      { text: "For one record with many fields.", use: "field" },
      { text: "For a few static rows.", use: "table" },
      { text: "For formulas, merged cells or charts. This is not a spreadsheet engine." },
    ],
    examples: [
      { id: "PendingChanges", title: "Save or discard together", text: "Edits wait, shaded, until you press Save." },
      { id: "SaveAtOnce", title: "Save as you go", text: "Each edit is sent at once. A table number over 8 fails and goes back." },
      { id: "ManyRows", title: "Ten thousand rows", text: "Only the rows in view are drawn. Sorting and find are done by the example." },
      { id: "AnotherLook", title: "Dressed, with menus", text: "Smaller mono type from variables, a button in a cell, a header menu and cell menu items." },
    ],
    keyboard: [
      ["Tab", "Into the grid and out of it. While editing, saves and edits the next cell."],
      ["Arrow Up / Arrow Down / Arrow Left / Arrow Right", "Move. From the first row, Up reaches the header."],
      ["Shift Arrow", "Grow the range."],
      ["Home / End", "First or last column. With Ctrl or Cmd, first or last cell."],
      ["PageUp / PageDown", "A screenful up or down."],
      ["Enter / F2", "Edit. Enter saves and moves down. On a boolean it flips."],
      ["Escape", "Leave the editor without saving, or drop the range."],
      ["Delete / Backspace", "Set NULL where allowed, else empty a text cell."],
      ["Alt Backspace", "Undo the pending change in the selected cells. Not with onSave, which has nothing pending."],
      ["Cmd Z / Ctrl Z", "Undo the last edit, for pending changes."],
      ["Cmd C / Ctrl C", "Copy the range as tab separated text. Cmd X cuts and Cmd V pastes."],
      ["Cmd D / Ctrl D", "Fill the top row of the range down."],
      ["Cmd A / Ctrl A", "Select every cell."],
      ["Alt Enter", "Press the cell's button, or open the row."],
      ["Shift Space", "Tick the row."],
      ["Shift F10", "Open the cell menu, on systems that have the key."],
      ["Enter on a header", "Sort. Shift Arrow moves the column, Alt Arrow resizes it, Alt Down opens its menu."],
    ],
    a11y: [
      "It is an ARIA grid with aria-rowcount, aria-colcount and a row and column index on everything drawn, so the place is read right with most rows not in the page.",
      "One tab stop. The focused cell stays in the page when it scrolls out of view.",
      "Changed cells say Edited, matches say Match and errors read their message. New and deleted rows say so in the first column.",
      "Sorted headers carry aria-sort. A range carries aria-selected.",
      "Buttons inside cells are out of the tab order and have a key: Alt Enter, Alt Backspace, Alt Down.",
      "Copy, paste skips and failed saves are announced.",
    ],
    motion: [
      "Cells do not animate, so moving and typing feel instant. Menus open as other Plain menus do.",
      "The loading rows pulse, and stop under reduced motion.",
    ],
    responsive: [
      "It scrolls both ways inside its box. The header and the first columns stay in place.",
      "On touch a tap selects a cell and a second tap edits it. A swipe scrolls, and a long press opens the cell menu.",
      "Editors use 16px text on phones, so the page does not zoom.",
      "On a narrow screen set pinned to 0 or keep the first column narrow.",
      "In right to left pages the columns run from the right and the arrow keys follow.",
    ],
    ai: [
      "Keep columns outside the component or in useMemo.",
      "rows must already be sorted and filtered. The grid only reports the sort.",
      "Use changes for save and discard, or onSave to save at once. Not both.",
      "After saving pending changes, update rows and set changes to {}.",
      "null and an empty string are different. Set nullable on columns that can hold null.",
      "A paste takes NULL as null in nullable columns.",
      "Give the grid an aria-label.",
      "For 100,000 rows or more, page on the server.",
    ],
    related: ["data-table", "table", "context-menu", "dropdown-menu", "json-tree"],
  },

};
