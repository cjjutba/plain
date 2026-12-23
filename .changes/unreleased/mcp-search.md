---
type: breaking
---

In the search_components JSON, `components` is now `items`, and each has a `kind`: component, block, screen or icon. The tool searches all four, matches whole words, and finds blocks and screens by the names people use, such as login, kanban, chart and pricing. A page or an input asked for by name, such as status page or email input, comes first. When nothing else fits, it looks through the icons by what they mean, so gear finds Settings.
