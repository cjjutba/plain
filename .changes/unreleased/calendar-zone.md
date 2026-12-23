---
type: added
---

`onCreate` and `onUpdate` of the calendar screen get the time zone of the calendar as their last argument, and `toMoments` in `lib/event-time` turns times without a zone into UTC. Use it in your handler, or a new event jumps by the time difference on a server that stores UTC. Events around a clock change keep their length when you drag them.
