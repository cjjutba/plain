---
type: new
---

`toMoments` in `lib/event-time` turns the times of an [event calendar](/blocks/event-calendar) that have no zone into UTC. Use it where you save, or a new event jumps by the time difference on a server that stores UTC. Events around a clock change keep their length when you drag them.
