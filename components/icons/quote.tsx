import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M4.1 3.75c-1.5 0-2.35.9-2.35 2.35s.85 2.3 2.2 2.3c.3 0 .55-.05.8-.15-.2 1.35-.85 2.3-2 3-.6.4-.3 1.15.4 1 2.4-.5 3.7-2.4 3.7-5.4 0-2-1-3.1-2.75-3.1Z" },
  { part: "two", as: "body", d: "M11.3 3.75c-1.5 0-2.35.9-2.35 2.35s.85 2.3 2.2 2.3c.3 0 .55-.05.8-.15-.2 1.35-.85 2.3-2 3-.6.4-.3 1.15.4 1 2.4-.5 3.7-2.4 3.7-5.4 0-2-1-3.1-2.75-3.1Z", stone: true },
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
