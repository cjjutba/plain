import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M4.25 3.5C2.6 3.5 1.5 4.6 1.5 6.25S2.6 9 4.1 9c.4 0 .75-.05 1.1-.2-.2 1.3-.9 2.25-2.1 2.9-.55.3-.35 1.05.3.95C5.9 12.2 7 10.2 7 6.9 7 4.7 6 3.5 4.25 3.5Z", low: true },
  { part: "two", as: "body", d: "M11.75 3.5C10.1 3.5 9 4.6 9 6.25S10.1 9 11.6 9c.4 0 .75-.05 1.1-.2-.2 1.3-.9 2.25-2.1 2.9-.55.3-.35 1.05.3.95 2.5-.45 3.6-2.45 3.6-5.75 0-2.2-1-3.4-2.75-3.4Z", stone: true },
]

/* The two marks hop and bounce, one after the other. */
const motion: IconMotion = {
  one: hop(1.6, "4px 12px"),
  two: hop(1.6, "11.2px 12px", { delay: 80 }),
}

function QuoteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { QuoteIcon }
