import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M3.75 3h8.5c1.4 0 2.25 .86 2.25 2.25v5.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-5.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "ribbon", as: "line", d: "M5.75 3.25v9.5M1.75 8h12.5", cut: true },
  { part: "bow", as: "line", d: "M5.75 8C4 8 3.4 5.5 4.6 5.25 5.5 5.1 5.75 8 5.75 8S6 5.1 6.9 5.25C8.1 5.5 7.5 8 5.75 8", lined: true, joined: true },
  { part: "bow", as: "line", d: "M4.25 10l1.5-2 1.5 2", cut: true, joined: true, stone: true },
]

/* The ribbon is tied. */
const motion: IconMotion = {
  card: settle(0.3),
  ribbon: settle(0.3),
  bow: pop(1.15, "5.75px 8px"),
}

function GiftCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GiftCardIcon }
