# What to build after auth, onboarding and workspace

Read on 23 December 2026, from public pages only. Nine surveys covered 24
fields and kinds of screen, and a tenth read who sells what. They used searches,
page text, stylesheets, public source code and captures. Nobody opened a
product in a browser, so no motion here is measured. Measure each product live
before building from this list.

"Evidence" below means a page with a number or a fact on it. "Opinion" is
ours. A detail marked "from memory" was not seen this time.

## The ranking

| | Category | Verdict | Why |
| --- | --- | --- | --- |
| 1 | Booking | Build next | Its pages are public by nature, so most can be measured live. 10 to 12 looks that share nothing. Nobody was found giving a whole flow for free. |
| 2 | Money | Build second | The widest gap in free code for a serious product. It needs chart parts first, and care not to help scammers. |
| 3 | Developer console | Build third | The buyers already install shadcn kits, and it is the best paid app. It needs three heavy parts, and several products need an account. |
| 4 | Billing and upgrades | Then this | Every paid app needs it. Build whole flows only: pay, declined, change, cancel, win back. Single parts are already free. |
| 5 | AI studios | Then this, a bet | The emptiest shelf and the best looking previews. Nobody was found asking for the code by name, and it needs sample pictures, clips and songs. |
| 6 | Long applications | Later | Loans, tax, visas and insurance share one flow that nobody gives for free past the form. The looks are quiet, about 8. |
| 7 | Settings and admin | Later, led by admin | Settings pages alone are crowded. Roles, single sign-on setup and audit logs differ in how they work. |
| 8 | Commerce | Later | Demand is the strongest here, but so is the supply. Only a shop with refused cards, late parcels and returns would add anything. |
| 9 | Practice and lessons | Later | 8 to 10 very different looks. No sign that people would pay, and the best known ones live on drawings we can't copy. |
| 10 | Agent runs and reviews | Fold into the console | Parts are free everywhere. Take run, log and review screens, and leave node editors out. |
| 11 | Publishing for creators | Small batch, maybe | Six good looks, but the full products are free and open source. |

Not worth a category:

- **AI chat.** shadcn/ui ships the parts itself since October 2026, and
  assistant-ui gives away chats that look like ChatGPT, Claude, Gemini, Grok
  and Perplexity.
- **Dashboards.** The most crowded shelf there is. Build charts as parts,
  because money and the console need them.
- **Pricing pages.** Three plans in a row is the generic template. Take in-app
  upgrade screens and put them in billing.
- **Emails.** React Email gives away official sets and about 18 brand
  recreations. Six to eight plain emails (payment failed, trial ending) could
  ship beside billing.
- **Notifications.** The feed is the inbox we have, the preferences are one
  table. Put both in settings and admin.
- **Search and command.** Command menus are everywhere. Results pages with
  filters are thinner, so build `filter-panel` and `result-list` for booking.
- **Empty and error pages.** They differ by a picture and a joke, which we
  can't copy. Make empty, failed and offline states a rule for every screen.
  Status pages can be a small group beside the console.
- **Health.** The best sites refuse to be read, MIT kits cover the clinical
  parts, and a wrong colour on a test result can hurt someone.
- **Real estate.** One layout, a map beside cards, and every screen needs
  photos of homes.
- **Food and logistics.** Three buyers with nothing in common. Put order and
  parcel tracking into commerce.
- **Hiring.** The pipeline is the board and table we have. The application form
  belongs in long applications.
- **Social feeds.** A feed without a server is a picture, and the big ones share
  one column. Events are the good part, and they are in booking.
- **Music and video streaming.** Beautiful, and few teams build one.

## Why booking comes first

This is a judgement. The market survey put money first and booking third,
because nobody asked for travel among 434 block requests on shadcn's board.
Three things outweigh that.

1. **It can be studied properly.** A booking page exists so strangers can use
   it. Cal.com, Calendly, SavvyCal, Luma, Partiful, Trainline, Fresha, Airbnb,
   Google Flights and TableCheck all answered a plain request. Our bar is the
   layout and motion of the live product, and most money products can only be
   seen in captures. Mercury's demo and the trading apps are the exceptions.
