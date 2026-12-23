---
type: breaking
---

`value={undefined}` on DatePicker now means empty. Leave `value` out to let it keep its own date. A second click on the picked day keeps it, and people clear it with Clear. `name` posts yyyy-mm-dd. `calendar={{ required }}` is a type error: pass `required` to DatePicker itself.
