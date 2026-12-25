import { Icon, drift, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "line", d: "M13.5 9.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0ZM12.9 11.4l1.85 1.85", stone: true },
]

/* It looks through the list. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: drift(0.7),
}

function ListSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListSearchIcon }
