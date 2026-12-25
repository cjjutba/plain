import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 1.75c-2.7 0-4.4 1.9-4.5 4.5-.05 1.5-.5 2.4-1.1 3.3-.8 1.2-.2 2.2 1.2 2.2h8.8c1.4 0 2-1 1.2-2.2-.6-.9-1.05-1.8-1.1-3.3-.1-2.6-1.8-4.5-4.5-4.5Z" },
  { part: "clapper", as: "line", d: "M6.5 14.15c.95.55 2.05.55 3 0", stone: true },
]

/* The bell swings from its top and dies down. The clapper trails behind and swings wider. */
const motion: IconMotion = {
  bell: swing(13, "8px 1.75px"),
  clapper: swing(20, "8px 1.75px", { delay: 60 }),
}

function BellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellIcon }
