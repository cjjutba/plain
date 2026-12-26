import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "club", as: "body", d: "M8 1.5C9.7 1.5 11 2.8 11 4.4C11 5.2 10.75 5.8 10.3 6.35C12.4 5.95 14 7.25 14 9.1C14 10.7 12.75 11.9 11.2 11.9C9.8 11.9 8.7 11.2 8 9.9C7.3 11.2 6.2 11.9 4.8 11.9C3.25 11.9 2 10.7 2 9.1C2 7.25 3.6 5.95 5.7 6.35C5.25 5.8 5 5.2 5 4.4C5 2.8 6.3 1.5 8 1.5Z", joined: true, stone: true },
  { part: "foot", as: "line", d: "M8 10.25c0 1.9-.6 3.25-1.75 4.25h3.5C8.6 13.5 8 12.15 8 10.25Z" },
]

/* It pops up from the deck. */
const motion: IconMotion = {
  club: hop(0.9, "8px 14.5px"),
  foot: hop(0.9, "8px 14.5px"),
}

function ClubIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClubIcon }
