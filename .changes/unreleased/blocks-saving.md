---
type: fixed
---

Undo of several deleted rows no longer mixes them up when your server answers them in another order. Rows that keep their id may come in any order. If all get new ids, answer in the order they were sent. Saves that finish at almost the same time are all kept, sent comments and new API keys stay in the list when other data comes in, and a comment or an invited person no longer shows twice. Board shows a new card when you pass `cards`, `onChange` and `onAdd`. The Projects screen shows a status it does not know.
