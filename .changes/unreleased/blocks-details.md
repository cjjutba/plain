---
type: breaking
---

Smaller changes to the blocks. AuthLink needs an `href`. `href` on an Invoice, `created` on an ApiKey, `renews` on a Plan and `limit` on a Usage can be missing, so check them where you read them. `kind` on an Activity and `status` on an Invoice can be any string. EventCalendar with `onPick` draws an add button of its own, and `addButton={false}` leaves it out. The auth forms head themselves with an h1 and other blocks with an h2, so check a page that has its own h1, and any test or style that looks for `data-slot="card-title"` in a block.
