# What real workspace screens do

Sixteen products, one section each. Every workspace screen in Plain is studied
from one of them. Most of these apps open only after an account is made, and no
account was made, so their layout and sizes are measured from captures. Each
section says what was read live and what was not.

Twenty-seven products were looked at first. incident.io, Luma, Toggl Track,
Todoist, Steep, StackAI, Google Analytics, Base44, Amplitude, Sprout Social and
Mailchimp were left out, because one of the sixteen already had their layout or
because they fit another category better.

## Linear, for `focus-issues-screen`

Measured on 23 December 2026 on captures of the app, light and dark, most of
them from a 1512 by 945 window. The app needs an account, so nobody opened it.
The public home page draws the app in real HTML, and the docs list the
shortcuts. Both were read live the same day. A number below comes from captures
unless it says live.

What is on the screen:

- A pale grey frame with the sidebar on it. The page is one white panel on top.
- One line for each issue: priority, id, status, title, labels, project, due
  date, assignee, date. Nothing in a row has a border except the pills.
- Issues sit under their status. The bar above a group has a faint tint of that
  status, and a plus that starts an issue there.
- Three tabs, and round buttons for filter, display and the side panel.
- An issue opens in place of the list. Its properties are on the right in three
  cards. The activity is a thin list of what changed, and comments are cards.
- The inbox is a list 400px wide with the same issue page beside it.

Sizes at 1512 by 945:

- Sidebar 244 wide. Panel from x 244 to 1504 and y 8 to 909, corner 12, a 1px
  edge. Sidebar items 28 high, one every 29. Section names 12px.
- Header 44 high with a line under it. The row of tabs is 44 too. Tabs are 28
  high, 12px in weight 510, with 6.4 between them. Round buttons 28, one every 34.
- Group bar 36 high, corner 8. Rows 44. Title 13px in weight 500.
- Centres in a row: checkbox at x 270, priority 294.5, status 368.5. The id
  starts at 310.7 and the title at 384.5. The avatar is 18 wide, centred on
  1420. The date ends at 1477.
- Pills 24 high, 12px, 4 apart, no wider than 290.
- Priority is three bars, 3 wide, 6, 9 and 12 high, 5 apart. Status is a 14px
  circle: dashed, open, half full, three quarters full, ticked or crossed.
- Bar for a selection: 45 high, fully round, 15 above the edge of the panel.
- Display options 300 wide with rows of 32. Filter menu 206 wide, and its values
  open on the left. The row of filters is centred on y 118.
- Board columns 340 wide and 8 apart, cards 321 wide with a corner of 8.
- Issue page: text column 821 wide, cards 318 wide. Title 24px in weight 600,
  text 15 on 24, lines of activity 12px and 29 apart, properties 36 apart.
- Inbox rows 56 high with 1 between them, avatars 32 with a small badge.
- New issue window 750 wide, 123 from the top, corner 20, title 18px.
- Phone, 393 wide: a large title, round buttons of 44, tabs 36 high, rows 48,
  and a floating bar at the bottom with a round button for a new issue.

Colours:

- Light: frame #f3f3f3, panel #fdfdfd, group bar #f5f5f5, edge #ebebeb.
- Dark: frame #070707, panel #0f0f0f, card #171717 with an edge of #242424.
- One indigo, #5e6ad2 live. It is on the main button, the tick and the ring.

Keys, live from the docs: C for a new issue, F filter, / search, X select, I
assign to me, Shift V display, Command B list or board, Command K commands, G
then I inbox. In the inbox: U read or unread, H snooze, Backspace delete. J, K,
S, A, P and L are the ones people know it for, and the pickers in the captures
print the last four.

Motion:

- Live: a highlight comes at once and fades out in 150ms, with
  cubic-bezier(0.25, 0.46, 0.45, 0.94). Quick changes take 100ms, normal ones
  250ms. The focus ring is 2px, 2px away.
- Ours: the selection bar rises in 150ms, the side panel slides in 200ms, the
  new issue window grows in 200ms, carets turn in 150ms. All of them stop for
  somebody who asked for less motion.

What ours changes:

- The main button is #5e6ad2. In the captures it is #6f79d5, and white text on
  that is under 4.5 to 1. Grey text, the edge of a checkbox and a switch that is
  off are darker too. The yellow ring of a started status stays as it is,
  because its name is always near it.
- F opens the filter menu and / searches the list. In the product / searches
  the whole workspace. Here Command K does that.
- Columns of the board have a button that hides them, in place of a menu.
- On a phone, hold a row for its menu. Select in it starts a selection, and then
  a tap adds a row. That is ours.
- Pills leave a row one by one when the list gets narrow, labels first.
- Left out: attachments, favourites, saved views, cycles, groups inside groups,
  sub-issues of sub-issues, everything with AI, and the pages for projects and
  views.

## GitHub, for `thread-issue-screen`

Read on 23 December 2026, signed out, on the issues of three busy public
repositories, in light and dark, at 1512 by 945 and at 390. Those numbers are
computed styles. What needs an account was measured on captures of the app from
a 1512 by 945 window: the pickers, the composer, editing, closing, sub-issue
menus and the page for a new issue.

What is on the screen:

- A grey bar with two rows: the name of the project with search and square
  buttons, then the tabs. The open tab has an orange line under it.
- A large title with the number in grey, a green pill, and small pills for
  sub-issues and linked pull requests.
- Comments are boxes on one vertical line. Labels, people, milestones, links and
  closing are single lines between them, each with a round mark.
- A column of settings on the right. Each heading has a gear and opens a picker.
- The composer sits under the line. Close has an arrow with three reasons.
- The list has a sidebar with five views and one query field that does all the
  filtering. The menus above the rows only write into that field.

Sizes at 1512 by 945:

- Bar 100 high. Controls of the first row from y 16 to 48, tabs from 60 to 92,
  the line from 98 to 100. Search from x 959 to 1222.
- Page 1280 wide with 24 at the sides. Text from x 140 to 1052, settings from
  1084 to 1364, 296 wide with their own 8 at the sides.
- Title 32 on 40 in weight 400. Pill 32 high from y 176. First box from 232.
- Box: corner 6, header 37.5 and a line, picture 24, text 14 on 21, padding 16.
  A box with one line of text and no reactions is 104 high.
- 16 between boxes. An event is 48 high. Its mark is 32 wide, 5 from the edge of
  the box, and the text starts at 45. The line is 2 wide, 20 from the edge.
  Closing has a filled mark and 16 more above it.
- Settings: a section with one line of text is 74 high. Headings 12px in weight
  600. Labels are 20 high with a corner of 10.
- Sub-issues: header 41, rows 33, text 66 from the edge.
- Bar that follows the page: 56 high, shown when the pill has gone.
- Markdown: paragraphs 16 apart, first and second heading 21 on 26.25 with a
  line under them, third heading 17.5, lists 28 in, code 11.9 on 17.25 in a grey
  box with 16 inside, table cells 34 high with 6 by 13 inside.
- Pickers 320 wide, corner 12, 4 under the heading. Menus corner 12, 8 inside,
  rows of 32.
- New issue: title field from y 193, 32 high. Editor from 266 to 759, from x 138
  to 1098. Settings from 1130.
- List: sidebar 256, query field from y 172, 32 high. Header of the box 48, rows
  65, or 67 with a type. Tick box at x 297, mark 325, title 351, 16px in weight 500.
- Phone: tabs lose their icons and the rest goes behind More. The button for a
  new issue is above the title, the title is 26 on 32.5, and people, labels and
  milestone show as three lines under it. Comment headers take two lines, 54.

Colours:

- Light: page #ffffff, bar and headers #f6f8fa, edges #d1d9e0, text #1f2328 and
  #59636e, link #0969da, green #1f883d, purple #8250df.
- Dark: page #0d1117, headers #151b23, bar and menus #010409, edges #3d444d,
  text #f0f6fc and #9198a1, link #4493f8, green #238636, purple #8957e5.
- A comment of your own has a blue header, #ddf4ff, and a blue edge.
- In dark a label is a tint of its colour with light text and an edge.

Keys. L, A, M, P and T open a picker, E edits, R quotes the selected text, C
makes an issue and / searches. J, K, X and Enter work in the list. Command Enter
sends. U goes back to the list, and that one is ours.

Motion:

- Menus and pickers fade in and drop 8px in 200ms on cubic-bezier(.33,1,.68,1).
  They close at once.
- Windows grow from half size while they fade in, 200ms.
- Tooltips 100ms, buttons change colour in 80ms, a tick wipes in over 80ms.
- The bar that follows the page has no motion.
- The way a sub-issue follows the pointer while you drag it is ours.

What ours changes:

- The edges of fields and tick boxes are #818b98 and #656c76, where the product
  has #d1d9e0 and #3d444d. Theirs are under 3 to 1.
- Text on a label turns white only at 4.5 to 1. The text of a type is darker.
- The markdown renderer is our own and small. It colours any code by the same
  few rules, and it shows HTML tags as text.
- Our icons are drawn on the kit's grid and scaled to fill 16px.
- Not here: the assistant, transfer to another repository, the history of edits,
  saved views, folding the sidebar, and pages for labels and milestones.

## Trello, for `wallpaper-board-screen`

Read live in December 2026, signed out, light and dark, at 1512 by 945: five public boards, a public template and the card window, the filter, the board menu and the folded list on one of them. The parts behind an account (the top bar, the inbox, the planner, the table, quick edit, the list menu and the board window) come from captures of the app. Nobody made an account.

### What is on the screen

- A white top bar with a grid button, the name, a wide search, Create, the bell, help and your picture.
- The board fills the rest. Its wallpaper goes edge to edge, under a dark glass bar and under the lists.
- The lists scroll sideways as a row, and each one scrolls its own cards. A list is as tall as its cards.
- A card shows, from the top: cover, label bars, title, badges, members. Parts it does not have take no room.
- A floating bar at the bottom opens the inbox, the planner and the board. The three can stand side by side.
- A card opens in a window with the card on the left and the comments on the right.

### Measurements, live

| Part | Value |
| --- | --- |
| Board bar | 56 high, `rgba(0,0,0,.24)`, title 16/32 at weight 653 |
| Buttons in the bar | 32 square, 36 apart, members 28 wide and 26 apart |
| List | 272 wide, 12 apart, corner 12, `#f1f2f4`, shadow `0 1px 1px` at .25 and `0 0 1px` at .31 |
| List title | 14/20 at weight 600, 20 from the side and 14 from the top |
| Card | 256 wide, 8 apart, corner 8, padding 8 by 12, 36 high with only a title |
| Label bar | 40 by 8, corner 4. With its name 16 high, 12/16 at weight 500 |
| Badge | 24 high, 12/20 |
| Folded list | 40 wide, with the title on its side |
| Button between two cards | 22 by 18 |
| Filter | 384 wide |
| Board menu | 354 wide, rows of 36 |
| Card window | 1080 wide, 48 from the top, columns of 620 and 460, header 56, title 24/32 |
| Checklist | bar 6 high, steps 36 apart |
| Bar under the card window | 48 high |

### Measurements, from captures

| Part | Value |
| --- | --- |
| Top bar | 48 high, search 780 by 32 from x 253, Create 68 wide |
| Bottom bar | 452 by 48, 15 from the bottom |
| Card window with a cover | header 121 high |
| Field for a new card | 56 high |
| Inbox | 324 wide |
| Planner | 402 wide, 70 for each hour |
| Table | header 33, rows 41 |
| List menu | 306 wide, rows 32 |
| Board window | 610 by 681, 216 from the top |

### Keys

Arrows or J and K go between cards, Enter opens, N adds one below, E is quick edit, L labels, M or A members, D dates, Space joins, C archives. Shift with an arrow moves the card, and the comma and the full stop move it to the next list. F opens the filter, Q shows only your cards, X clears the filter, the semicolon shows the label names, / searches, B is the board window, W the menu, Z undoes, Shift and Z does it again, ? lists them all.

### Motion

| What | Time | Seen |
| --- | --- | --- |
| Label bars grow into names | 450ms, ease-out open, ease-in close | live |
| What drops from a button | 150ms `cubic-bezier(.4,1,.6,1)`, 8 down and a fade | live |
| Card window | 250ms `cubic-bezier(.4,0,0,1)` from .95 | live |
| Bar under it | 250ms, slides in | live |
| Button between cards | 350ms in, 175ms out | live |
| Folding a list | no motion | live |
| Tilt of a dragged card | 4 degrees | in the live styles, not dragged there |
| Cards making room, 180ms | | ours |
| The card flying into the hole, 200ms | | ours |
| Speed of the scroll near an edge | | ours |
| New wallpaper fading in, 500ms | | ours |

### What ours changes

- The wallpapers are drawn in code. The product uses photos.
- Text and edges are darker where they fell under 4.5 to 1 or 3 to 1: the third grey is `#63666e`, the grey label is `#5d6065` in dark, edges are `#7d8088`, focus is `#357de8`, and the yellow due badge has `#292a2e` words.
- The lists always end above the bottom bar, so the last row of a list is never under it.
- A phone shows one pane at a time, and the lists snap. Hold a card for a quarter of a second to lift it. The app for phones was not studied.
- Every change can be undone with Z, and a failed save puts the card back and says why.
- Left out: add-ons, automations, sending email into the inbox, reminders, file uploads, templates, watching a card.

## monday.com, for `rainbow-projects-screen`

Studied in December 2026 for the board and its tabs. A board needs an account and we made none, so there are two sources. The colours, the type, the spacing, the corners and the times of the motion were read live from the public design system of the product, its style sheet and its component pages. The layout, the sizes and the menus were measured from 25 captures of the app at 1440 by 900. The help pages sit behind a check for bots, and we left them alone. A screen profile washed out the colours in the captures, so where the two differ the style sheet is right.

### What is on the screen

- A pale blue bar over the whole width, with the mark, a button for the plans and a row of icons. Under it a white sidebar, and a white page with one round corner at the start.
- The page has a large title with a star, a line of description, tabs, and a toolbar: New, Search, Person, Filter, Sort, Hide and a menu.
- Groups stand under each other. A group has a coloured title, a bar of the same colour down its start, a head with the column names, rows, a row to add one, and a summary.
- A status fills its whole cell with a flat colour. The cells touch, with a line of 1 between them, and that is most of the look. Nothing else on the page is loud.
- The summary has no head and no first cell. Under a status it is a stacked bar of the same colours, under a number the sum in 14 with the word sum in 12, under a timeline one pill for the whole span.
- Next to a date stands a small mark: an open ring, a ring that fills as the day comes near, a red mark when it is late, and a green tick with the date struck through when it is done.
- An item opens in a panel over the end of the page, with updates, a card of its values and a log.

### Sizes, at 1440 by 900

- Top bar 52. Sidebar 255. The page starts at x 267 with a corner of 16. Its content starts at 308 and the header ends at 1409.
- Title Poppins 32/40 at weight 500, centre at y 91. Description at 125. Tabs at 161 with an underline of 2 at 181. Toolbar 32 high from y 198.
- New is 76 wide with a second part of 27. Search starts at 435, Person at 528, Filter at 622, Sort at 725, Hide at 799.
- Group title Poppins 18/24, centre at y 283. Column heads from 304.5 to 340.5. Rows, the add row and the summary are 36 each. The head of the next group comes 69 under the summary.
- Columns: a bar of 6, a tick box, the name from 347 to 707.5 with a line at 642.5 before the bubble, Person 98, Status 140, Date 140, Numbers 140.
- After a scroll the header is 53 high, with the title in 24 beside the tabs. Everything under it moves up by 76.
- Label palette 200 wide with a padding of 24, options 152 by 32, 40 apart, and a small corner that points at the cell.
- Filter 800 by 435 with a list per column, chips of 146 by 31, 38 apart, each with its count.
- Kanban lanes 260 wide, 276 apart, with a head of 40 in the full colour. Cards 240, fields 140 by 34, settings 270.
- Gantt: a list of 416, a head of 65, group rows of 48, rows of 32, bars of 16. Timeline: a list of 231 and bars of 24.
- Charts: cards of 546, small ones of 264 by 199, heads of 50.
- Item panel 700 wide from y 51. Title at 114, tabs line at 175, composer from 196.
- Corners 4 on controls and cards, 8 on popups, 16 on the page. Text is Figtree 14/20 and 16/22.

### Colours

- Blue #0073ea, #0060b9 under the pointer, #cce5ff for what is picked. Text #323338 and #676879. Dark pages #181b34, dark popups #30324e.
- Labels: green #00c875, orange #fdab3d, red #df2f4a, blue #579bfc, sky #66ccff, purple #9d50dd, violet #784bd1, indigo #5559df, and twenty more.

### Keys

- Arrows go from cell to cell, Home and End along the row, with Command to the first and last row. Enter changes a cell, and a letter or a number types over it.
- Space opens the row, Shift Space selects it, Delete empties the cell. Command C and V copy a cell, Command Z takes back a change.
- Alt Shift and an arrow move a row, a group or a card. On a bar the arrows move it by a day, and with Shift they change its end. Shift F10 opens the menu. A slash searches, a question mark lists the keys.
- The arrows, Enter and typing over a cell are how such tables work. The rest of this list is our choice, and we did not check it against the product.

### Motion

- Read from the design system: 70, 100 and 150ms for small things, 250 and 400ms for large ones. In with (0, 0, 0.35, 1), out with (0.4, 0, 1, 1), and (0.4, 0, 0.2, 1) in between.
- Colour and press take 70ms and a pressed button shrinks to 95%. Popups take 100 in and 75 out. The chevron of a group turns in 100.
- The panel comes in over 250 and leaves in 150. The bar for selected rows rises in 200. These three are our choice from that scale, since we could not sample the app.
- With less motion asked for, nothing slides or shrinks.

### What ours changes

- White on green is 2.2 to 1, on orange 1.9, on blue 2.8 and on sky 1.8. The fills stay as they are and the text becomes a deep shade of the same colour, at 5.2 or more. White stays on red, purple, violet and indigo, which reach 4.5.
- Group titles and the pills of a timeline are a deeper shade of their colour. The edges of fields and tick boxes went from #c3c6d4 to #7f849a, to reach 3 to 1.
- The dark cells, the row of a collapsed group, the bar for selected rows and the rows behind a chart are our own design.
- So is the phone: names stay at the start while the table scrolls, a round button adds a row, and an item covers the page. Rows do not drag by touch, so the menu moves them.
- In the kanban a drag changes the label and not the order of the cards.
- Left out: subitems, files, formulas, automations, the filter with and and or, and boards inside boards.

## Asana, for `charcoal-timeline-screen`

Read in December 2026, signed out: the page about project views, a post about the first dependency lines, and the help articles about the timeline, about tasks and dependencies on it, about dependencies, and about the keys. The app needs an account and nobody made one, so its layout, sizes and colours come from captures of the app at 1512 by 945, and what happens on a drag from the short clips in the help articles.

### What is on the screen

- A charcoal top bar and sidebar hold a white page. The sidebar has three links, then Insights, Projects and Team, with a trial card at its foot.
- The page has a header with the project, its status and its people, a row of tabs, and a row of tools.
- The timeline has two rows of dates that stay on top, and a column of sections that stays at the start. Weekends are darker, and a thin line with a dot marks today.
- A section packs its bars into as few rows as it can. A name that does not fit stands beside its bar and counts as part of it, so nothing touches.
- A milestone is a diamond with its name beside it. A task with subtasks has a caret that opens them on a white sheet under the bar.
- A dependency is a line from the end of one bar to the start of the next. It is red when the second starts too early.
- Selecting a bar shows a blue edge, two grips and two dots to link from, and its dates stand in the row of weeks.
- Tasks with no date wait in a tray, and go on the timeline by a drag.
- A task opens in a pane at the end side, over the project. The list shows the same tasks in rows with fields.
- A status update has a colour, a title and a text. The page of all projects lists the latest one of each.

### Measurements, from captures

| Part | Value |
| --- | --- |
| Top bar | 48 high and a line, `#28272a`, search 540 wide from x 486, `#4c4b4e` |
| Sidebar | 240 wide and a line, links 32 apart, the open one a pill 216 wide |
| Header | icon 28 at x 265, title 20 at weight 500, tabs 14 at weight 500, ends at y 131 |
| Tools | y 132 to 187 |
| Section column | 240 wide from x 241 |
| Months and weeks | 24 and 23 high, days begin at y 237 |
| One day | 24 at Weeks, 40 at Days, about 6 at Months, 2 at Quarters |
| Row of bars | 40 apart, bar 34 high, 2 in at its start and 3 at its end, corner 4 |
| Bar of one day | 8 wide, the name beside it |
| Words on a bar | 12/14, two lines, the date beside a short bar 10/11 |
| Milestone | 16 square on its corner |
| Today | line 2 wide, dot 8 |
| Selected bar | edge 2, grips 10 wide |
| List | head 36, section 56, rows 36, columns 119 |
| Task pane | 701 wide, head 56, labels at 25 from its edge, values at 162, fields 500 wide in rows of 38 |
| Date window | 278 wide, days 36 by 28, circles 24 |
| Status card | strip 8 high, title 20/28, column 399 wide |
| Colours | days `#f1f1f3`, weekend `#e5e5e7`, trial button `#eeb562` |

### Keys

The product opens most of its keys with Tab and a letter: Tab and Q for a new task, Tab and M to take one. That takes Tab away from people who move by it, so ours are single letters: Q new task, / search, F filter, M take it, L link, T today, + and - zoom, Delete, ? for all of them. The arrows walk between bars, Alt with an arrow moves one a day, Shift and Alt change its end. Command and Enter completes, Command and Z undoes.

### Motion

The app was not seen running, so every time here is ours, and all of it is off with reduced motion.

| What | Time |
| --- | --- |
| What drops from a button | 120ms |
| Task pane slides in from the end side | 200ms `cubic-bezier(.2,.8,.3,1)` |
| A bar finds its row after a drag | 180ms, the same curve |
| A bar while its edge is dragged | 90ms |
| Caret turns | 150ms |

### What ours changes

- Zoom keeps the day under the pointer in its place. With the keys and buttons it keeps the picked bar, then today, then the middle.
- Dates that clash are said in words too: in the pane, in the list, on the overview and to a screen reader. The product shows the red line.
- Second words are `#58595c`, which holds 4.5 to 1 on weekend days too. Edges of fields are `#8b8c8f`. Off the critical path only the paint goes pale, never the words.
- A link that would make two tasks wait for each other is refused with a reason.
- Undo covers dates, links, moves, words and deleted tasks, and a failed save puts the bar back and says why.
- Dark mode was not studied. Ours keeps the colours of the bars and turns the days dark.
- A phone has no section column: the name of a section stands over its bars. A finger pans, and a held bar moves. The app for phones was not studied.
- Left out: the board and calendar tabs, custom fields, attachments, rules, forms, goals, file uploads, repeating tasks, bringing in a sheet, and baselines.

## Amie, for `pastel-calendar-screen`

The public pages at amie.so were read live in December 2026: the font, some
sizes and the times of the motion come from their styles. The app needs an
account, so its layout, sizes and colours were measured from captures of the
app at 1512 by 945, light and dark. The app itself was not used.

### On the screen

- A slim rail: the logo, the pages, search, a plus, and the person at the
  bottom.
- A column of todos: tabs for All, Inbox and each list with a count, a title
  with a Display menu, a field that takes a list and a time in the text, and
  the todos in groups that fold.
- The calendar: the way back as text (Calendar, month, week), the arrows, the
  calendars as overlapping dots with a count, Meet and Share. Under it the
  days, the whole days, and the hours.
- A bar that floats over the bottom of the hours. When todos are chosen,
  another bar takes its place with the count, Done, Schedule and their keys.
- The card of an event has rows for the title and note, guests, place, time
  and repeat, and a last row of small buttons: colour, calendar, private,
  reminder, busy, your answer and more.

### Measurements

| Part | Size |
| --- | --- |
| Rail | 68 wide |
| Todo column | 376 wide |
| Top bar | 48 tall |
| Row of days | 36 tall |
| Gutter with the hours | 71 wide |
| Day column at 1512 | 142.4 wide |
| One hour | 69.4 tall |
| Whole day rows | 24 apart, chips 21.5 tall |
| Block | 14 from the start of its day, 1.5 from the end, corners 6 |
| Coloured edge of a block | 3 wide, 4 from the start, words at 12 |
| Colours that peek out behind a block | 5.5 each |
| Words on a block | title 13 at 500, time and place 11 |
| Time line | 2 tall, with a mark of 3 by 11 on today, pale on other days |
| Bar at the bottom | 600 by 48, 11.5 from the side, 14 from the bottom, corners 12 |
| Bar for chosen todos | 470 by 54.5 |
| Card of an event | 470 wide, corners 12, in the bottom corner of the week |
| Menu for the view | 187 wide |
| Calendars | 277 wide |
| Search | 760 wide |
| Month | rows of 143.4, events 22 apart |

The page is #fafafa in light and #0f0f0f in dark, and weekends are one step
off it. A block is a pale tint with dark words of its own colour. In dark it is
a deep, grey version of the colour with pale words, never a bright fill. Only
the block you opened is solid.

### Keys

D, W, M and A change the view, T is today, the arrows go back and forward. E
makes an event, N a todo and Q goes to the bar. O opens the calendars, `/` the
search, `[` hides the todos and `?` lists the keys. D and H finish and schedule
the chosen todos. Alt with the arrows moves a block and Alt Shift changes its
length. N, D, H and the keys beside Duplicate, Copy and Delete are in the
captures. Moving a block with the keys is ours.

### Motion

Read live: moves of 150 and 200ms with `ease`, 200ms for a background, menus
that grow from 0.9, and a bar that slides up. Ours: menus grow from 0.95 in
150ms, the bars and the bottom sheet slide up in 150 to 250ms, a new week comes
in from its side in 200ms, the rows of whole days open in 200ms, and the card
glides 200ms when its block moves. With less motion on, all of it is still.

### What ours changes

- The card opens beside its block. When there is no room it goes under or over
  it. `cardPlace="corner"` puts it where the product has it.
- The bar reads plain words in the browser. In the product it is a chat with an
  assistant.
- Share lists free hours to copy. It makes no booking page.
- Moving one day of a repeat changes that one, and offers to change all.
- The list view, dragging in the month, and the phone are ours: three days, a
  bar with tabs at the bottom, and the card as a sheet. No capture of the
  phone app was used.
- Darker for contrast: the blue (#0b77bf), the red of today (#dd1f2c), the
  green button (#1d7f3e), grey words, and the edge of a checkbox (#757575). A
  solid block has dark words where the product has white.
- No name, logo, drawing or wording of the product.

## Notion, for `paper-docs-screen`

Studied in December 2026 for the page editor and what stands around it. Two sources. Four public pages that open without an account (basic blocks, checklists, toggles, lists) were measured live at 1512 by 945: type, padding and the height of each block. They showed in dark. After the fourth page the site asked to check for a person, and the study stopped there. The sidebar, the menus, the toolbar, the comments, the history, the search and the database were measured on captures of the app, 1920 wide and scaled to 1512. Code blocks, text colours, small text and any motion were not seen live.

### What is on the screen

- A warm grey sidebar with the workspace, a row of round buttons, and sections of pages: recents, favorites, teams, shared and private. Each page can hold pages. At the foot a wide pill and a round button float over the list.
- A white page with a bar of 44px that has the path on the left, and the last edit, faces, Share, comments, star and a menu on the right.
- A cover across the page, an icon that stands half on it, a large title, one thread about the whole page, then the blocks in a column.
- Everything is edited in place. Nothing says so until the pointer is there: a plus and a grip appear beside the block under it.
- A list of small lines at the right edge shows the headings. It opens into words under the pointer.

### Sizes, at 1512 by 945

- Sidebar 270 wide with a line of 1 at the end. Name of the workspace at 14/600, icon 20 at x 17. Pills 32 high from y 52. Rows 30 high, 31 apart, 8 from the edges, corners 6, text from x 46 at 14/500. Section names 12/500. The pill at the foot is 188 by 40.
- Cover 280 high from y 44. Icon 78 at x 539, 42 of it over the cover. Title 40/48 bold.
- Column 720 wide, text 708. With comments in the margin the column moves 129 towards the start and a card of 309 stands 11 beside it.
- Text 16/24 in a block of 40. Heading 1 is 30/39 in 79, heading 2 is 24/31 in 67, heading 3 is 20/26 in 58, all 600. A list row is 30 high, with 6 more before the first and after the last. Each step in is 32.
- A quote has a line of 3 and its text starts 33 in. A callout of one or two lines is 83 high. A divider takes 13.
- Block menu 265 wide, rows 29. List of blocks 324 wide, rows 33. Toolbar 192 wide in two rows of five. Link field 330. Page menu 257, 11 from the edge. Share 456. The history is a window 75 from the sides and 47 from the top, with a list of 274 at the end. Search is 1006 by 700, 83 from the top.
- Database: name 22 bold, header 37, rows 38, columns of 141 to 156. Lanes of a board 196 wide, 12 apart, cards 41 high and 48 apart.
- The type is the font of the device. Nothing is loaded.

### Keys

- Enter splits a line at the caret. Enter in an empty list item ends the list. Backspace at the start takes the style away first, and joins with the line above after that. Delete at the end joins with the next one.
- Tab and Shift Tab move a block in and out. Command Shift and an arrow move it up or down. Escape picks the whole block, the arrows go from block to block, and Shift picks more.
- Slash opens the list of blocks. Command with B, I, U, E, K and Shift S for the marks and links. Command Option with 0 to 8 turns a block into another. Command D copies it, Command Slash opens its menu, Command Enter ticks a to-do.
- Command A takes the line, a second time every block. Command K searches, Command Backslash closes the sidebar, Command Option N makes a page.
- Signs that turn into something: #, ##, ###, -, 1., [], >, a quote mark, three backticks, three hyphens, and the Markdown signs for marks inside a line.

### Motion

Nothing here was timed in the product, so all of it is ours and it is short. Colours under the pointer take 100ms, tools that appear take 150ms, and the arrow of a page that opens takes 200ms. Popovers and dialogs use the kit's own. A block that is dragged follows the pointer, and a blue line of 4px shows where it lands. Someone who asked for less motion gets no turning or sliding.

### How ours is built

- A page is a flat list of blocks with an id, a type, a depth and spans of text with marks. What belongs to a toggle or a list item is what follows it with a greater depth. A move or a copy is then a cut out of one list.
- One editable element holds the title and all blocks, so a selection can run over several. Each line has one element with the id of its block.
- The browser writes plain letters itself. The line is read back, compared with the model and kept as one change. Everything else is stopped before the browser does it and done in the model, then the line is drawn and the caret is put back.
- During a composition nothing is drawn. The result is read once it ends. When the composition starts over several selected lines, the model joins them first.
- One history for words, blocks, tables and databases, 200 steps. Letters typed without a pause of half a second are one step. A sign that turned into something is a step of its own, so one undo gives the sign back.
- With 600 blocks a letter takes about 1ms of script and shows in the next frame or the one after.

### What ours changes

- No AI, no mail, calendar, forms, trial or teamspace settings. The buttons for them are not drawn. The second round button at the foot is the trash.
- Greys for small text, the hints and the text colours are darker than the product's, for 4.5 to 1 on white and on their own backgrounds. The edge of a checkbox and a switch that is off are darker too, for 3 to 1.
- Search dims the page behind it. In the product the page stays as it is.
- A failed save keeps the words and says so in the bar, with a button to try again. What the product does there was not seen.
- The product has an app of its own on a phone, which was not studied. Ours is the same page with the sidebar in a sheet, menus that fit the width, and the tools in one row above the keyboard.
- All covers are drawings of ours, eight in the file and one in the demo.

## Attio, for `record-crm-screen`

Read in December 2026. The app is behind an account, so the layout, the sizes
and the colours come from captures of the app, 30 of them, 1920 wide and
measured at 1512 by 945. They show two versions of the app. The sidebar, the
bars, the board and the record page follow the newest one. The content of the
companies table follows an older one, where the bars and rows stand about 1px
lower. The home page and the help pages were read live. No account was used.

### What is on the screen

- Sidebar: 275px with its line. A top bar of 49px with the workspace in 16px
  600, a search button 30px high, pages every 29px, records every 30px with a
  coloured tile of 14px.
- Three bars of 49px each over the table. First the kind of record, then the
  view button (30px) and the blue button (28px, corners of 8), then the chips
  for the sort and the filters (28px).
- Table: a header of 39px and rows of 36px. The first column is 250px wide and
  stays in place. The next ones are 288, 180, 180 and 215px. A type icon stands
  before each name, a violet star after the name of a column that was filled in
  by lookup, a lock and a bolt after one that comes from the mail.
- A checkbox at 299, the mark of the company at 327, its name at 349 with a thin
  line under it. Tags are 20 to 22px high with corners of 7px and run out of
  the cell on the right. The footer has a count and a calculation per column.
- View menu: 264px, a search of 38px, rows of 31px. Column menu: rows of 31px.
  Filter chip: name, test, value and a button in one frame, with 1px lines.
- Board: columns of 267px, 8px apart, a dot of 12px, cards of 248px with
  corners of 12px and rows every 34px. A folded column is 51px wide.
- Record: highlight cards 85px high, three across, 8.5px apart, corners of
  12px. Tabs in a bar of 45px with a line of 1px under the open one. Values
  every 34px in a column of 368px.
- New record: 806px wide, 134px from the top, a header of 41px and a foot of
  45px, with no shade behind it. New email: the same place, 629px high.

### Colours and type

- Blue `#266df0`, text `#242629`, sidebar `#fbfbfb`, lines `#eeeff1`, the tint
  of a filled in cell `#fafafe`. A row under the pointer is `#f6f6f7`, and
  `#f1f0f5` where it is tinted.
- Behind the tags: lime `#f0f6d0`, amber `#f9edd1`, yellow `#f8f1ca`, peach
  `#f8ebe7`, red `#f9e8ec`, lilac `#f0e4f6`, violet `#f1edfc`, blue `#e7eefe`,
  cyan `#def3fc`, green `#e4f9e7`, pink `#f8e7ef`, grey `#f1f0f7`.
- Dots of the connection: `#12c584`, `#00bce7`, `#f37613`, `#ff574e`, and
  `#a4a4a6` for none.
- Inter at 14px on 20 in 500, 0.14px tighter. Small words are 12px on 16.

### Keys

- From captures of its list of shortcuts: Command and K for quick actions, / to
  search, N note, T task, C email, G and then T, N, P, C or E for a page,
  Command and . for the sidebar, Option with left and right for the tabs, and
  the arrows from cell to cell.
- Ours: G and then D, Option and Shift with an arrow in a column header, Option
  with an arrow on a deal, J and K on a record, ? for the list, and letters that
  replace the value of a cell.

### Motion

- Read live from the board on the home page: a held card grows to 1.05 and
  turns 4 degrees the other way round the clock in about 260ms, after a rise of
  12px, while its shadow grows. On release it goes home first, and then turns
  back in about 300ms.
- Ours: the card goes home in 220ms and turns back in 200ms at the same time.
  Windows rise 14 to 18px in 200ms, a bar fades in over 160ms, and a hover comes
  at once and leaves in 150ms. With less motion asked for, none of it moves.

### What ours changes

- Details stand on the right of a record, as in the older version. The newest
  one has them on the left.
- Darker than the app: the edges of checkboxes `#8c8e94`, the second and third
  grey `#5c5e63` and `#6c6e74`, and the orange tile `#e06a0c`.
- Dark mode and the phone are ours. On a phone the table is a list, the details
  are a tab, and a card is held for a moment before it moves.
- Left out: the assistant and everything it fills in, lists, sequences,
  workflows, calls, files, the trial, inviting people, making a new field or
  a new tag, and templates for emails.
- The companies, people and marks are made up and drawn in code.

## Slack, for `plum-chat-screen`

Read in December 2026. The app is behind an account, so the layout, the sizes
and the colours come from captures of the app, 25 of them, measured at 1512 by
945. A pixel either way is possible. The shortcuts and the marks for writing
were read live from the public help pages, and the way a message comes in from
a film of the app. No account was used.

### What is on the screen

- A plum frame around everything. The top bar is 40px high, the rail 70px
  wide. The list and the conversation share one panel that ends 4px from the
  right and the bottom, with corners of 6 to 8px.
- Top bar: back at 328, forward at 361, recent at 393, all to the centre. The
  search runs from 415 to 1094 and is 28px high. Help is at 1490.
- Rail: the company on 36px, then a place every 68px with a tile of 36px and a
  bold 11px label. Create and the person sit at the foot in circles of 36px.
- List: 344px wide, from 70 to 414. White at 12 percent over the frame. The
  company is 18px in weight 900. Rows are 28px high, 8px from each side, with
  corners of 6px. The open row is pale pink with plum text.
- Direct messages, activity and saved messages take the place of the list and
  are 545px wide. Their rows show who, the first two lines and how long ago.
- Header: 87px with its tabs. Name 18px in 900. Buttons 28px with corners of 8.
  Tabs 13px bold with a line of 2px under the open one.
- Messages: 20px of padding, a face of 36px at 435, words from 479. Name 15px
  in 900, time 12px, words 15 on 22. Messages by one person close together
  stand under one name, and their time shows on hover.
- A day is a pill of 28px on a hairline. The unread line is red with the word
  New at its end. Reactions are pills of 25px, 44px wide with one digit. A file
  card is 425px wide with corners of 12px.
- Composer: from 435 to 1492, 118px high, 24px over the bottom. A bar of 38px
  with the formatting, the text, and a row with attach, format, emoji and
  mention. Send is a green pair of 28px, with the times to send later in its
  arrow.
- Thread: a pane of 430px on the right with 16px of padding, and a box that
  sends the answer to the channel too. The profile stands in the same pane.
- Emoji picker: 362px with nine in a row, a row of kinds over the search.
  Message menu: 301px with rows of 28px. Channel details: 580 by 803. New
  channel: 520px. Preferences: 800px. Search: a panel over the search field,
  from 406 to 1132. Results: a column of 1000px.

### Colours and type

- Green `#007a5a`, links `#1264a3`, text `#1d1c1d`, red `#e01e5a`. The frame
  runs from `#4d0c4b` to `#41023d`. The open row is `#f9edff` with `#39063a`.
- A message being changed stands on `#fef1dc`, a saved one on `#e8f6fc`, a call
  that is on on `#e1fff4`.
- Dark: page `#1a1d21`, composer `#222529`, text `#d1d2d3`, frame `#3e1144` to
  `#250626`, open row `#7d3985`.
- Lato at 15px in 400, 700 and 900. Three lines set in the free Lato are 0.6 to
  0.9 percent narrower than in the captures, about 6px on 970.

### Keys

- On a message: E edit, T or right arrow thread, F forward, P pin, A save for
  later, U mark unread, R react, L copy the link, Delete.
- Command and K search, . closes the pane, / lists the shortcuts, Shift H a
  call, Shift Y a status. Option with up and down goes to the conversation
  before and after, with Shift to the next unread one. F6 moves between the
  parts. Escape marks the conversation as read, with Shift all of them.
- Writing: Command B, I and U, Shift X struck, Shift U link, Shift 9 quote,
  Shift C code, Option Shift C a block, Shift 7 and 8 lists. Shift Enter is a
  new line. Up in an empty box changes the last message.

### Motion

- Seen in the film: a new message slides up and the list with it, in about
  420ms.
- Not seen, so the times are ours: a new row grows in 280ms, the pane comes in
  in 200ms. All of it stops for someone who asked for less motion.

### What ours changes

- The words, the people, the drawings and the names. No feature keeps the name
  the product gave it. A call is a call.
- The phone is ours: one page at a time, bars at the foot, a sheet when a
  message is held, buttons of 40px and more, and Enter as a new line.
- A send that fails stays in the list with why, Try again and Delete.
- Five frames beside plum, and a bell on a muted channel where the product only
  dims it, so its name can be read.
- Left out: apps, shared documents, lists, workflows, voice and video clips,
  custom emoji and skin tones, and more than one company in the rail.

## Superhuman Mail, for `orchid-mail-screen`

The app is behind an account, so its layout, sizes and colours come from 27
captures of the app, 1920 wide pictures of a window of 1512 by 945. The scale
is 1.27, and the numbers here are in the pixels of the window. On 23 December
2026 we read three public pages signed out: the product page, the film on it,
and the help page on an empty inbox. Nobody used the app itself.

What is on the screen:

- A rail of 40px with the mark and a pill of two icons, a list that fills the
  middle, and a warm grey column of 365px. No toolbar and no boxes.
- One line for each conversation: dot, sender, subject, grey preview, date.
  The current row gets a pale lilac fill, a 4px bar and three icons where its
  date was.
- Tabs above the list, each with its count. They split the inbox.
- The column says who opened your mail. In a conversation it says who wrote,
  in a search it lists the words you can use.
- Every command opens one dark window in a mono font, with a large line to
  type in. Reminders, labels and folders use the same window.

Measurements:

- Rail 40 with a line of #dedfdc, circle 28 at y 42, pill 30 by 58 at y 81.
- Header 78 high, its centre at y 43. Tabs start at x 106 with 30 between
  them, 16px, their counts 13px. Compose and search at x 1073 and 1104.
- Rows 36, the first at y 78, from x 46 to 1141, corner 4. Sender at x 106,
  subject at 332, 18 to the preview, the date ends at 1113. Text is 12px.
- A new day adds a line of 48. Dot 7px at x 93, checkbox 14px at x 63.
  Label chips are 16 high in 10.5px bold.
- Column from x 1147, text from 1182, title 16px, footer centre at y 923.
- Conversation 708 wide from x 378. Title 20.5px at y 41, summary at y 71,
  first card at y 99, text 14px on 24.
- New message card at y 76. To, Cc and Bcc are 32 apart, subject at y 203,
  Send at y 727, end at y 756.
- Dark window 679 wide at y 276, corner 10, #1e1f1c. Line to type in 18.4px,
  rows 52, notes 12.2px. The page behind it is not dimmed.
- Notice 350 by 48, 28 from the bottom, 4px bar at its start. Bar with keys
  32 high, from #f4e5ea to #e7e9fa. Folders 453 wide with rows of 36.
- Light: page #ffffff, column #fcfaf6, current row #f6f4fd, bar #6f4bb3.
- Dark: page #2a2827, column #1e1c1a, line #43413f, current row #474544, bar
  #bba0f0.
- Type: Instrument Sans at weight 440 and -0.013em, Fira Code at 350 for the
  windows. A body line of 622px is 623 in ours, a preview of 492 is 486.

Keys: J and K move, Enter opens, E done, Shift E back to the inbox, H remind,
S star, U unread, X select, Shift J and Shift K select more, L label, V move,
M mute, # trash, ! spam, Z undo, C new, R answer, Enter answer all, F forward,
/ search, ? all keys, Cmd K commands, G and a letter for a folder. While
writing: Cmd Enter sends, Cmd Shift Enter sends and marks done, Cmd Shift L
sends later, Cmd ; adds a snippet.

Motion, from the film at 15 pictures a second:

- A finished row slides to the end and fades in about 270ms. The rows below
  start to close the gap about 130ms later and settle by 600ms.
- Buttons on the product page change colour in 200ms, ease-in-out.
- Ours: 260ms for the row, and 320ms for the rows below after a wait of 70ms.
  Undo brings it back in 300ms. Windows open in 120ms and close in 80ms. The
  drawing rises in 1500ms, hills before the flower. These times are ours.
  Nothing moves with reduced motion.

What ours changes:

- Darker for contrast: the unread dot #3d97cf, the star dot #c08a00, links
  #2a709f, the draft green #0f7a60, the grey text #6a6866 and the hint in the
  windows.
- Left and Right change the tab. The product uses Tab, which we leave to the
  browser. 1 to 9 pick a ready answer.
- No capture shows several selected rows, a dark conversation, an empty inbox
  or a phone, so those are ours. So are the settings and the card of a message
  that goes out later.
- The drawing is an orchid over a lake with four palettes: until 9, until 16,
  until 21, and night.
- Phone: three lines for each conversation, a round button to write, tools at
  the bottom. A swipe to the end marks done, one to the start sets a reminder.
- Left out: questions to an AI, the calendar beside the mail, comments from a
  team, themes, automatic archive and delete forever.

## Intercom, for `linen-support-screen`

The inbox of a help desk, where a support team spends its day. The screen was
measured from captures of the app at 1920 wide, which is 1512 css px. The inbox
itself needs an account, so it was not seen live. The public help desk page
(https://www.intercom.com/helpdesk) and the help articles were read live in
December 2026, for the motion, the shortcuts and the dark colours.

### What is on the screen

- A warm frame with a narrow bar of apps at the start, then four white panels
  with a gap between them: the inboxes, the list, the conversation, the details.
- Inboxes: search, your own inbox, mentions, all, unassigned, a dashboard, then
  groups that fold up for teams, teammates and saved views, each with a count.
- List: a status menu and a sort menu as small pills, rows with a face, a name,
  one or two lines of the last message, the time, and the time left to answer.
  Ticked rows bring up a bar with what can be done to all of them.
- Conversation: customer in grey at the start, answers in blue at the end, notes
  in yellow, and events as one small centred line. The write box floats at the
  bottom and turns yellow for a note. A line over it says who else is writing.
- Details: two tabs. The first has the assignee and team, then fold up groups
  for attributes, links, customer data, notes, and recent conversations. The
  second answers questions about the conversation, with its sources.
- The same list as a table, where the open conversation slides over the end.

### Sizes at 1512 by 945

- Frame: bar 44, inboxes 236, list 369, conversation 495, details 335, gaps of
  8 between them, 8 at the end and the bottom. Panel corners 16.
- Panel header 64 with a line under it. Header buttons are 32 round, 36 apart.
- Inbox rows 32 high, 36 apart, corner 8. A group title takes 44.
- List rows 64 and a 1px line, 86 with a third line. Faces 24. Pills 24 high.
- Bubbles: corner 12, padding 12 and 16, at most five sixths of the width. 4
  between two of one person, 16 between two people.
- Write box 463 by 156, corner 16. The send pill is 92 by 32, its menu 285 wide.
- Command and macro windows 640 by 400. Rows 44 and 52. The macro list is half.
- Details: tabs with a 2px line under the open one, rows 31, attribute rows 32
  with a label column of 128, group titles 45.
- Table: rows 66. The conversation over it is 755 wide.
- Type is Inter. Panel titles 20 at 600, messages 14 on 18, names 14 at 600 when
  unread and 400 in grey when read, previews 13, inbox rows 13 at 600.

### Colours

- Light: frame #eeeeea, inboxes and list #fafbf8, conversation and details
  white, customer #f7f7f6, answer #d9e7fe, note #fcebb0, orange line #d5500f.
- Dark, from the pictures in the help articles: frame #0d0d0d, panels #1d1c1c
  and #1f1f1e, menus #272626, hover #313030.

### Keys

R answers, N writes a note, \ opens the macros, Z snoozes, A assigns, Shift A
moves it to a team, P priority, Shift T tags, X ticks, J and K move, / searches,
Command K opens the command window. In the write box Command Enter sends and
Command Shift Enter sends and closes. Most are the keys in the help articles.
The question mark, undo and the ones for folding panels are ours.

### Motion

- Measured on the public page: 150ms and 300ms on cubic-bezier(0.4, 0, 0.2, 1),
  400ms on cubic-bezier(0.165, 0.84, 0.44, 1). In its film a sent message slides
  up and fades in over about 270ms, and a draft fades in over about 200ms.
- Ours, on the same curves: a row leaves the list in 260ms, a panel slides over
  in 260ms, a notice comes in 220ms, the bars of the dashboard grow in 420ms.

### What ours changes

- Orange text is darker (#b0420b), and so are the greys (#5f5f5c, #696966), the
  gold star (#b97700) and the edges of controls (#8a8a86), to pass contrast.
- The dashboard is ours. Only the look of its cards and bars comes from their
  reports page.
- Priority and tags have a button in the header, macros show what they do before
  they are used, sending can snooze to a date, and everything can be undone.
- An answer that could not be sent goes back in the write box.
- The phone, with one panel at a time, was not in the captures. It is ours, and
  so are the dark details, where the help articles show no picture.
- Their names for the assistant and its first answers are plain words here.

## Dropbox, for `stone-files-screen`

Read in December 2026. We made no account, so the files page itself was never open live. Colours, type, corners and motion are from the public pages, signed out. Keys are from the public help page. Layout and sizes are from captures of the app, measured at 1512 by 945.

### What is on the screen

- A narrow rail: Home, Folders, Activity with a count, More, and at the bottom the desktop app, help, the sidebar switch and the account.
- A sidebar: the team and how many are in it, five places, Quick access with Starred and groups people make, then a storage card and a black Get started card.
- A top bar: a black New button, a wide search and Invite members. Inside a folder the search holds a chip for that folder.
- The first page: a title with a settings mark, buttons, faces, a row of suggested cards, pills for Recents and Starred, the order, then tiles.
- A folder shows a stack of up to three of its files. An empty one, or one person's own, is a pale blue folder.
- A file opens on a page of its own: a header with a path, menus, back and next, zoom, faces, comments, download, link and a black Share. A video has a bar under it and comments that carry a time.
- Uploads run in a black tray at the bottom with a coloured band: blue while it sends, green when it is through, red when one failed.

### Measurements

| Part | Size in px |
| --- | --- |
| Rail | 71 wide and a line. Tiles 40, 77 apart, the first at y 79 |
| Sidebar | 227 wide and a line. Rows 36, the first at y 79 |
| Storage and Get started cards | 204 wide, at y 812 and 882 |
| Content | x 340 to 1472, so 1132 wide |
| New | 89 by 32 at y 15 |
| Search | 840 by 40 at x 445 |
| Title on the first page | 22 type, centre at y 101 |
| Buttons under the bar | 32 high, corners about 9 |
| Suggested cards | 300 by 71, gap 24, corners 12 |
| Pills | 31 high at y 305 |
| Order line | y 390, tiles start at y 411 |
| In a folder | path at y 89, title 121, pills 181, line 262, tiles 283 |
| Tiles | square, 22.5% of the content (255), gap 16, label 72 high |
| Tiles beside a panel | three in a row, 31.9% each |
| Folder drawing | 112 by 91 |
| List | rows 48 under a line at y 272 |
| File menu | 246 wide, rows 34 |
| New menu | black, 300 wide |
| Share window | 500 wide, top at y 102 |
| Move window | 600 wide, rows 57 |
| Upload tray | 442 wide, 25 from the end, corners 16, rows 59, band 56 |
| File page | header 131 and a line, panel 329, video bar 64 under a line of 3 |
| Activity | x 60 to 460, y 234 to 940 |
| Deleted rows | 57 |

At the last measurement ours was within about 3px of these on the main view.

Type sizes are 20, 16, 14, 12 and 10. Corners are 4, 6, 8, 12, 16 and 24. Text is `#1e1919`, the blue is `#0061fe`, the stone is `#f7f5f2`, and folders are `#a0c4ff`. Newer captures have a cool grey, `#f6f5f8`, where the older ones and the public pages have stone. We kept the stone.

### Keys

- From its help page: up and down move, Enter opens, `/` searches, `?` lists the keys, Shift and click picks a range, Cmd or Ctrl and click adds one.
- Ours: left and right in tiles, Space picks, typing a name goes to it, F2 renames, Delete, Cmd A, Cmd Z, Cmd up for the folder above, Shift F10 for the menu.
- Ours on a file: left and right for the next one, plus and minus for the size, Space plays, C for the comments, Esc closes.

### Motion

- Its public pages use 100, 200, 300, 400 and 500ms. Things come in on `(0, 0, 0.4, 1)`, go out on `(0.5, 0, 1, 1)` and change place in 200ms on `(0.8, 0, 0.2, 1)`.
- Ours uses those times: 100ms for a colour, 200ms for a message and 300ms for the panel and the tray. Which time goes with which part is our choice, since we never saw the app move.
- The drag box, the pile under the pointer and the scroll at the edges are ours. With less motion asked for, nothing slides.

### What ours changes

- Second text, field lines and the boxes to tick are darker, to reach 4.5:1 for text and 3:1 for controls. The line around the search is the one you notice.
- The fonts are Public Sans and Mona Sans, set a little wide. Its own two are not free.
- Dark mode and the phone layout are ours.
- Deleted files come before File requests in the sidebar, because the second is a page of your app.
- Undo, moving by drag into the path and into Quick access, and the page of what is shared are built as we think they should work.
- Left out: a choice of format for a new document, bringing files in from other services, signing, a transcript, sound and quality for a video, tabs on the deleted files, and a QR code for a link.

## Mixpanel, for `violet-analytics-screen`

Measured in December 2026 from captures of the app in light, most of them from a
1512 by 945 window, and from the pictures in its public help pages. The app
needs an account, so nobody opened it and nothing inside it was seen live. The
public home page and the help pages were read live, signed out. A number below
comes from captures unless it says live.

What is on the screen:

- A grey sidebar: the project, one filled button to create, search, home, data,
  reports, then the boards in groups. A yellow button for a bigger plan at the
  bottom.
- A report: its path and name in the header, then a chart in the middle, a table
  under it and the question on the right.
- The question is a stack of cards. Each metric has a letter, its events, how it
  is counted and what it counts. Filter and breakdown follow.
- A row of small tabs over the cards picks the kind: numbers, funnel, flows or
  retention.
- Date chips from today to 12 months, exclude and compare, then the unit and the
  type of chart.
- The table turns lines on and off. Cells of the first columns span their rows.
- Numbers under the chart mark a day that has notes.
- A board: a large title, its own date chips, and cards on 12 columns.
- Home: a greeting, what changed lately, a few numbers and the boards.

Sizes at 1512 by 945:

- Sidebar 250 wide with its 1px edge. The button to create is 233 by 32, from y
  68.5. Items are 32 high, their centres at y 125, 158, 189, 222, 254, 285 and
  317. A line at y 344. Boards are 38 high. The yellow button is 30 high.
- Header 60 high and a line. Path 13px. Save is 95 by 32.
- Row of chips from y 93 to 125, the chips from x 282 to 759.
- Legend centred on y 157. Plot from x 320 to 1140, grid lines from y 174.5 to
  477, dates centred on y 490.
- The switch between chart and table is 100 by 32, in the middle of the line at
  y 544.
- Table heading 41 high, rows 35 to 37.
- Question panel 330 wide. Tabs from y 61 to 100, kinds from y 100 to 146. Cards
  297 wide with a corner of 10. The card that adds one is 42 high.
- Board: chips centred on y 86, title 30px at y 152, cards from y 221.
- Home: greeting 27px at y 72, recent cards from y 170 to 278, the card with
  numbers from y 358 to 627.
- Funnel: plot from x 325 to 1145. Retention: rows 34 high, columns 91 wide.

Colours:

- Page #ffffff, sidebar #f5f5f5, one violet for buttons, tabs and picked rows,
  about #4c42e0, and a pale violet under what is open.
- Its lines are violet, coral, mint, yellow, plum and light blue. The mint and
  the yellow are faint on white, so ours are another set.

Keys: the captures print Command K for search. Ours: Command S saves, Command Z
and Shift Command Z step through the changes, 1, 2 and 3 show both, the chart
or the table, the arrows move along a chart, Enter opens a point, and a question mark
lists them.

Motion:

- Live, on the home page: parts rise in over 400ms, a tab fills over 10s, and
  a shimmer takes 2200ms. A drawing of a chart there has a tooltip card with a
  coloured rule. The motion inside the app was not seen.
- Ours: a line is revealed from its start, bars grow over 360ms, a changed
  number moves over 300ms, a waiting card breathes over 1.6s. All of it stops
  for someone who asked for less motion.

What ours changes:

- Eight colours that stay apart for people who are colour blind, any two of
  them, checked in light and dark. A ninth line starts again with dashes.
- Greys of small text and edges of fields are darker, for 4.5 to 1 and 3 to 1.
- One axis, where the product can draw a second one on the right.
- Three kinds, without flows. No cohorts, replays, or renaming of events.
- Shorter words in sentence case. Names stands where the product has a word of
  its own.
- DM Sans for text and Fira Code for numbers, the closest free fonts we found.
- The dark mode, the phone layout and the steps where something fails.

## Airtable, for `apricot-table-screen`

Studied in December 2026 at 1512 by 945, in light mode.

Read live and signed out, two shared views of its product catalog template: [the grid](https://airtable.com/embed/appB0Khlz9d6BxNhE/shrTHcv4TBVCre6mh) and [the newer grid](https://airtable.com/appsQoKT7RqbTqpo4/shrIskMolKg0VdpbD). They have the grid, the cells, the panels for hide, filter, group, sort and row height, the cards and the open record without comments.

The signed in app needs an account, so its rail, tinted table tabs, views sidebar and record window with comments come from captures of the app. Editing, pasting and filling were never run live. How they behave here comes from what spreadsheets do.

### What is on the screen

- A rail with the mark, help, notes and the account.
- A top bar with the base, its four pages, the plan, launch, copy link and share.
- Table tabs in a tint of the base's colour, then a toolbar for the open view.
- A sidebar that makes, finds and lists views.
- The grid: row number, a tick and an expand button on hover, a first column that stays, a summary bar, and a pill that adds.
- The record window, with the fields on the left and the comments or history on the right.

### Measurements

Sizes in CSS pixels.

| Part | Size |
| --- | --- |
| Type | The device's font, 13. Base name 17 bold |
| Rail | 56 wide |
| Top bar | 56 tall, base tile 32 square, share button 30 tall |
| Table tabs | 32 tall, from 56 to 88 |
| Toolbar | 48 tall |
| Views sidebar | 280 wide, items 32 tall |
| Grid | starts at 336, gutter 84, columns 180, header 32 or 55 when names wrap |
| Rows | 32, 56, 88 or 128 |
| Cells | text 7 from the edge, pills 22 tall with 10 inside, thumbnails 7 shorter than the row |
| Selected cell | 2 pixel ring, range `#f1f6ff` |
| Summary bar | 30 tall |
| Group | header 48, gap of 8 under it, caption 9 in capitals, value 15 |
| Add pill | 36 tall |
| Panels | 4 under the button. Hide 320, filter 590, sort 452, group 280, row height 240 |
| Record window | 1104 by 849. Fields 800, comments 304, header 48, controls 32 with 56 between them |
| Kanban | stacks 290 wide, header 61, cards 255 |
| Gallery | cards 284 wide, gap 16, cover 182 |

Colours: ink `#1d1f25`, second ink `#616670`, blue `#166ee1`, tint `#ffece3`, share `#ffe0cc`, lines `#dde1e3`, canvas `#f6f8fc`. A tool that is on turns blue for hide `#c4ecff`, green for filter `#cff5d1`, purple for group `#e0dafd` and orange for sort `#ffe0cc`. The columns it reads get a lighter tint of the same colour.

### Keys in ours

- Arrows move, with command to the edge, with shift to select more. Tab and shift tab move sideways.
- Typing replaces the cell. Enter or F2 edits it, Escape gives up. Delete clears.
- Space opens the record. Command shift comma and period go to the previous and next one.
- Command C, X, V, D, Z and F copy, cut, paste, fill down, undo and find. Shift enter adds a record below.
- Option down opens the menu of the column. Option left and right move a card to another stack.

### Motion

- Live, the panels open at once and the sidebar has no animation. The dark layer behind an open record fades for 200ms, ease in and out.
- Ours uses the kit's times: 180ms for menus and panels, 260ms for the record window. The arrow of a group turns in 150ms, which is our choice. Someone who asked for less motion gets none.

### What ours changes

- Darker greys on small captions, and darker edges on ticks and switches, to reach the contrast a reader needs.
- Views save by themselves. There is no locked or personal view.
- Undo has a list you can open, and deleting a record, a view or a table can be undone.
- Kanban cards also move with the keyboard, and with a long press on touch.
- Dark is our own design.
- The phone is our own design too. The live page only squeezes the desktop one. Views move into a menu, a record fills the screen, and adding a record opens it, because a phone has no keys to type into a cell with.
- Left out: formulas, lookups, automations, forms, interfaces, the AI fields, synced tables, and the calendar, timeline and list views.

## Shopify, for `counter-orders-screen`

Measured in December 2026 on captures of the app, light, from a 1512 by 945
window. The admin needs an account, so nobody opened it. Its design system
publishes a token package and a stylesheet, and both were read for the colours,
the corners and the times. The help centre asked for a check that we did not
solve, so the keyboard shortcuts of the product are not confirmed. The list
joins the page of spring 2026 with the row of tabs from the shipping labels
page of the same version.

What is on the screen:

- A black bar with the search in the middle. When something is not saved, the
  same box says so and has Discard and Save.
- A grey sidebar, and a grey page with white cards on it.
- The list: a row of numbers for today with small lines, then one card with the
  saved views, the head and the orders. One order is one line.
- Colour marks only what still needs work. Unfulfilled is yellow, money that is
  owed is orange, and everything done is grey.
- An order: what has to be sent, what was sent, what was taken off, the bill and
  the timeline. Notes, channel, customer and tags are beside them.
- Refund, edit and create are pages with the same two columns, not windows.

Sizes at 1512 by 945:

- Top bar 56 high, #0a0a0a. The page under it has round corners of 12. Search
  from x 436 to 1076, 36 high, #232323. Avatar 28, corner 8.
- Sidebar 240 wide, #ebebeb. Items 208 by 28 from x 10, the current one #fafafa.
- List from x 256 to 1496. Title 18px in weight 620. Buttons 28 high.
- Numbers from y 111 to 180. The first cell is 127 wide, the lines are 75 by 20.
- Table card from y 196, corner 12. Tabs row 44, head 36 in #f7f7f7, rows 33.
  Text 12px in weight 450, the head and the badges 550, the number 650.
- Badges 20 high, corner 8, 8 of space at each side.
- Order: 966 wide in the middle. Main cards 651, side cards 291, 19.5 between
  them. Cards start at y 145, 16 apart, with 16 inside.
- Heading chip of a card 28 high. Box for the delivery 49. An item row is 66 with
  a picture of 40. Rows of the bill are 28 apart, the detail 148 from the start.
- Refund, edit and create: columns of 634 and 316, 16 apart. A number field is
  79 by 32, on the refund 120 with the most it can be at its end.
- Windows 620 wide, corner 16, a grey head of 52 and a foot of 60. Menus have a
  corner of 12 and items 28 high.
- Inter comes closest to its font: 13px in weight 450, buttons 12px in 550.

Keys:

- Cmd or Ctrl K opens the search. The captures show it.
- Ours: / opens search and filter on the list. J and K go to the next and the
  previous order. Arrow up and down go through the rows, Enter opens one.
- Shift with a tick picks everything between two orders. Escape goes back one
  step. Cmd or Ctrl Enter posts a comment.

Motion, from the public stylesheet unless it says ours:

- Menus and popovers 100ms. Windows and their shade 200ms. A tick 100 to 150ms.
- The message at the bottom rises in 400ms on cubic-bezier(0.19, 0.91, 0.38, 1).
- Ours: the black box for changes comes in over 200ms, the filter row 150ms, a
  new line on the timeline 250ms, and the small lines draw once in 500ms.
- Nothing moves for someone who asked for less motion.

What ours changes:

- Dark mode is ours. The captures are all light.
- The phone layout is ours, from how the product stacks its cards on a narrow
  page: orders become cards, the sidebar is behind a button, and the bar for
  changes covers the top bar.
- Darker than the product: hints and text that is off, and the edges of fields and
  ticks, which are #8a8a8a.
- The icons are Plain's outline set. The sidebar of the product has filled ones.
- The drawings of the products, the box and the torn page are code, drawn new.
- Left out: risk, conversion, returns with a label, files on a comment, buying a
  shipping label, and batches. A label is a callback to a page of your own.
- The discount is on the whole order. The product also has one for each item.
- Print makes a packing slip, and no invoice.

## Basecamp, for `meadow-home-screen`

Version 5, which came out in 2026. The app is behind an account and nobody used
it for this. The numbers come from captures of the app from June 2026, 1920
wide pictures of a window of 1512 by 949, scale 1.27. They are in the pixels of
that window. In December 2026 we read the public pages, signed out: features,
hill charts, the keyboard page, and the help pages with their pictures from the
autumn. Those pictures show a newer top than the captures.

What is on the screen:

- No sidebar. A pale green page with a panel in the middle, buttons on its
  left, the latest activity on its right.
- The panel has the name of the company, a hint about keys, and the projects
  as cards. Four a row in its wide state.
- In June the name in the top middle opened the jump menu. Since the autumn a
  box to search or jump is there, with the mark at the start.
- A bar at the bottom: your face, five links to your own things, and a pill
  for direct messages and news. Each link opens a sheet over the page.
- Every other page is a white sheet of paper with a strip on top: where you
  are, a bookmark, a menu. A project has its people, its gauge and its dates in
  that strip.
- A project shows its tools as square cards with a preview inside. Their
  titles are dark red.
- To-dos start with a curve, a hill with a dot for each list. Up is working it
  out, down is getting it done.

Measurements:

- Header 72. Panel from x 516 to 996, top at y 72.6, corner 14, padding 12.
  Its title is centred at y 99, the hint at 134.6, the first card starts at 161.
- Cards 224 by 125 with 8 between them, corner 9. Text 17 and 13.
- Buttons at the left end at x 485, 39 high, 9 apart, 16px semibold. The
  greeting is centred at y 168.
- Activity from x 1026, its title at y 170, rows 14 on 19.5, dots of 16.
- Bottom bar 45 with its line. Links 14px and about 23 apart, the open one 32
  high with corner 7. The pill is 32 high.
- Paper 1088 wide from x 212, strip 40, padding 40. Title 35px and very heavy,
  the line under it 18 on 24.
- Tool cards 326 square, 15 between them, 45 between rows.
- To-do rows 31 apart, 18px, box 20.
- Curve box 1008 wide, 240 high and 57 for its foot. The top is at 15, the
  ends at 200, the line under it at 211. Dots 18.
- Gauge 441 wide: a band between two arcs of 698 and 658, 18.3 degrees to each
  side.
- Message text 20.5 on 30, face 56, a short answer 34 high.
- News panel 376 wide beside the page, faces 40, text 14 on 18.5.
- Light: page #f5faf6, panel #edf2ee, paper white, text #2c373e, title of a
  tool #a3260f, box of the curve #fbf7f1, a row under the pointer #dff2fd.
- Type: the app has a font of its own. Of the free ones we measured, Public
  Sans is the closest. Eight lines came out at 0.97 to 1.01 of their width, and
  the title needs -0.005em at weight 900.

Keys, all with Shift: J jump, H home, 1 all activity, T tasks, E events,
B bookmarks, Y your activity, N notes, S news, G back to the project, M new,
F filter, C comment, D done. Holding Shift shows them. Ours: Cmd or Ctrl with J
or K, Alt and an arrow to move a project or a to-do, and Escape.

Motion: links on the public site change colour in 150ms. We saw no film of the
app, so all of these are ours. A page rises 14px in 260ms, a sheet comes
up in 280ms, the news slides in over 240ms, and cards make room in 180ms. A
to-do that is done stays for 800ms, fades, and the rows close up by 1.5s. With
reduced motion nothing moves.

What ours changes:

- The coloured top is on project cards. In the product it is on folders, and a
  project card is white or has a colour of its own.
- The schedule and your tasks are on the home page under the cards, as they
  were in version 4. Version 5 keeps them behind the bar at the bottom.
- The pill for news stays in the bar at the bottom, where June had it.
- Dots move as soon as you drag them, without pressing Update first.
- The gauge opens in a window. In the product it is a page.
- Darker for contrast: grey text #5b676e, the edges of boxes #8a9499, yellow
  and orange on cards, the red of a count #c43d17.
- We saw no dark picture, so the deep green is ours. So is the phone, from the
  same parts: icons in the bar, one card a row, news over the whole page.
- Our own words: talks, cheer, how far along, the curve, questions, card board.
- Left out: folders, rich text and files in messages, clients, reports, the
  pages behind files, the card board and the questions, and repeating dates.

## What Plain does with it

- Sixteen screens, one section each above. Each one works in its preview: you can
  pick, edit, create, undo, filter and drag where the product drags, and see it
  empty, loading and failed.
- A change shows at once. When a save fails, only that change goes back, and the
  screen says why. Most demos have one save that fails on purpose.
- A control whose callback is missing is not drawn, so a screen without callbacks
  only reads.
- Text fields, selects, checkboxes, radios and switches have a line of at least
  3 to 1, darker than most of these products.
- Dark is ours where the product has none, and so is much of the phone layout.
- The names, the companies, the drawings and the words are ours. No name, logo,
  picture or text of a product is in them.
