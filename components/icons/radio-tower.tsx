import { Icon, beat, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mast", as: "line", d: "M7.6 7.25L5 14.5M8.4 7.25L11 14.5M6.15 11.5h3.7" },
  { part: "top", as: "dot", d: "M9.4 5a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", stone: true },
  { part: "near", as: "line", d: "M10.76 2.85A3.5 3.5 0 0 1 10.76 7.15M5.24 7.15A3.5 3.5 0 0 1 5.24 2.85" },
  { part: "far", as: "line", d: "M13.18 1.51A6.25 6.25 0 0 1 13.18 8.49M2.82 8.49A6.25 6.25 0 0 1 2.82 1.51" },
]

/* It sends in all directions. */
const motion: IconMotion = {
  mast: settle(0.2),
  top: beat("8px 5px"),
  near: stretch(1.12, "8px 5px"),
  far: stretch(1.08, "8px 5px", { delay: 80 }),
}

function RadioTowerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadioTowerIcon }
