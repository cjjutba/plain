import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hotel", as: "body", d: "M4.5 1.5h7c1.4 0 2.25 .86 2.25 2.25v9.85c0 .56-.34 .9-.9 .9h-9.7c-.56 0-.9-.34-.9-.9v-9.85c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "letter", as: "line", d: "M6.5 4.25v4M9.5 4.25v4M6.5 6.25h3", cut: true, stone: true },
  { part: "door", as: "line", d: "M6.25 14.25v-2.5h3.5v2.5", cut: true },
]

/* The sign lights up. */
const motion: IconMotion = {
  hotel: settle(0.3),
  letter: pop(1.2, "8px 6.25px"),
  door: settle(0.3),
}

function HotelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HotelIcon }