2. **There are signs of buyers.** WordPress's own counts give LatePoint 100,000
   active installs, Amelia 90,000, Bookly 60,000, Simply Schedule 50,000 and The
   Events Calendar 600,000. A paid React booking template, Chisfis, shows about
   1.3K sales in its latest listing. WordPress owners are not React developers,
   so this proves that businesses need the page, not that they want ours.
3. **The free drop-in is dead.** Cal.com's React booker is marked "no longer
   maintained" and still had 237,513 downloads in the last month.

It is also the cheaper start. Eight of the twelve looks need no map and no
photographs, and the calendar, date picker, stepper and drawer exist already.

What would change the order: if CJ wants the most serious looking set for
people building companies, take money first. The two are close.

### Evidence, and where it is

| Fact | Source |
| --- | --- |
| Cal.com's booker is not maintained | https://coss.com/docs/atoms-deprecated/booker |
| 237,513 downloads from 23 November to 22 December | https://api.npmjs.org/downloads/point/last-month/@calcom/atoms |
| Cal.diy is MIT, 51,056 stars, so sizes can be read from code | https://github.com/calcom/cal.diy |
| Active installs | https://wordpress.org/plugins/latepoint/ https://wordpress.org/plugins/ameliabooking/ https://wordpress.org/plugins/the-events-calendar/ |
| Chisfis sales. Older snapshots say 700 to 900 | https://themeforest.net/search/responsive%20booking%20system |
| 18 of 250 templates on Lovable's page mention booking, dashboards 15, shops 15, counted by words | https://lovable.dev/templates |
| Calendars got 377 votes on shadcn's board, travel none | https://github.com/shadcn-ui/ui/discussions/3214 |

Against it: no thread was found where a developer asks for booking screens that
look like a named product. A plain slot picker is common. The value is in what
the free ones leave out: the slot that somebody just took, the hold that runs
out, approval, rescheduling, and a refund shown before you cancel.

## Who else is out there

The shadcn directory lists 673 registries. No kit was found that rebuilds many
real products as whole, working screens. The nearest:

| Who | What | Price |
| --- | --- | --- |
| [Joinery](https://joineryui.com/pricing) | 77 linked screens in one look, near our workspace, billing and agent screens | $99 once |
| [shadcncraft](https://shadcncraft.com/apps) | 9 whole apps in one look, a bank of 40 screens and a home loan among them | paid |
| [Caliper](https://caliperui.site/templates) | templates of 5 to 8 screens | $79 each |
| [assistant-ui](https://www.assistant-ui.com/examples) | copies of five known chats, chat only | free |
| [mozaika](https://mozaika.design) | 550 themes, most named after real products, no screens | not checked |

Bot checks hid ThemeForest's pages, Creative Tim and shadcnblocks, so they were
judged from search results or not at all.

People do want screens that look like a real product.
[awesome-design-md](https://github.com/VoltAgent/awesome-design-md), design
files written from real brands, has 144,720 stars since March 2026.
[replica-skill](https://github.com/Jakeschincariol/replica-skill), which rebuilds
an app without its brand, has 12,798 since October. This is the best evidence
for Plain's idea, and also its biggest rival, because an agent now gives a rough
copy for free. Errors, waits, keyboard use and the last step are where we have to
be better.

Two changes to plan around:

- [Tailwind Plus closed to new customers](https://tailwindcss.com/blog/tailwind-is-joining-shopify)
  on 9 September 2026.
- [shadcn/ui made Base UI its default](https://ui.shadcn.com/docs/changelog) in
  July 2026. Plain is on Radix, which shadcn still supports.

## 1. Booking

One category for appointments, events, stays, trains, tables and seats. Each is
thin alone, and all of them share a flow.

**The flow.** Choose what. Choose when. Choose exactly which seat, room or
person. Hold it. Say who you are. Pay or confirm. Get proof. Change or cancel.

**States every look needs.** Nothing free, with the next free day. The slot went
while you looked. The hold ran out, and what you typed is kept. Card declined.
Price changed. Waiting for approval. On the waiting list. Rescheduled, with the
old time struck through. Cancelled by you, and by them, with the refund.

**Parts to build first.** Components: `time-slots`, `day-strip`,
`timezone-select`, `guest-counter`, `countdown`, `rating`, `ticket`, `qr-code`,
`photo-grid`, `seat-map`, `map`. Blocks: `booking-calendar`, `booking-form`,
`booking-summary`, `booking-confirmed`, `booking-changes`, `price-breakdown`,
`filter-panel`, `result-list`, `rsvp-panel`, `service-menu`, `fare-picker`.

**Maps and photos.** Draw our own street plan in SVG as the default, so no
screen depends on a server. A second item can use MapLibre with
[OpenFreeMap](https://openfreemap.org), which is free, needs no key and allows
commercial use with credit. Photos are a prop and never part of an item. The
demos can use CC0 pictures saved on our own server.

**Build list, in order.** For a first batch of six take `slot`, `cover`,
`overlay`, `coach`, `atrium` and `mirror`. Ports are a suggestion that follows
the workspace set.

```
name | ports | product | mode | what makes it itself
slot | 9540-9541 | Cal.com | light and dark | One bordered card that grows sideways. Facts in 280px, the month in 480px, and picking a day opens a third 280px column of times, so 760px becomes 1040px in 300ms. The form step goes back to 340 plus 420, then a small centred receipt. Grey, Inter, almost no colour. Slot taken, needs approval, reschedule with the old time struck through, cancel with a reason. Sizes can be read from the MIT code.
cover | 9542-9543 | Luma | dark, tinted by the event | A square poster in a 330px column glows onto the page through a blurred copy of itself, and the page takes its tint and title font from the event. Date and place are two small tiles, the register card sits on glass. Look, register, the host's questions, then going, waiting for approval or on the waiting list, and a ticket with a code. Sold out and already registered.
overlay | 9544-9545 | SavvyCal | light | You book on a week grid, not a month. The host's free time is drawn as open blocks, and a switch lays your own calendar over it so clashes show at once. Click in a block, drag to move it, and the form opens beside the grid. Inter with a clear blue, seven columns, a line for now.
coach | 9546-9547 | Trainline | light | Deep navy with mint and pale lilac. A day is a ladder of trains with Earlier and Later at its ends (from memory), each row two times, a length and a price. Then the fare, a drawn coach where you pick a seat with the arrow keys, travellers, pay, a ticket with a code. Cancelled train, missed change, refund.
atrium | 9548-9549 | Airbnb (the guest side) | light | Photo cards with 12px corners on white and a map with price pills. Hover a card and its pill turns dark. The search is one long pill in three parts that opens in place, and the listing has a five photo grid with a reserve box that follows you down (pills and box from memory). Search, listing, dates that clash, request, pay, trip, change, cancel with the refund first.
mirror | 9550-9551 | Fresha | light | A salon page that works as a price list. Services with length and price on the left, a basket on the right that keeps the total in view (from memory). Then who does it, then the day as a scrolling strip with times, then checkout with a deposit and the cancel rule. Near black on white with one violet, big photos only at the top.
fold | 9552-9553 | Calendly | light | A white card half the page wide on pale grey, cut in two by one line, with a grey ribbon folded over the corner. A heavy navy title and icon rows on the left, a bare month of round days on the right. The picked time splits in two and its right half becomes Next (from memory). A paid meeting adds a card step. Close to slot, so make the split and the ribbon count.
confetti | 9554-9555 | Partiful | dark and light | An invite treated as a toy. A loud theme fills the page, an effect drifts over it, and the title is in a display face you choose. The answer is three big emoji buttons (from memory), and your pick brings the guest list to the front. Make it, share it, answer, see who is coming, the host's text to everyone.
supper | 9556-9557 | TableCheck | light | Party, date and time as three fields in a row, then times as chips under each room or course. Choosing the set menu is part of the booking, and a deposit is explained before the card form. White with purple, 8px corners, tight rows. A full night offers a bell for a cancelled table.
fares | 9558-9559 | Google Flights | light and dark | A flight is one quiet row that opens in place into a drawn line of legs and waits, so you never leave the list. Above it a bar says low, typical or high, and a grid sets dates against dates (bar and grid from memory). Leaving flight, return flight, booking options, tracking a price. Thin lines, 16px corners, one blue.
band | 9560-9561 | Booking.com | light | A dark blue band with the search bar in a thick yellow frame hanging over its edge. Dense rows with a score in a blue square. Checkout is a numbered line with the summary beside it, and it says in words what you pay today and what cancelling costs. Room gone, price changed, payment timed out. Its site does not answer a plain request, so expect captures.
arena | 9562-9563 | SeatGeek | dark | Black with a dark red glow. The event page is split between a drawn venue and a list of tickets, and pointing at one lights the other. Seats are coloured by how good the price is (map from memory). A pick starts a countdown, the end is a ticket. Draw a theatre of a few hundred seats, not a stadium. Its site shows a bot check, so expect captures.
```

**Pro later.** Two good ones: a scheduler for a small team (links, hours,
reminders, the public page) and an events app (pages, tickets, check in at the
door). Both need a database and a calendar connection, and no licence or partner.

## 2. Money

Accounts, moving money, cards, budgets, investing and identity checks.

**Evidence for.** Finance is the fourth sector in
[State of JS 2025](https://2025.stateofjs.com/en-US/usage/), with 1,691 people.
[Sure](https://github.com/we-promise/sure) has 19,693 stars and
[Maybe](https://github.com/maybe-finance/maybe), now archived, has 54,146.
AlignUI sells one [finance template for $149](https://pro.alignui.com/templates/finance-banking).
Mercury's designer writes that its
[public demo](https://mercury.com/blog/designing-in-the-open) always reflects the
current product.

**Evidence against.** The best free shadcn finance template found has 111 stars.
Finance has 24 votes on shadcn's board. The stars above are for whole apps, not
kits. shadcncraft already sells a bank with 40 screens.

**The gap.** No free set was found with sending money through approval, failure
and receipt, or cards from create to cancel, or an identity check with its
failures. Crypto is the exception, its parts are free and good. `petal` and
`tide` are in the list for how they look and move, not because the code is
missing.

**The flow.** Home. Who gets it. How much, with rate, fee and arrival. Review.
Approve with a passkey or a code. Wait. A receipt with each stage timed.

**States every look needs.** Wrong account number, name does not match, not
enough money, over the limit, the rate ran out, approval failed, held for a
check, needs a second person, sent back by the bank.

**Parts to build first.** Components: `amount`, `money-input`, `payment-card`,
`sparkline`, `price-chart`, `qr-code`. Blocks: `account-list`,
`transaction-list`, `transaction-detail`, `recipient-picker`, `transfer-form`,
`transfer-review`, `transfer-status`, `card-create`, `card-controls`,
`document-capture`, `phone-handoff`, `check-result`, `order-ticket`,
`budget-list`.

**One rule more.** A page that looks exactly like a named bank is what a scammer
needs. Change the card art, the main colour and the wording further than we do
elsewhere, and never ship a bank's sign in and transfer as one matching set.
`lime` and `midnight` follow the onboarding looks of the same products, so an app
can use both. They add no new look.

**Build list, in order.** For six take the first six.

```
name | ports | product | mode | what makes it itself
ledger | 9570-9571 | Mercury | light | A pale sidebar at 14% of the width and a row of pill actions over two quiet cards, the balance with small raised cents. New card splits the page in half: a labelled form on the left, a lavender half where the card fills in as you type. It ends on the card alone with one rule to switch on. Home, transactions with a side panel, send, cards.
lime | 9572-9573 | Wise (sending money) | light | A bare white page with a four step line and one column about 35% wide. The amount is the biggest thing on it, in heavy forest green, with lime pills to change each line. Approval is a dialog in condensed capitals with a failed state and another way to try. It ends on a receipt with four timed steps and a repeat button.
passport | 9574-9575 | Persona | light | A narrow card per step on a plain ground, one job each: why, country, document, front, back, selfie. A frame over the camera with live hints, and a QR code to carry on by phone. Waiting, passed, expired, blurred, and a person is looking at it, each with its own end. The look is from memory and its home page shows a bot check, so study its public demo first.
petal | 9576-9577 | Uniswap | light and dark | One 480px card in the middle of nothing. Two large amounts on soft grey, a round arrow that flips them, and one full width pink button whose words say what is wrong. Picking a token opens a tall search dialog. Review, waiting for the wallet, sent and failed all happen in place. Live signed out.
iris | 9578-9579 | Kraken | light | A lilac grey ground with three white floating parts: a thin rail, the middle, and an order box that never leaves the right side. A big balance over one purple line that runs behind the rail. Rows of small cards with sparklines, then a ranked table. Buy, sell and convert swap inside the same box, with 25, 50 and 75 percent and max.
midnight | 9580-9581 | Revolut Business (transfers, cards, bills) | dark | Near black with a navy glow from the top left, see-through grey panels and white pills. Transfers is a table where a row opens a panel with the amount, the status steps in green and the approvals. Paying a bill puts the file at 55% on the right while the fields fill on the left.
tide | 9582-9583 | Hyperliquid | dark | A trading desk in 12px text on blue black with thin lines and one mint accent. Chart, order book, order form and positions fill the window with no page scroll. The numbers do the moving, colour changes take 0.12s. Pick a market, set size and price, confirm, watch it fill, close it. Needs a candle chart. Live signed out.
cobalt | 9584-9585 | Revolut (stocks, on the web) | light | Two panes, facts at 40% and a chart at 60%, with a pill range switch under it. Buying is two grey fields stacked with a small arrow joining them, the limit price in its own dialog, one wide indigo button. The order sits in a list until it fills. A place for the risk text on every step.
dusk | 9586-9587 | Copilot Money | dark and light | Personal money with a coloured emoji for each category and rounded cards. Its own idea is the fix queue: two or three small cards that say what looks wrong, with Dismiss and Fix both. Budgets as bars or rings that fill, and a month you can page through. The queue is on its site, the rest is from memory.
citron | 9588-9589 | Ramp | light | Warm off white, black type and one yellow action. An expense arrives by itself with a missing receipt, gets the receipt, then moves through approval to paid. Bills use the same path with the file beside them. From memory and hardly public, so last.
```

**Pro later.** A bank for a small business: accounts, transactions, sending,
cards, bills, approvals. Strong as an app, but it ships with a pretend bank, since
a real one needs a licensed partner.

## 3. Developer console

Deploys, logs, errors, databases, webhooks and flags. One category in three
groups: ship it, watch it, and data. A build log belongs to the first and a
runtime log to the second.

**Evidence for.** Technical tools is the largest sector in
[State of JS 2025](https://2025.stateofjs.com/en-US/usage/), with 4,210 people.
[Supabase](https://github.com/supabase/supabase) has 116,342 stars,
[Uptime Kuma](https://github.com/louislam/uptime-kuma) 95,861 and
[Coolify](https://github.com/coollabsio/coolify) 68,604. Drizzle calls its
embeddable table editor its
["main source of sustainable income"](https://orm.drizzle.team/drizzle-studio/overview).
[@pierre/diffs](https://api.npmjs.org/downloads/point/last-month/@pierre/diffs),
which draws a diff, had 28.8 million downloads in a month.

**Evidence against.** The requests are few and old.
[Log streaming](https://github.com/shadcn-ui/ui/discussions/3201) got 10 votes in
2024. Stars show that people run these products, not that they want the screens.
Free official parts are arriving: [Neon UI](https://ui.neon.com) has a SQL
runner, a schema explorer, a branch diff and a log viewer, and
[Vercel](https://vercel.com/docs/platforms/platform-elements/blocks/custom-domain)
has domain and DNS blocks.

**The gap.** Nobody was found with one joined flow from deploy to log to failure
to rollback. A loose SQL editor would lose to the free ones. The flow would not.

**The flow.** Connect. Set variables. Deploy, with steps and streaming lines.
Fail, with the line marked. Fix. Promote. Add a domain and wait for DNS. See
errors rise. Roll back. A banner stays that says new pushes are held until you
undo it.

**Parts to build first.** `log-view` (streams, follows, folds, stays fast at
10,000 lines), `diff-view` and an editable `data-grid` carry the category. Then a
chart, `json-tree`, `log-table`, `query-bar`, `facet-list`, `record-panel`,
`deploy-steps`, `rollback-dialog`, `env-table`, `domain-setup`, `diff-review`,
`table-editor`, `sql-editor`, `webhook-list`, `flag-table`. Wrap a free editor
and a free diff package, and don't write our own.

**Build list, in order.** For six take `strata`, `patch`, `frames`, `receiver`,
`yard` and `gilt`.

```
name | ports | product | mode | what makes it itself
strata | 9600-9601 | Vercel | light and dark | A deployment is a stack of folded cards with the time at the right of each. The log is mono rows where a warning is filled pale amber and an error pale pink. The production tile shows a picture of the site beside small capital labels. Build, fail, fix, ready, promote, add a domain, watch live logs, roll back, and the banner that new pushes stay off.
patch | 9602-9603 | GitHub (pull request) | light and dark | Tabs for conversation, commits, checks and files. A file tree at the left and stacked diff cards at the right, comments go between lines and wait until the review is sent. The merge box turns from grey to green as the checks finish. Read, comment, ask for changes, checks fail, approve, merge, delete the branch. Fully live. A pair with thread-issue-screen, so share its look.
frames | 9604-9605 | Sentry (issue detail) | light | A feed of errors with a small trend in each row, then one error with its event graph, the stack trace with the failing line open and breadcrumbs under it. A sidebar for activity and linked work. Warm purple greys on #f8f9fa, set in Rubik. Feed, issue, assign, resolve, came back.
receiver | 9606-9607 | Hookdeck Inspect | light and dark | A test address on top, a list of requests with status and time at the left, the chosen one at the right as folded cards for headers and body. JetBrains Mono, warm greys, one strong blue, 6px corners. New rows drop in at the top. Copy the address, wait, first request, read the body, send again, failed, turned off. Live without an account.
yard | 9608-9609 | Railway | dark | The project is a map: service cards on a dotted canvas, dashed arrows between them, a disk tucked under its database. Click a card and a wide sheet slides over the map with deployments, variables, metrics and settings. Violet on blue black. Add a service, set variables, deploy, crash, open the log, redeploy. The pictures in its docs are from January 2025, so measure again.
gilt | 9610-9611 | PlanetScale | dark | A database change handled like a pull request. The table's SQL is a card with a gold edge, a dropped column is a red line, three square tiles count created, altered and dropped tables. Branch, change, open a deploy request, review, queue, progress, apply, then 30 minutes to undo with the clock on screen.
cells | 9612-9613 | Neon | light and dark | Three panes: a list of tables, a grid with the type beside every column name, and a form for the chosen row. The SQL editor sits over its results with one tab per statement and shows time and rows. Thin grey lines, square cells, one black button. Open a table, filter, edit, save, write SQL, an error at the word, history.
hatch | 9614-9615 | Stripe Workbench | dark, over a light app | A dark panel that slides up from the bottom and can go full height. Tabs on top, events in mono at the left, a JSON tree at the right, a shell line along the bottom marked read only. Open, filter, open an event, send it again, see the result.
conveyor | 9616-9617 | Buildkite | light | A tree of steps at the left that can be grouped by state, and a main area that switches between summary, canvas, table and waterfall. F jumps to the next failure and J follows the build. Start, follow, a step fails, read its log, retry only that step, wait for a person, pass. Bun's builds are public, so it can be measured live.
probe | 9618-9619 | Hoppscotch | dark and light | Everything on one dense page at 11 to 13px: icon rail, method and address on top, tabs for params, headers and body, the answer below with status, time and size (layout from memory). 4px corners, Inter and Roboto Mono, an accent the user picks. Write, send, wait, cancel, read, save, switch environment, copy as code. Live, and the source is MIT.
levers | 9620-9621 | LaunchDarkly | light | A row per flag and a column per environment, each with an On chip, a count of checks and a thin two colour bar for the share each version gets. Open one for its rules, read from top to bottom. Create, on in staging, give to 10 percent, raise it, guard against errors, all on, archive.
facet | 9622-9623 | Datadog (log explorer) | light | Search on top, a tall column of facets with counts, a histogram by level, then dense rows, and a wide panel over the right for one log. Clicking a field adds it to the query. Search, facet, group into patterns, open one, save the view, make an alert.
```

**Pro later.** The strongest of all: a console for your own platform, with
projects, deploys, logs, domains, keys, usage, billing and team. It uses the auth,
settings and billing screens as they are.

## 4 to 6, in short

**Billing and upgrades.** Start with Descript (a page in two halves), Shopify's
checkout, v0's credit card of credits, Ghost Portal (a popup over any site) and
Slack's offer dialog. Card fields are always a slot for Stripe, Paddle, Polar or
Adyen. Never ship inputs that take a real card number. Paddle already gives
[17 parts](https://developer.paddle.com/sdks/components.md), and
[Billing SDK](https://github.com/dodopayments/billingsdk) is GPL-3.0, so take
nothing from it. Its steps go into every Pro app, so build it before the first
one.

**AI studios.** Start with Midjourney, Suno, Krea, Runway and Leonardo, because
they share a prompt bar, a feed, a full view and a player. Timelines come after,
canvases last. For it: [open-higgsfield](https://github.com/wide-trace/open-higgsfield),
one prompt bar and one gallery, has 12,376 stars since August. It shows no
licence, so take no code from it. Against it: shadcn
[left out](https://ui.shadcn.com/docs/ai-elements) its image, audio and canvas
parts because "the numbers are low". It could be a Pro app with queues, credits
and refunds.

**Long applications.** Include a product only if it has at least four of these:
save and return, rules that end the path, proof to upload, check and sign, and a
decision afterwards. That keeps it apart from onboarding, where you always get in.
Start with IRS Direct File, whose
[code](https://github.com/IRS-Public/direct-file) is CC0, then Lemonade and
Dropbox Sign. Take GOV.UK's steps but not its identity, since a lookalike
tax page helps scammers. A Pro app would add the desk that reviews and decides.

## Before the first screen of a new category

- Read the product live and write its numbers in a research file of its own.
  Everything marked "from memory" above has to be seen first.
- Don't book anything to see the last step. A real person gets that booking.
  Read it from the docs, the open code or captures.
- Build the shared parts before the screens are handed out. Twelve agents who
  each draw their own time slots would give twelve versions.
- Add the category to `SCREEN_CATEGORIES`.
- Keep the owner's side (the back office, reminders, payouts) out of the free
  screens if it may become Pro. What is pushed to the public repo is MIT for good.

## What could not be checked

- Reddit blocked us, X was not checked, and no public search volumes were found.
- No kit publishes its sales by category.
- npm counts include build servers and coding agents. Use them to compare, never
  as a number of people.
- Several products refuse a plain request: Booking.com, SeatGeek and Persona's
  home page from the lists above.
- That people would install a category because it looks like a named product is
  still a belief. Installs per screen, once the auth and onboarding flows are out,
  would tell more than this file.
