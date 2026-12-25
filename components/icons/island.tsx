import { Icon, settle, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M8.5 11.25c-.2-2.6.2-4.75 1-6.5" },
  { part: "leaves", as: "line", d: "M9.5 4.75C8.3 3.3 6.5 3 4.5 4.25M9.5 4.75C9 3 7.9 1.9 6.25 1.75M9.5 4.75c.8-1.6 2.1-2.1 3.75-1.75M9.5 4.75c1.7-.2 2.9.6 3.5 2.25", stone: true },
  { part: "sand", as: "body", d: "M8 11.25c2.4 0 4 .75 4.75 2.25h-9.5C4 12 5.6 11.25 8 11.25Z", low: true },
  { part: "sea", as: "line", d: "M1.5 14.5h13" },
]

/* The palm sways. */
const motion: IconMotion = {
  trunk: swing(5, "8.5px 11.25px"),
  leaves: swing(5, "8.5px 11.25px"),
  sand: settle(0.2),
  sea: stretch(1.06),
}

function IslandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IslandIcon }
