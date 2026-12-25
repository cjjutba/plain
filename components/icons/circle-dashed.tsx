import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dashes", as: "line", d: "M14.36 6.65A6.5 6.5 0 0 1 14.36 9.35M13.45 11.54A6.5 6.5 0 0 1 11.54 13.45M9.35 14.36A6.5 6.5 0 0 1 6.65 14.36M4.46 13.45A6.5 6.5 0 0 1 2.55 11.54M1.64 9.35A6.5 6.5 0 0 1 1.64 6.65M2.55 4.46A6.5 6.5 0 0 1 4.46 2.55M6.65 1.64A6.5 6.5 0 0 1 9.35 1.64" },
  { part: "dashes", as: "line", d: "M11.54 2.55A6.5 6.5 0 0 1 13.45 4.46", stone: true },
]

/* The dashes spin once round and rock into place. */
const motion: IconMotion = {
  dashes: turn(360, "8px 8px", { duration: 850 }),
}

function CircleDashedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleDashedIcon }
