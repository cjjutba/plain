# What real onboarding flows do

Fifteen products, one section each. Every onboarding screen in Plain is studied
from one of them. Most of these flows open only after an account is made, and
no account was made, so their steps are measured from captures. Each section
says what was read live and what was not.

## Attio, for `preview-onboarding-screen`

Read on 23 December 2026. The onboarding is behind an account, so its steps
come from captures of its onboarding, a set from 2024 and a newer one. Ours
follows the 2024 set, which has the step count over the title and lifts parts
out of the drawing. The public site and the sign up page were read live, for
type, colours, focus and motion. No account was made.

Measured on 1920px captures of a 1512 by 945 window, so a pixel either way is
possible.

- Steps: your name and picture (1/5), the workspace (2/5), connect email and
  calendar (3/5), with a question when you go on without it, what it is for
  (4/5), invite people (5/5), then the app with a trial dialog over it.
- One card, 1130 by 692, corners 20px, a 1px line near #efefef, 135px from the
  top. The logo is centred 45px from the top, and a line of 12px links 32px
  from the bottom. The card is two halves: a form, and a drawing of the app.
- The form is 360px wide and starts 96px into the card. "1/5" is 12px
  and the title under it 20px semibold. Text is 14px on 20px lines,
  labels 12px, hints 11px, the terms 10px on 14px lines. The font is Inter.
- Fields are 34px high with 8px corners, 70px from one to the next. The
  country is 32px, the text box 52px. The main button is 36px with 10px
  corners in #3b6be8, and 33px on the last two steps. A back arrow sits 30px
  outside the form.
- The picture is 64px, round for a person and with 20px corners for a company.
  Upload and Remove are white, 36px, with a soft shadow in place of a line.
- The two choices for a connected inbox are joined cards, 95 and 92px high,
  with a drawing of 54 by 34. The chosen one is #ebf0fe with a blue line.
- What it is for is a set of pills, 30px high and 6px apart. The chosen one is
  #d8e2fc with a blue line. The second question comes after the first is
  answered. "Other" asks for the team in its place.
- The trial dialog is 486px wide, 134px from the top, with a double edge, a
  40px blue mark, a 24px title and one button.

The drawing is the app at 1440 by 900, in grey bars, with a 273px menu:

- Step 1 shows it whole at 0.556 of its size, 62px into its half and 95px down.
- Step 2 shows the top of the menu at full size, 120px in and 139px down. With
  the company name in focus, the first 118px of the menu lift out at 1.2 times
  the size, with a 1.3px blue line and a 9px glow. The name shows in it.
- Step 3 shows the table at 0.9, with a chain over it: emails and events,
  a plus, data from other places, an arrow. A blue count sits on the first.
- Step 4 is the same as step 2, 252px higher. A choice lifts out the lists.
- Step 5 shows the top right corner, where the name of the person is.
- Steps 2 to 5 fade into grey at the bottom.

Motion, live: colours and shadows of buttons change in 200ms, fields in 140ms,
and nothing shrinks when pressed. The public site moves things in 550ms on
cubic-bezier(0.2, 0, 0, 1), and swaps things with a fade and a 2 to 2.5px blur
in 340ms on cubic-bezier(0.33, 1, 0.68, 1). Nobody saw the onboarding move, so
where we used those times there, the choice is ours:

- The drawing goes to its next place in 550ms, forwards and backwards.
- A step fades in from 14px on the side it comes from, with the blur, in 340ms.
- A part lifts out in 340ms.
- The drawing on step 3 runs every 4.8 seconds: a blue pulse goes down both
  lines, the profile fills in, and then the rows of the table do.
- At the end the drawing opens from its half to the whole window in 700ms, and
  the bars turn into words, at least 420ms for each part.
- With less motion asked for, all of it stands still or changes at once.

What `preview-onboarding-screen` changes:

- The edges of the fields and the switch are #8f9197 for 3 to 1. Pills and cards
  keep the light #e6e7ea of the original, and a chosen one has a 2px blue line
  where it has 1px. Placeholders are #6d7076, the red button #c9343a.
- The drawing shows more of what is typed. Your name lifts out on step 1, the
  lists for your choice show as words on step 4, and the people you invite show
  as letters on step 5. In the captures those stay bars.
- Over the table on step 3 is a drawing of our own: an inbox and a calendar run
  together into one profile.
- A wait that says what it is doing, with a way to try again, and a last page.
  In the captures the app says "Loading" behind the trial dialog.
- The back arrow is on steps 3 and 5 too. A third row for an invite comes when
  two are filled in, up to five.
- The logos of the two providers sit on white tiles, and their buttons say
  "Connect Google" in place of "Connect Google account".
- Other icons where the kit has no match, such as a bell for the bolt.
- From 768 to 1024px the drawing is a strip of 240px over the form, and it goes
  to the same parts. Below that it is gone, as on its sign up page: it would push
  the fields and the button off a phone. Controls are 40px
  high on a phone, 36px for a pill, and fields have 16px text there.
- The dark colours follow its public pages, because the captures are all light.

## Linear, for `focus-onboarding-screen`

Read on 23 December 2026 from captures of its onboarding, two versions of it.
The newest one decides. The older one fills in what the newest does not show:
the open command menu, the page after it, the wait and the open region list.
Measured on 1920px captures of what looks like a 1512 by 931 window, so a
pixel either way is possible. The public pages were read live for motion and
for the dark colours. The onboarding itself was not, because it is behind an
account.

- Steps: name the workspace, a short wait, welcome, choose a style, open the
  command menu with the keys, run an action in it, a page that says it worked,
  connect GitHub, invite, subscribe, ready. Seven dots from the welcome on. The
  three command pages share one.
- One column in the middle of the window, less 36px for the dots. No back
  button and no step number.
- Titles: Inter at 24px on a 32px line, medium. Under them 15px on a 23px line,
  39px from the middle of the title. The card starts 32px below that.
- The welcome: a 105px app icon, a title of 56px, two lines, the button.
- Buttons: 336 by 44, fully round, 15px, indigo. 48px below a card, 24px below
  the workspace card and the command menu. When a step needs nothing, Continue
  is only words in the same place.
- Workspace: a 460px card, 24px inside, fields of 48px, the region in the
  sentence as a 24px select, a 28px question mark at the end of the row.
- Style: two cells of 300 by 190 in one 600px frame. The chosen cell is grey
  and its 160 by 97 picture has a 2px indigo ring.
- Command keys: the same frame, two keys of 80px with a 4px lower edge, 12px
  apart. The menu: 640 by 320, a grey label with the issue, an 18px field, rows
  of 42px every 46px, a 20px key at the end of each row.
- Connect: the 40px logo, a 562px card, three rows with a tick and 24px around
  each line.
- Invite: the same card, one 64px box for all addresses, a small Send invites
  at its end. Continue is grey until something was sent.
- Updates: 40px inside the card, a row every 104px, a 30 by 20 switch. The
  last row is a link. Continue turns into the indigo button with the first
  switch.
- Ready: three cells of 300 by 183 in a 900px frame, then Open.
- Colours in light: page #fdfdfd, text #1b1b1b and #5b5c5e, lines #eaeaea, the
  button #6f79d5, the chosen cell #ececec. In dark, from the live pages: page
  #09090a with a lighter top, text #e2e3e5 and #949597, the button #5e69d1.

Motion, read live on its public pages:

- A step of the sign up fades out and shrinks to 98% in 200ms, then the next
  one fades in from 98% in 200ms, both ease-out. The onboarding uses it here.
- The command menu opens from 96% in 175ms on
  cubic-bezier(0.25, 0.46, 0.45, 0.94).
- Buttons only change colour, in 150ms. Nothing shrinks when pressed.

What is ours:

- Going back comes in from 102%, so it reads as the other way.
- Picking a style changes the whole screen in 200ms, and the grey of the chosen
  cell slides over. The captures show a choice and not what it does.
- The keys sink while the real ones are held. A tap on them opens the menu too.
- The mark in the wait fades and grows, 3.2s a round. It stands still for
  someone who asked for less motion.
- The connected state of GitHub, the count of invites sent, every error but
  "Required", the check of the address and the dots as buttons.
- The dark version of each step. We only saw the style step offer it.

Made darker than the product, for contrast:

- The button is #5e69d1. White on #6f79d5 is 3.9 to 1, on ours 4.8.
- The edges of fields and switches are #8f8f94, 3.2 to 1. Theirs are almost
  white.
- The dots: the current one #5b5c5e, the ones behind it #8f8f94. Theirs are
  #9e9e9e and #e1e1e1.
- "Skip this for now" and the text in an empty field are #707073.

## Notion, for `paper-onboarding-screen`

Studied from captures of its onboarding, not live: one flow from 2024 on the
warm page, one from 2025 and one from 2026. The captures are a 1440 by 900
window at 4/3, so sizes are measured to about 0.75px and colours are read from
pixels. On 23 December 2026 the sign up page was read live, signed out. No
account was made, so no step after it was seen live.

- Steps in 2024: what it is for (team, personal, school), the workspace with an
  icon and a name, a wait, invites, a trial of the paid plan. Later versions add
  a profile before it, and for one person "with others or alone" and a list of
  interests. The one from 2026 ends on the desktop app.
- Page #f4f2ee in 2024, #f8f8f8 in 2025. Text #302f2b, second text about
  #656663, button #1a76dd, the same button before it can be used #9ebee6 with
  white text. The font is the one of the device, Inter on the live page.
- Top: "English (US)" in 14px from x 63 and a chevron to 151, back at x 30,
  Cancel ending at x 1413, all on y 34. From 2025 a 4px line shows the progress,
  #31322d on #eaeae8.
- Title 28px and semibold, a line of 18px under it. The versions after it use
  21px for both, the second in grey.
- A person stands in the bottom left corner on every step, 97 by 170, 6px from
  the bottom.
- What it is for: three cards of 232 by 282, 22px apart, y 313 to 594, corners
  about 5px. Drawings 82px high, a 23px circle in the corner, title 18px, text
  14px. The chosen one has a 2px blue border. Button 280 by 32 at y 637.5.
- Workspace: a 62px square with the first letter at y 390, "Choose icon" in 12px
  under it, field 280 by 32 at y 513, hint 12px, button at y 585. While it is
  made, a box of 180 by 59 with a spinner over a dark cover.
- Invites: 460px wide. Rows of 40px, 10px apart, from y 348.5. A link to share on
  the right of the label, add more under the rows, a line at y 544, a checkbox
  for everyone at the domain, button at y 640.5.
- Trial: a white card of 483 by 479 at y 249.5, 20px inside, corners 8px. Two
  fields of 39.5px, two ways to pay of 217 by 55, card fields of 43px, all 8px
  apart. Two notes in 12px on 15px lines, button at y 675.5, and a blue link to
  stay on the free plan.
- Profile: circle of 60px at y 252, field 288 by 31 at y 402, button 69.5px under
  the last field, a checkbox under the button.
- With others or alone: two cards of 165 by 192, 18px apart, y 337.5, corners
  12px. There is no button. A click goes on.
- Interests: a column of 387px from x 197, title at y 165, how many are picked,
  chips of 38px in rows 49.5px apart, button at y 636.5, skip under it. A drawing
  of a head full of things fills x 828 to 1440 and y 243 to the bottom.
- Desktop app: 457px wide, a title of 28px in two lines, three points of 13px and
  a drawing of 112 by 75, button of 34px and a grey one to skip, 12px apart.
- Live, on the sign up page: button #2383e2, #0077d4 under the pointer in 20ms
  ease-in, a spinner that turns once in 1.2s. Nothing else moved.

What `paper-onboarding-screen` changes: every step stands on the warm page of
2024, though the profile, the choice for one person, the interests and the app
come from later versions. The app step there sits inside the product's window
with a sidebar and a blue picture, and here it is alone on the page. There is no
password on the profile, because the account exists. Email news is off until it
is ticked. Bank transfer became an invoice, and there are no card logos.

All the people and objects are our own drawings: someone with curls, a scarf, a
dotted coat and a flag in the corner, a juggler in a woollen hat beside the
interests where the product has a head full of things, a laptop with a cat on it
for the app, and other people with other things on every card.

The motion is ours apart from the hover and the spinner. A step leaves in 130ms
and the next comes in over 280ms from 22px to the side, the other way round when
going back. The one in the corner waves the flag for 1.4s on each step. A drawing moves
once when its card is picked. The things in the air drift in 6 to 10 seconds,
the flower turns in 24, and one jumps for 560ms at each tick. With less motion
all of it stands still.

The edges of cards and chips are as light as theirs. Made darker for contrast:
the edges of circles and fields (3:1, theirs is about 1.3:1), the letter in the
workspace square (5:1), the grey second line (4.6:1), placeholders, the text of
the cards that are not picked, the label on the pale button (5.6:1), and the
blue, which is #1b73d9 on buttons and #1465c0 as a link. The dark colours are
ours.

## Slack, for `plum-onboarding-screen`

Read on 23 December 2026 from captures of its onboarding, 1920px wide pictures
of a 1512px window, so a pixel either way is possible. The setup needs an
account, so we did not see it live. The sign up page, the sign in page and the
home page are public, and we read their styles and sampled their motion. A
newer version of the setup, in a dialog, exists. This is the older one, inside
the app frame.

- Steps: a first page with one button and a box about email, then the company
  name, your name and photo, who else is on the team, what the team is working
  on, and a plan. Five of them are counted: "Step 1 of 5".
- The frame: 40px on top, a rail of 70px, a sidebar of 344px, and a white sheet
  with 4px left at the right and the bottom. The plum runs from #421645 to
  #360d3b. The sidebar is white at 11% over it, the tiles white at 23%.
- The sidebar is empty at first. The company name comes in at step 1, and
  "Direct messages" is dim until the first person. At step 4 "Channels" takes
  its place over it, and Home lights up. A heading is 13px bold, a row 28px
  high with a face of 20px, and a section 68px from the next.
- The rail: a tile of 37px with the first letter, Home in a tile of 36px, More,
  and a photo of 32px, 24px from the bottom. What waits is at about 37%.
- The question starts 64px into the sheet. The step is 13px, 68px under the top
  of the sheet. The title is 48px on 46px, bold. Text is 15px on 22px. Fields
  are 577 by 36 with 4px corners.
- Buttons are 122 by 36 with 8px corners, #431949 when there is something to
  send and #dddddd when not. A wait is a blue ring on the grey button.
- The photo is a box of 124px with a grey shape in it. The people box is 577 by
  128, with a chip per address.
- Two plan cards of 280 by 283, 10px apart, 12px corners. The one it pushes has
  a 2px plum edge and a #7a3c86 button.
- The first page: #faf6f3 down to 588px, a column of 406px, and a drawing of
  342 by 284 with three people in app windows. The title is 44px on 48px, the
  button 44px high in #5a2466 with 12px corners.
- Its font is its own cut of Lato, with a geometric sans for the titles.
  Commissioner is the closest free one we tried, at 1.25% tighter, and it does
  both jobs here.
- Read live: a field takes focus in 80ms, a 1px #1264a3 line and a 5px glow at
  30%. Buttons change in 80ms. A menu rises 2px and fades in. An empty press
  turns into a red line of 13px under the field. The home page moves its longer
  parts in 420ms with cubic-bezier(0.165, 0.84, 0.44, 1).
- Ours: a question leaves in 120ms by 12px and the next one comes in from 24px
  in 420ms, on that same curve, and the other way round for back. A row in the
  sidebar makes room for itself in 420ms. On the first page the faces in the
  drawing come in one by one in 420ms each, and turn their eyes to the last
  one. It plays once. With less motion there are only fades, and the drawing is
  still.

What we changed: the step label, the placeholders and the edges of the fields are
darker, for 4.5 to 1 on text and 3 to 1 on edges. The cards and the outline
buttons keep its light line. The drawing is one big speech bubble with a team
of smaller ones in it, where the product shows people in app windows. There is a back
button beside the step. The photo shows their initials once they have typed a
name. An address that is not whole turns red. At the end the frame lights up,
with the channel open and their own name in the list. The first page has no
region menu. Below 768px the sidebar is a strip over the question. The words,
the drawing, the dark colours and the prices are ours.

## Duolingo, for `chunky-onboarding-screen`

Read in December 2026. The first page and the welcome steps are open without
an account, up to the first lesson, so the sizes, colours and motion below
were read live at 1440 by 900 and on a phone of 390 by 844. Captures of its
onboarding showed the older versions of the same steps. No account was made,
and nothing after the first lesson was seen.

- Steps: what you want to learn, a hello, a second hello, how you heard of
  it, why, how much you know, what you will get, the daily goal, the reminder,
  where to start, then two pages where the guide says something, then the
  first lesson.
- The first page: a bar of 72px with the name at x 226. The title is 32/40
  bold at y 140. Tiles are 200 by 217, radius 16, with a 2px line and 4px
  under it. There are 4 columns with 13px between them and 24px between rows.
  A picture is 80 by 60, the label 17px bold, the line under it 17px. At 1024
  there are 5 columns, on a phone 2, at 320 one.
- The top of a question: the back arrow is 18px at 202, 41. The bar is 1002 by
  16 at 236, 42 with a light line of 3px in it. It starts at 10% and grows by
  about 13% each step.
- The guide stands at 230, 100, about 85 by 103. Its bubble starts at 342 by
  124.5, 52px high, radius 12, a 2px line, text 20/24.
- Answers are 364 by 78 in two columns with 16px between, or 484 by 62 in one.
  Radius 12, a 2px line and 2px more under it, text 17/24 bold. The room that
  is left goes one third above them and two thirds under.
- The two ways to start are 484 by 134. The three things you will get stand
  130px apart, with a title of 19/28 and a line of 17/24.
- The reminder is drawn like the box a browser opens: 448 by 175, radius 8,
  buttons of 97.5 by 47.5, and an arrow of 18 by 26 under Allow.
- The bottom: 148px high with a 2px line. The button is 159 by 46 with 4px
  under it, radius 16, 15px bold capitals with 0.8px between them. A button
  that waits sits 4px lower. On a phone the bar is 92px high and the button is
  as wide as the page.
- Pages where the guide stands alone: it is 150 wide in the middle, with the
  bubble 23px over it.
- Colours: green #58cc02 with #58a700 under it, chosen #ddf4ff with a line in
  #84d8ff and text in #1899d6, lines #e5e5e5, text #4b4b4b.

Motion, sampled live:

- A page leaves 200px to the start and fades in 400ms, ease in and out. The
  next one comes from 200px on the other side, after the bubble. Going back
  mirrors both.
- The bubble fades out in 300ms and grows from 0 in 300ms, from the side the
  guide is on. Then its letters appear, about 7ms apart.
- The guide walks between the middle and the corner in 400ms. The bar grows in
  400ms.
- Before the first question the guide shows its clipboard with a sparkle for
  about 1.5 seconds. Confetti flies on the second hello.
- Picking an answer opens a new bubble with a reply. The button goes down 4px
  when it is pressed, an answer 2px. The three dots of a wait take 1.2 seconds.

What is ours:

- How much you know is shown as a flower that gains petals, where the product
  has bars.
- The guide is an axolotl. The product's green is its brand, so ours is a pink
  about as bright. Every drawing and all the words are ours, and the tiles
  show a language's own name where the product counts learners.
- The times of the guide: a blink cycle of 6 seconds, a jump of 500ms when you
  pick, a hop of 1.8 seconds at the end, confetti of 1.3 seconds, 1.1
  seconds when it holds out its microphone, and 3 seconds for the pile of books
  it stacks while the app saves.
- The lines of the answers and tiles are light, like the product's. A chosen
  answer also gets a round tick on its corner, so colour is not the only sign.
- Darker than the product: the line of a chosen answer, 3.5:1, and the text on a
  button that waits, 4.7:1. The button has dark text on pink, 7.3:1.
- The font is Baloo 2 with 1% less between the letters. It is the closest free
  round font in width, 2 to 5% wider than the product's before that.
- The four columns of tiles stand in the middle. The product's stand 5.5px
  towards the end.
- A back arrow on the two hellos, which the product leaves out. The reminder
  saves an answer, where the product's box only shows what comes next.
- The two pages before the lesson became a page that saves, with an error and
  Try again, and a last page.
- The dark colours. The product has a dark mode too, in blue and grey.

## Airbnb, for `rail-onboarding-screen`

The flow for somebody who offers a service. It opens after a login, so the
steps and their sizes are from captures of its onboarding, 1512 by 945. The
corners, the buttons, the fields, the dialog and the speeds are from its public
pages (the home page, the page for hosts of services and the login), read in
December 2026.

### Steps, in order

1. Which service, as ten cards. A click goes straight on.
2. A start page with the chosen card, tilted.
3. About you: years of work, qualifications, online profiles (can be skipped).
4. Location: you travel, they come to you, or both.
5. Photos: at least five, through a dialog.
6. Service: a title, then a line on expertise.
7. Offerings: a page with a moving drawing, the list, then a type, a photo, a
   title and a description for each one.
8. Details: the requirements, with I agree.
9. The last look, on black, with a card of the listing.

### Measurements, in pixels at 1512 by 945

| Part | Value |
| --- | --- |
| Rail | 128 wide, #111111 |
| Tiles | 48 with corners of 12, one each 72. The first is a round one |
| Ring round the open tile | 62 outside, a line of 1.5 |
| Sheet | From 128 to 1500, 12 from the top, the right and the bottom, corners of 20 |
| Header | Round back button of 40 at 24 from the side, 16 text in the middle, a pill of 127 by 40 |
| Footer | A line at 836, or at 848 on the steps of one offering. Next is 166 by 48 with corners of 12 |
| Titles | 40 on 44, weight 600, close letters |
| Largest text | 59 to 60 in the text steps, 72 on the start page, 58 on the last look |
| Number of years | 116, with round buttons of 40, 147 apart |
| Service cards | 212 by 240, 16 apart, corners of 20 |
| Start card | 350 by 434, turned by 5 degrees |
| Qualification rows | 112 each, with a tile of 64 |
| Location cards | 624 by 92, 16 apart |
| Photo grid | 624 wide, three columns, 16 apart |
| Offerings | 600 by 112, and 600 by 96 for the types |
| Photo of an offering | 432 at the start side, 530 for three columns |
| Dialog | 568 wide, corners of 32, a footer of 80 |
| Card on the last look | 321 by 456, a photo inset by 8, a round picture of 80 |

Colours: ink #222222, grey text #6a6a6a, tiles and round buttons #f2f2f2 and
#f7f7f7, lines #ebebeb. A card has a line of #dddddd, a round
button beside the years one of #b0b0b0, and a chosen card one of 2 in ink.

### Motion

Read from its public pages:

- A button shrinks to about 0.96 in 250ms, on cubic-bezier(0.2, 0, 0, 1).
  Colours take 300ms.
- A dialog comes up 100px in 400ms on cubic-bezier(0.1, 0.9, 0.2, 1).
- Springs of 456, 574, 584, 746 and 798ms, with an overshoot of about 4% where
  they bounce.

Which of them the flow uses is not known, because the captures do not move.
Ours, with those speeds:

- The old step goes in 140ms. The new one comes from below, or from above when
  they go back, in 584ms.
- The ring slides to the next tile in 584ms, and a tile that fills pops in
  574ms.
- The service card flies from the grid to the start page in 800ms and turns
  once in 1300ms.
- The photos open out of a pile in 798ms, and the price list opens like a menu
  in 900ms.
- The card turns over in 1400ms when the listing is sent.

### What ours changes

- Cards and round buttons keep the product's light lines. Fields and the
  slider have #8c8c8c, for 3 to 1. The hint in a large field is #919191 instead of #c1c1c1. The words on a
  button that is off, and the icons of empty tiles, are stronger too.
- A button that is off still answers, with what is missing.
- A price step, which the captures do not have. It takes the large number from
  the flow for homes.
- The types of an offering stand in the middle. In the captures they are 12 to
  the start side.
- The line for partners with an invite code is left out.
- The rail opens to show the names of the chapters, and the page after sending
  is new. Neither is in the captures.
- The drawings are ours, in the same places: a folded price list where the
  product has three tilted cards, a page with a name and a link on it where it
  has a fan of logos, three pictures side by side where it has two tilted
  ones, prints behind the camera instead of a strap, and a signed page with a
  seal for the terms.
- A half made offering is kept when they save and exit.
- The font is Wix Madefor Display, which is free and has nearly the same
  widths.

## Shopify, for `deck-onboarding-screen`

Read in December 2026 from captures of its onboarding, a 1440 by 900 window
drawn at 4/3, so a pixel either way is possible. The public pages (pricing,
sign up) and the public CSS of its design system were read live. No account
was made, so nothing after the sign up was seen moving.

- Steps: where you are today, where you want to sell, what you will sell
  first, "You're all set", then the setup guide. A newer version asks the same
  with other cards, and an older one asked on full pages.
- The frame: a 56px bar in #1a1a1a with a 480px search box, a 240px sidebar in
  #ebebeb with rows 28px high from y 72, and the page in #f1f1f1.
- The deck: 752px wide, in the middle of what the sidebar leaves. The heading
  is 24px bold at y 120, the line under it 14px. The cards start at y 200. The
  two that wait are 32 and 64px narrower on each side, and stand 16 and 28px
  above the front one. Radius 12.
- A card: 32px inside, title 20/24 in 650, text 13/20, two columns of 340px
  with 8px between. An option is 76px high, or 52px without a second line,
  #f7f7f7, radius 12, with a 24px icon and an 18px box. Picked is #303030 with
  white text. Back and Next are 28px high at the bottom.
- The light: two soft ovals behind the deck, lilac on the start side and mint
  on the end side. They stand in the same place in every capture.
- The guide: a column of 796px, a dark line about the trial, title 20/24, and
  a white card. In it the title, the count and a bar of 72 by 4, then groups
  of 44px and tasks of 40px. The open task is 132px high in #f3f3f3, with a
  dashed circle of 20px, a drawing of about 136px at the end, and a dark
  button. The first group and its first task are open.
- The trial card stands 16px from the bottom corner. It is 300 by 184 when
  open and 189 by 38 when folded.
- Its box over the page: 620px wide, radius 16, a grey head of 52px.
- Type: 13px for almost everything, 12px for buttons and second lines,
  weights 450, 550, 650 and 700. The font is Inter, which is free.

Motion. The design system's CSS gives 100ms for folds, 150ms for ticks, 200ms
for its box and an ease of `cubic-bezier(0.19, 0.91, 0.38, 1)`. The captures
are stills, so these are ours: a card leaves to the start side in 460ms with a
turn of 6 degrees while the next one grows from its place behind it, Back
plays that the other way, the lights drift about 50px in 16 and 21 seconds,
and "Your guide is ready" stays 1.7 seconds.

What ours changes: the list of apps in the sidebar is left out. The edge of
the boxes to tick is darker, for 3:1. The first
question has a round mark, because only one answer fits. An answer such as "I
will see later" clears the others. Going on with nothing picked says so. The guide
is made from the answers. The box for the name, the plans and the last page
are ours, in the same style. The dark colours are ours.

The drawings are ours. Where the product has a sheet of tiles beside a task,
ours has one thing in a round of colour with a tick beside it. Where it has
leaning tiles over a row of cards, ours has a shop on a street.

Contrast, measured on the rendered page at 1440, on the pixels under each text,
in light and dark, on every step and with an error, a picked answer and a done
task: the lowest text is 5.20 in light ("Where you sell" in the sidebar) and
6.55 in dark. The lowest edges are the dashed circle of a task, 3.11 and 3.73,
and the box to tick, 3.22 and 3.94. The field for the name has 4.68 and 5.22.

## Wise, for `lime-onboarding-screen`

The sign up page was read live, signed out, in December 2026, at 390, 768,
1024, 1440 and 1512px wide: computed styles, colour variables, hover and focus
over time, and the error on an empty email. More values come from the styles
of its published component package. Everything after an email needs an account,
so those steps come from captures of its onboarding, taken in a window 1512px
wide. No account was made. One live walk ended at a bot check and was left
there.

Steps, in order: email confirmed, account type, country and state, what you
can do there, phone number, code, another way to get the code, about you with
a date of birth, address search, address form, occupation, all set. The page
that waits is taken from its page that waits for an email.

Layout at 1512:

- Header 104px and a 1px line. Its content is 1116 wide. The bar is 514 by 4,
  34px from the top, #868685, filled in #163300 with a 4px gap after the fill.
  Four names of 14px stand under it at 0, 1/3, 2/3 and the end, the current one
  600. Later pages have a 97px header with no stages.
- Titles 26/31 at 600 and -0.02em, 56px under the header. The text under them
  is 14/21, or 16/24 on the form pages. "What you can do" has a 30/34 title.
- Columns: 526 for questions, 538 for forms, 710 for the two cards.
- Cards 343 by 291, 24 apart, 10px corners, #ecefeb, a picture of about 90 by
  80, a 22px title, 14px text.
- Fields 48px high, 10px corners, a 1px line of #868685 drawn as a shadow, 16px
  text. Labels 14/20 at 600, 4px above. 33 to 41px between fields.
- Date of birth: month 217, day 125, year 172, 12 apart.
- Buttons 48px pills, 16/24 at 600. Main #9fe870 with #163300, quiet #e2f6d5,
  waiting to be filled #e8e8e8. The one on the address form is 40px.
- The list of countries opens 8px under its field, 448 high, 8px inside, with a
  48px search, 48px rows, 24px round flags and a 1px line around the active
  row. A country that is not open yet has a small "unavailable" label.
- What you can do: a 72px flag, then rows 102px apart with a 40px round icon
  and a 16px dark green tick on its corner.
- Code: a picture of 140 by 98, one field with wide spacing between digits, a
  link that counts down, the button, another way.
- First and last page: #163300, a painted tick of 220 by 182, a title in very
  heavy capitals 37px high in #9fe870, #e8ebe6 text. The button is 392 wide on
  the first and 300 on the last, which also has a 600px card.

Narrow: under about 1160px the header is 128px in two rows, the bar below. At
390 it is 96px with the mark alone and one stage name. The cards become rows.

Motion read live:

- Buttons and links change colour in 150ms ease-in-out. Nothing shrinks.
- The line of a field goes from 1 to 2px under the pointer and 3px in focus,
  300ms ease-in-out. A focused button has a 2px ring, 2px away.
- The bar grows in 600ms ease-in-out and the names change colour with it. On a
  phone the name slides 8px in 300ms.
- A list opens at once and fades out. On a phone it is a sheet with 32px
  corners that rises in 300ms.
- Steps change at once.

Ours, as the captures are still: a step fades and slides 24px in 300ms from the
side it lies on. The page turns from green to white in 350ms. The sheets of a picture
slide apart in 700ms, then the title and text rise 12px in 400ms. A card's picture tips a little under the pointer in 300ms. The lock
on the waiting page floats 8px in 3s. For less motion only the fades stay.

What `lime-onboarding-screen` changes:

- Our own words, mark and drawings. The product paints solid objects with
  a marbled texture: a tick, a house, a case, a plane. Ours are a key, a lock,
  speech bubbles, a person and a shop, cut from stacked sheets of coloured
  paper, in the same places and at about the same sizes. No password step, and the last stage is
  "Your details". The stages stay up through the forms, so those pages sit 7
  to 8px lower. A finished stage is a button that goes back.
- The heavy title is Mona Sans at 900 and 86% wide, which comes within 5px of
  the 392px line. Its shapes are plainer than the product's own font.
- Darker for contrast: the text on a button that cannot be pressed yet, the
  link while it counts down, placeholders and the red of a message. The card on the
  last page has the product's own line, #405c29.
- The account type that was picked keeps a 2px line and a tick.
- No figures about currencies or countries, as those are facts of the product.
- Rules for the date of birth, phone numbers and postcodes by country, a message
  for every failed save, a page for an account that could not be opened, and a
  search that found nothing are designed by us. They were not in the captures.
- The waiting page, with a closed lock, is ours. The last page opens it. So is dark, which starts
  from the product's public dark colours.

## ElevenLabs, for `tiles-onboarding-screen`

The sign up page, the home page, the pricing page and the published component
docs were read live, signed out, in December 2026: computed styles, hover and
focus, and the keyframes in the stylesheet. Everything after an account needs
one, so the steps come from captures of its onboarding, taken in a window of
1512 by 949. No account was made, and no motion of the onboarding was seen.

Steps, in order: platform, about you, how you heard, who you are, what to do,
plan, then for the creative side a tour and a question about sharing over the
app, and for agents the kind of agent, its use, and its name and goal.

Layout at 1512 by 949. Content sits in the middle of the window, about 3px high.

- Titles are a condensed grotesque with a one storey a. Mona Sans at 92% width
  and weight 680 comes within 0.5% of its widths. 28px, 24px on the platform
  step, 18px in the cards over the app, and 22px at normal width and weight 500
  on the agent steps. All other text is Inter, 14/20 at 500, grey #58585b.
- Platform: two cards that hug their text, 356 and 372 wide, 300 high, 10
  apart, 16px corners, 20px inside. They start at the left of a column of 768,
  so the pair is about 15px left of the middle. A 40px gradient square with
  10px corners, a line, then features in two columns, 32 apart. The chosen card
  has a 2px black ring and so does its square, with a 2px gap.
- About: column of 512. Fields 40 high, 10px corners, a 20px box, a 56 by 36
  button.
- Tiles with an icon: 186 by 90, 8 apart, 4 columns, 16 to 20px corners, icon
  18px, text at 55px.
- Tiles with a drawing: 144 by 144, 12 apart, 5 columns, 20px corners, label
  centred at 112. Chosen: a 2px black ring outside a 2px gap.
- Plan: three cards of 270 by 371, 24 apart, 20px corners. The popular one
  stands in a grey wrapper that starts 37px higher. Rows 32 apart. Arrows of
  36px outside the column. The next three cards push the last ones out to the
  left edge of the window.
- Dots: 6px, 14 apart, the current one 21 wide, 46px from the bottom. The agent
  steps have three, 20px from the bottom.
- Card over the app: 512 wide, 24px corners, 260px of slanted pictures with a
  piece of the app on it. The page behind it turns #e7e6e9.
- Agent steps: column of 642, cards of 315 with a short chat, tiles of 207 by
  95, a field of 48 and a text box of 105.

Motion. From the stylesheet: a page comes in from 10% to the side with a fade,
forward from one side and back from the other, colours change in 75ms, a card
scales in over 200ms. Ours: a step leaves in 110ms and comes in over 280ms from
the same 10%, the ring grows in, the current dot stretches, the card over the
app changes height in 320ms. The parts of a drawing move apart over 420ms while
a tile is pointed at or chosen, the bars of a sound beat, the gradients of a
chosen square drift and the wall of pictures moves slowly. All of it rests out
of view and with reduced motion.

What ours changes:

- Lines around tiles and outline buttons are #e4e4e6, as light as theirs, which
  are #dcdcdc to #e9e9e9. Fields, checkboxes and switches are #929297, 3:1 on
  white. The dots that are not current and the button
  that waits for an answer are darker too.
- About you and the plan have a way back. The agent side leaves out what to
  make, so it has five dots.
- Each of the ten drawings is one object of our own: a speaker, a book with
  headphones on, a keyboard, a storm cloud, a clapperboard, a microphone, a
  parrot, a typewriter, a film camera and a radio. Theirs are sheets, round marks
  and photos laid over each other.
- The wait and the last page are ours. So are all words, drawings, pictures and
  icons, and the dark colours. Social sites have plain icons, not their logos.
- The card about sharing is in the middle of the window. Theirs is 64px higher.
- With the keyboard a tile is chosen first and Continue goes on.

## Pinterest, for `mosaic-onboarding-screen`

Read in December 2026. The home page and the box to sign up were read live,
signed out, for the type, the colours, the fields, the buttons and their
motion. The questions come after an account is made and no account was made,
so their layout is measured from captures of its onboarding, a newer version
and an older one. The captures show a window of 1512 by 945.

- Steps, newer: the name, how you identify, country and language, what you
  are in the mood for, a wait, the feed. The bar at the top is at 25%, 50%,
  75% and 100%. The older one ends on a lilac page with a few lines and a
  picture, one after another, and the wall behind changes to what you picked.
- The page behind: a top bar of 80px, a side bar of 72px with an icon every
  72px, a search field from 88 to 1416, and 5 columns of 278 with 16 between
  them. Pictures have a radius of 16. The dark over it is #33332e at 40%.
- The card: 488 by 600 in the middle, radius 20, shadow 0 3px 12px at 20%.
  For the interests and the wait it is 900 by 600.
- The bar: 120 by 8 at 36 from the top. In the wait it is 765 by 8 at 32.
- The title: 36/39 bold, 64 from the side, first line 85 from the top. The
  text is 16/22.4. The interests title starts at 24, 69 from the top.
- A field: 360 by 80, radius 16, a 1px line in #91918c, a 12px label and a
  16px answer inside. Focus is a 2px line in #435ee5. Two fields stand 8px
  apart, and the list opens 8px under one with rows of 38.
- The big button: 424 by 48, radius 16, 16px medium, #e60023. Grey #e5e5e0
  while it waits. The name page has a 12px line under it.
- Gender: three buttons of 352 by 48 with 24 between them, #e5e5e0, chosen
  #33332e with white text.
- Interests: 5 columns of 160px squares, 8px apart, radius 16, with a 16px
  bold label. A row is 198.4 high. A chosen one gets the dark over it and a
  24px blue square with a tick, 8px from the corner.
- The wait: a card of 266 by 332 in the middle with two of 190 by 237 at its
  sides, turned 5 degrees. The right one is on top, the left one behind.
- The last page, older: #e5e0ff, 28/33.7 semibold in blue at 48 from the
  side, a picture of 236 by 353 at 89 from the other side.

Motion, read live: a pressed button shrinks by 4px of its width in 85ms. A
box takes its colour in 150ms and its tick lands in 200ms. The curves are
(.05,.7,.1,1) and (.8,0,.2,1). The sign up box appears at once.

Ours, because no capture shows how the pages change: a page leaves in 140ms
and the next slides in over 320ms, from the other side on the way back. The
card grows in 420ms. The pictures in the wait turn every 1.3s. A line of the
last page stays 2.4s, and the last one stays. The card lets go of the wall in
400ms.

What ours changes:

- A back arrow and a way to skip on the gender page, and a page for your own
  words. The product has neither on that page.
- The gender page gets a button when you answer with the keyboard.
- Text on the grey button is #62625b and not #91918c, which was 2.5 to 1.
- The button counts how many are left, and then how many were picked.
- The last page has a button and is as large as the page before it. Each line
  comes once.
- On a phone the card is a sheet at the bottom, so the wall stays in view.
- The mark in the demo is three tiles, and the pictures in the interests are in
  an order and of subjects of our own.
- While a page is saved its answers cannot change, and a skip that fails keeps
  what was typed.
- The dark mode, the words and all pictures. The font is Instrument Sans, the
  nearest free one: its lines are within 2% of the measured widths.

## folk, for `peach-onboarding-screen`

Read on 23 December 2026 from captures of its onboarding, 1920px wide pictures of
what looks like a 1512 by 945 window, so a pixel either way is possible. The start
page of the app, app.folk.app/login, was read live in light and dark. The steps
after it need an account and were not seen live.

- Steps for someone who was invited: welcome, first and last name, connect email,
  browser extension. For a new workspace: company, what brings you here, connect
  email, trial. A newer version has a white dialog with no panel, a page for the
  desktop app and one to invite three people by email.
- A dialog of 850 by 420 with square corners in the middle of the empty app, which
  is greyed by 35% black. 390px of white with the words, 460px of colour.
- Left: 40px inside. Title 32px on 35.2px lines, at y 30, or y 64 under Back. Text
  15px on 18px lines, 13.5px below. Points 26px apart. Button 310 by 36, a pill, 54px
  from the bottom. Dots of 6px, 14px apart, 27px from the bottom.
- Right, by step: sky #d5effe for the welcome, the fields and the email, peach
  #ffdfb6 for the purpose, lavender #f2e2fc for the extension, and a gradient from
  #3f4650 to #232220 for the trial.
- Fields: 332px wide, 30px high, menus 28px, square corners, label 15px and 4px
  above, 16px apart.
- Choices: white pills of 300 by 44, 16px apart, a ring of 18px that fills with ink.
  The two email buttons are 300 by 60, 20px apart. Each casts a wide soft shadow in
  the colour of its panel.
- Welcome picture: the app at about two thirds, at 48 and 47.5 in the panel, running
  out at the end and the bottom. Sidebar 146px, cards 156 by 111, 176px apart.
- Extension picture: a browser of 347px that fades out, and over it a popup of 182 by
  230 that hangs from a round mark with three rings.
- Trial: six rows 61px apart, icon 16px, name 13px, text 12px.
- Live, on the start page: ink #202020, grey text #626262, lines #d9d9d9, the button
  at 80% under the pointer with no transition, a field that darkens its edge on focus.
  Dark: page #191919, raised #222222, text #eeeeee, lines #3d3d3d.

What `peach-onboarding-screen` changes: it puts both flows in one line of nine steps
and keeps the coloured panel of the older version for all of them. The invite step stands on a mint panel of ours. The pictures are ours too and share only their place, their flat colours and their bars for words with folk's. The app picture is a list of people under two stages, with one of them open on a card beside it. The extension picture is one person's page, a frame of four corners round what is read from it, and a card that saves them to the group. The last step, which sets things up and shows the app
with their company, group and invites in it, is ours too. Download counts, ratings
and claims about certificates are out, and people in the pictures have bars instead
of names. The heading font is Instrument Sans, because theirs is not free. Google and
Microsoft stand in for Gmail and Outlook. The step has to be answered or skipped, and
every field is needed.

The motion is ours, since no capture shows it. A change of step takes 620ms on one
curve, cubic-bezier(0.32, 0.02, 0.08, 1). The old words fade in 140ms. The white parts
of the old scene go to the places of the new ones, splitting or folding together when
the count differs, while the panel changes colour and the dot moves over. The new
scene comes up on them from 300ms. Going back runs the same way with the words from
the other side. In the extension picture the frame closes round the person in 520ms, a thread runs to the card in 420ms and the card fills in, once. The lines of the setup take 750ms each. With less motion the next
step is there at once, and nothing moves.

Made darker for contrast: the edge of the fields, #7f8488 (theirs is near #bbbbbb),
the placeholder #707070 (theirs #7c7c7c) and the grey text #5f5f5f. The dark colours of
the panels are ours.

## Chronicle, for `slides-onboarding-screen`

Studied from captures of its onboarding, not live: the current one on a light
page, and an older one on a dark page. The captures are a 1512 by 949 window, so
sizes are measured to about 0.8px and colours are read from pixels. On 23
December 2026 the home, pricing and sign in pages were read live, signed out. No
account was made, so no step of the setup was seen live.

- Steps: sign up and a code by email, the name of the workspace, the team (role,
  size, where you heard of it), what you will create, and the plans. The older
  one ends on a choice between pasting text, a prompt and an address.
- Panel on the right: 756 wide, 12px from the edges, #f9f9f9, corners 12px. The
  column on the left is 420px wide, centred in what is left of the page.
- Top left a mark of 24px at 32, 24. Bottom left two lines of 12px on 16px,
  #666666, 48px from the bottom.
- Progress: five lines, 1px high, 9px apart, 20px from the left edge and centred
  in the height. They are 8px wide and grey, #808080. The one for this step is
  18px and black.
- Title: two lines of 24px on 30px, black and #666666.
- Workspace: a field with no box, 40px on 48px, medium. 59px under the title and
  62px above the button. The button is 52 by 32, corners 8px, #757575 until
  there is a name and #0a0a0a after it.
- Team: labels of 12px, 8px above a menu of 36px, 24px between the groups, 30px
  under the title. The menu opens 4px below, 383px high, with lines of 32px.
  Chips are 32px high, 8px apart, corners 8px. "Other" turns into a field of 240
  by 36 on a line of its own, with a cross to close it. Back and Next are 12px
  apart, 32px under the last group.
- What you will create: twelve chips and "Other", as many as you like.
- Plans: 1280px wide, title 28px on 34px. Four cards of 308px, 16px apart, y 210
  to 684, corners 8px and 17px inside. Price 28px, seats in a box of 33px, a
  button of 36px, a line, features of 12px every 26px. One card has a black
  button, a small black label and a shadow. Under them a wide card for larger
  companies, 217px high. Skip is in the top right corner, 48 by 32.
- The row of slides: each is 342 by 192.5, turned -29.8 degrees around x and
  -35.1 around y, with no perspective. On the screen a slide is 280px wide and
  its side 167px high, and the next one is 140px to the right and 64px up. It is
  in another place in each capture, so it moves.
- Team and create show the editor in the same panel instead: a window that runs
  off the right edge and a chat of 213 by 354 over its corner.
- Customers' logos and two badges stand at the bottom of the panel.
- Live, on the home page: buttons change colour in 200ms, linear. The tabs over
  the big picture go on by themselves every 5 seconds, and the same column of
  lines shows how far the page is.

What `slides-onboarding-screen` changes: it starts after the account, so there
is no sign up and no code. There are no customers' logos and no badges. The plan
step has Back beside Skip. Then come three steps of ours: how the first deck
begins, which follows the last step of the older version, the wait, and the
finished deck. The titles use Hanken Grotesk in place of a paid font.

All the slides are our own drawings, eight of them, with our own words. They have an order and colours of their own: black, off white, cobalt, plum, sky, teal, butter and rose. The editor is ours as well: a window in the middle of the panel with one slide, a strip of small slides under it, a line to ask for a change and four dots of colour at its side. Theirs is a window with a chat over its corner. The questions and the lists of answers are written by us.

The motion is ours apart from the 200ms on buttons. The row comes one slide
closer every 4 seconds, and seven times as fast during the wait, with 700ms to
change speed. A step leaves in 130ms and the next comes in over 420ms from 16px
below, the other way round when going back. The panel changes scene in 700ms. A new kind moves the slide in the editor sideways and the next one in, in 620ms. The deck is dealt from the back
to the front, 900ms a slide and 110ms apart, and then sways for 9 seconds each
way. With less motion the slides stand still and steps only fade.

Made darker for contrast: the edges of menus and fields (3.1:1, theirs is about 1.3:1) and the yearly switch when it is off. Chips and plan cards keep their light line, #dedede. A picked chip has a black line, twice as thick. The dark colours are ours.

## Monarch, for `coral-onboarding-screen`

Everything after the email needs an account, so the steps come from captures of
its onboarding, its questionnaire for advice, its bank connection and its goals.
Most are 1440px wide, those of the bank connection and the goals 1512. They are
from the time the product was coral and navy. No account was made. The sign up
page, the login page and the home page were read live, signed out, in December
2026: the brand is orange now (#ff692d) with another font, so only the captures
have this look.

Steps, in the order of the product: what brings you here, about you, how the
trial works, plan, connect the first account, then the questionnaire (a letter,
what matters most, its order, yes or no to all accounts connected, debts,
insurance), then goals (how much in the end, how much each month), a list of
what is going on, and all set.

Layout at 1440:

- Header 64px, white, with a soft shadow. Back at the start, 78 by 38, Save and
  exit at the end, 24px from the edge, 14px text at 500, 4px corners, a light
  line. The name in the middle, about 22px. The progress line is 4px, on the
  bottom edge of the header, coral.
- Question: a round picture of 100px at 128, a title of 24/36 at 500 centred on
  271, text 16/24 at most 665 wide on 308, rows from 356 with one line of text
  and 380 with two.
- Rows 440 by 48, 8px apart, 6px corners, #f0f4f7, a box of 20px at 12px, the
  words at 48px, 16/24 at 500. Two lines make 72. Chosen: #fdf0ee with coral
  words and a coral box.
- Next is 440 by 48, 46px under the rows, 4px corners, 18px text. "I don't
  know" in grey, 29px under it.
- Yes and no: two tiles of 190 with 60 between, an icon of 24 over 16px words.
  The chosen one glows coral inwards.
- Order: "#1" in 12px bold, 32px before the row, a dotted handle, the words at
  34px.
- Letter: 470 wide from 485, picture at 167, title 28px, text from 376.
- Reasons: 374 wide, title 20px on 163, pills of 48 with 16 between from 265,
  chosen in a gradient of pink to coral. Button 40px.
- About you: same column, 14px labels, 40px fields with 4px corners, rows of 48.
- Trial: a band of 144 under the header, coral to purple, with tilted cards. A
  round topped pillar of 48 from 297 that fades out, with white icons, and three
  texts 112px apart. Column 554.
- Plan: cards of 84, 12 apart, from 256, the chosen one with a 1.5px coral line
  and the saving in its corner. Totals in rows of 43.
- Connect: title 24/36 in two lines on 171 and 207, search of 40 at 334, six
  tiles of 157 by 96 with 24 between from 398, the button at 662. Column 518.
- Dialogs 540 wide at 56, 24 inside, 8px corners. Rows of 58 with a round mark
  of 32. Syncing: two circles of 48 with dots between, lines 56 apart that fade
  at both ends. Done: a green circle of 60 and rows of accounts.
- Goals: 500 wide, lines 148 apart, a picture of 40, "#1" and a name, a field of
  40 at 452 wide. Each month: a grey bar of 48 with the total in green 20px.
- The wait: a dialog at 116, 380 high, over the page tinted to #9fa9bf.

Colours: text #0b2360, coral #f07c6f, rows #f0f4f7, chosen #fdf0ee, grey words
#5f6c88. White on that coral is 2.69 to 1 and coral words on #fdf0ee 2.41.

Motion read live: colours change in 0.1s ease-out, links in 0.2s, and a line
draws and undraws while the app loads. The captures are still, so these times
are ours: a step fades and slides 16px in 280ms from the side it lies on, the
line under the header grows in 450ms, the sun in the picture climbs in 900ms,
rows glide in 180 to 200ms while they are put in order, the sun in the band
comes up once in 1.6s, a new line of the wait comes every 1.1s and moves in 450ms,
and the paper on the last page falls once in 2.2 to 3.7s.

What ours changes:

- White and coral text needs a darker coral: #cc4839 for buttons and ticks (4.6
  to 1), #b5402f for words (5.1). The pills and the band are darker too. Fields
  and boxes have a line of at least 3 to 1. Plan cards and outline buttons keep
  a light line, #e3e8ee. A chosen plan has a coral line of 2px, a chosen tile one of 1.5px.
- One progress line for everything, where the product starts a new one for the
  questionnaire and for goals.
- A drawn landscape in place of the photo of a person, and hills with a sun in
  the band in place of its tilted cards. No ratings, awards or
  reviews in the band, it says how long the trial is.
- No card fields. The app opens its own checkout.
- Left out: email check, "how did you hear about us", testimonials, the estate
  question.
- Added: errors on every field, a failed connection with ways on, a search that
  finds nothing or does not answer, an account added by hand from the search,
  the list of connected accounts with a total, goals of their own, and how long
  each goal takes.
- A button that is not ready can be pressed and says what is missing.
- DM Sans in place of the product's font. Its widths are within 2%.

## Suno, for `neon-onboarding-screen`

The home, pricing and sign in pages were read live, signed out, in December
2026: computed styles, colour variables and the keyframes in their styles.
The onboarding address sends a signed out visitor to sign in, so the steps
come from captures of its onboarding, taken in a window 1512 by 949. No
account was made.

Steps, in order: birthday, how they would describe themselves, profile with a
picture, a username and a name, genres. Then the app opens. Plans and an
invite dialog are pages of the app. An older version had three dots.

Layout at 1512:

- One column 500 wide, centred. The content is centred in the window with
  about 11px more above than below.
- Logo 24px high, 24px from the top, at x 278, in a container of 956.
- Title 48px on a 52.8px line, a light condensed serif. 7px to a line of 18px
  on 27px. 48px to the content, 48px to the button, 32px to the dots.
- Dots 10px with 8px between. The current one is 32 wide and white, done ones
  #545356, coming ones #1f1f21.
- Button 56 high, full width, a pill, 17px at weight 500. Half as strong while
  it cannot be used.
- Birthday: three fields 196, 140 and 140 wide, 54 high, 12px apart, radius 8.
  Labels 13px. The list opens 5px under the field, 201 high, rows of 40.
  Typing filters it.
- Describe: six radios of 24px with a 2px ring, 40px apart, labels 18px.
- Profile: picture 116, two buttons 44 high with 32px at the sides, fields 52
  high, radius 10. An error is 12px, red, at the end of the label's line.
- Genres: chips 40 high, 16px at the sides, 8px apart, 12px at weight 500.
  Chosen ones are white with dark text. The last one adds a genre.
- Plans: three cards 394 wide, 25 apart, radius 24, 24px inside. Name in the
  serif, 24px price, button 56 high, features 28px apart. The popular card has
  a pink line that fades on the way down.
- Invite: card 500 by 315, radius 32, title 32px, text 14px on 20px, link
  field 54 high.

Colours: page #101012, text #f7f4ef, chips and quiet buttons #17171a, card
#1c1c1f. Glows: violet #240331, magenta #380d30 to #401429, orange #53221c.
Button: #e04a27 with pink #e43a7c rising from the bottom at 37% and amber
#e16b1e at the start and in patches at the top, under white specks. Error
#f8441b. Behind the plans #7b342a turns into #775926 and is gone at half the
height.

Motion:

- Theirs, from the styles: on hover the texture of a button drifts through
  five positions in 100s. A glow in the corner moves from -6%, 4% to 6%, -4%
  and grows to 1.12. Colours change in 75ms.
- Between captures the glows stand in other places and other colours lead.
- Ours: a step leaves in 140ms and the next comes in 24px from its side in
  420ms. The dots stretch in the same time. Two glows turn once in 62s and
  74s and drift in 13s, 19s and 23s. With each step they take a new place in
  1.6s, and come to the middle while things get ready. The paint of the
  button drifts in 28s and moves 3% more on hover. The bars on the waiting
  page play in 1.9s.
- Nothing is blurred while it moves. The glows are gradients with the fall of
  a blur, under a still tile of grain.

What ours changes:

- Its fonts are not free. Noto Serif Display at 62.5% width, 50px, and Inter
  Tight stand in for them. The serif has thinner hairlines.
- White on the orange measured about 4 to 1. A darker pool behind the words
  brings it over 4.5.
- Field lines are lighter, #6b6a6e, for 3 to 1, on the invite link too. Theirs are close to #232325
  on the birthday.
- Plans and the invite are steps, so there are six dots. A wait and a last
  page follow.
- A way back, a button that pauses the light, a message when nothing is
  picked, and a wait on every button that saves.
- The glows stand in the other two corners, the top end and the bottom start.
- The paint of the button is ours: amber at the start, a wide red orange pool
  behind the words and rose at the end. White measured 4.7 to 1 on it.
- The picture of a profile without a photo is leaning rings in two colours.
- The genres, their order and all the sentences are ours.
- A save that fails on the plans says so in the card that was pressed, on a
  ground of its own, so the light behind it does not weaken it.
- The light mode is ours: cream paper, peach, pink and lavender glows, and
  the same button.

## Revolut Business, for `midnight-onboarding-screen`

Nothing of the product was seen live. In December 2026 its public site, its
business site, its help pages and its developer pages all answered with a
security check, and were left there. No account was made. The steps, the layout
and the sizes come from captures of its onboarding, taken in a window 1512px
wide. Its interface package, `@revolut/ui-kit` 14.16.2, is public under Apache
2.0. It was read for colours, breakpoints and times. No code was copied.

Steps in the captures, in order: country, legal form, the company, registered
address, role, what it does, industry, how it sells, owners, documents, upload,
and a list of what is still to do. Ours adds money coming in, a review and a
page after sending, and asks who the customers are.

Layout at 1512:

- One column of 628 in the middle. The back arrow stands at 38 from the top, on
  its centre. The title is 24/30 bold with its centre at 75. The text under it
  is 14/20.
- The first field starts at 106 without a text, 134 with one line and 154 with
  two.
- Fields 56 high, 16px corners, 16 apart, white at 14% over the page. The label
  is 12px on top and the value 16px. Help is 12px under the field, 16 in.
- Panels have 16px corners and white at 10%. Rows are 52 with one line, 76 with
  an icon in a 40px circle or a "Suggested" tag of 18px, and 56 with a 20px
  tick box. An owner is about 94.
- The button is a white pill of 343 by 52, 24 from the bottom, with a white
  shadow under it (0 3px 8px at 45%). It is #4d4d4d while it waits for an
  answer. A second one stands 16 above.
- On the first step the legal text is 12px, 32 above the button. The link for
  invited people and the language are under it.
- The list of legal forms opens 8 under its field: #3c4650, 16px corners, 343
  high, a 56px search and rows of 46.
- Dialogs are 400 by 640, 24px corners, #212c37, with a 36px round search and
  panels of about #303a42. The title moves into the bar at 16px when the dialog
  scrolls.
- Upload: a card of 126 with a dashed area of 94 in it, then 76px for each file.
- The list of what is to do: a 40px title in very heavy capitals, a bar of 280
  by 4, and 76px rows with a line in orange.

Colours: page #000d1a, light #002f5d, accent #6fa0ff, warning #ff9f0a, danger
#ee4a59, success #1ac097. The light page is #f5f5f5 with white panels at 66% and
#4275db as the accent. Its breakpoints are 400, 600, 840, 1200, 1600 and 1920.

Motion, from the package:

- Times of 100, 200, 300, 450 and 900ms, with cubic-bezier(0.15, 0.5, 0.5, 1).
- The light is three circles, half the window wide and 500 to 800px, that drift
  on a 16s round.
- Colours change in 300ms and the label of a field moves in 200ms. A waiting
  row fades in and out in 1500ms.
- The note that somebody was added comes in 300ms and goes a little too far
  first.

Ours, as the captures are still: a step fades and slides 24px in 300ms from the
side it lies on. Messages and new rows rise 8px in 200 to 300ms. On the last page the lines of a form are ticked 110ms apart, and a seal with the mark comes down on it in 300ms. For less motion only the fades
stay and the light stands still.

What `midnight-onboarding-screen` changes:

- Our own words, mark and drawings. The last page has a ticked form with a seal in place of their slab with a logo, and a title in small letters.
- The flags are drawn by us, 43 of them, with only what can be seen in a circle of 24 to 40px. Another country shows its code.
- A count, "4 of 12", stands across from the
  arrow.
- Fields have a 1px line, for a contrast of 3 to 1 with the page. In light it is #6f7b89, 3.2 to 1 on the glow and 4 to 1 on the page. The product has none. Panels and rows have no line, as there. The dashed line, the accent, the label of a waiting button and the
  field that can't be changed are lighter for the same reason.
- The box for news starts empty.
- The address has a city.
- The country search, the company search with its results, the customers and the
  amounts were not in the captures or only partly. They are designed by us from
  the parts above.
- The review, with every answer and a mark on what is missing, is ours. So is
  the page after sending, which takes the bar and the rows of the to do list.
- Rules for each answer, shares that can't pass 100 percent, a message for every
  failed save, search and upload, and trying again are ours.
- Light is ours. It starts from the public light colours, with a bluer page, a
  pale blue light and a darker accent.
- The page behind a dialog is darker, 60% black where the product has about 42%.
  That is the kit's own dialog.

## What Plain does with it

- Fifteen screens, one section each above. Each one brings its whole flow: every
  step, the errors, the waits and the last page.
- Going back keeps the answers in all of them, and a save that fails says so on
  the step it happened on.
- Text fields, selects, checkboxes, radios and switches have a line of at least
  3 to 1, darker than most of these products. Cards and rows with a label keep
  the product's own light line.
- The drawings, the pictures and the words are ours. No customer names, ratings
  or numbers of users.
- The motion between steps is ours where it could not be seen.
