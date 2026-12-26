import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M8.5 11.75c-.2-2.8.2-5.25 1-7" },
  { part: "leaves", as: "line", d: "M9.5 4.75C8.3 3.3 6.5 3 4.5 4.25M9.5 4.75C9 3 7.9 1.9 6.25 1.75M9.5 4.75c.8-1.6 2.1-2.1 3.75-1.75M9.5 4.75c1.7-.2 2.9.6 3.5 2.25", joined: true, stone: true },
  { part: "sand", as: "body", d: "M8 11.75c2.6 0 4.4.9 5.1 2.75H2.9C3.6 12.65 5.4 11.75 8 11.75Z", low: true, joined: true },
  { part: "sea", as: "line", d: "M1.5 14.5h13" },
]

/* The palm sways. */
const motion: IconMotion = {
  trunk: swing(5, "8.5px 11.75px"),
  leaves: swing(5, "8.5px 11.75px"),
}

function IslandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IslandIcon }
