import { Icon, hop, settle, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "book", as: "body", d: "M5 1.5h5c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-5c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "head", as: "body", d: "M9.1 5.9a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", cut: true, stone: true },
  { part: "body", as: "line", d: "M5 11c.35-1.2 1.2-1.75 2.5-1.75S9.65 9.8 10 11", cut: true },
  { part: "tabs", as: "line", d: "M14.5 4v1.75M14.5 7.25V9M14.5 10.5v1.5" },
]

/* The person in the book nods. */
const motion: IconMotion = {
  book: settle(0.3, { delay: 140 }),
  head: hop(0.8, "7.5px 7.85px"),
  body: settle(0.4, { delay: 80 }),
  tabs: shift(0, 0.7, { delay: 60 }),
}

function ContactIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContactIcon }
