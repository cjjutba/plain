import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "spade", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.7 8.9 2C11.2 4.4 14 6 14 8.75C14 10.65 12.7 11.9 11.1 11.9C9.8 11.9 8.8 11.3 8 10.1C7.2 11.3 6.2 11.9 4.9 11.9C3.3 11.9 2 10.65 2 8.75C2 6 4.8 4.4 7.1 2C7.4 1.7 7.7 1.5 8 1.5Z", joined: true, stone: true },
  { part: "foot", as: "line", d: "M8 10.25c0 1.9-.6 3.25-1.75 4.25h3.5C8.6 13.5 8 12.15 8 10.25Z" },
]

/* It pops up from the deck. */
const motion: IconMotion = {
  spade: hop(0.9, "8px 14.5px"),
  foot: hop(0.9, "8px 14.5px"),
}

function SpadeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpadeIcon }
