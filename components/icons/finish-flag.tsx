import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flag", as: "body", d: "M3.75 2.25h9.5c.62 0 1 .38 1 1v6c0 .62-.38 1-1 1h-9.5c-.62 0-1-.38-1-1v-6c0-.62 .38-1 1-1Z", low: true, joined: true },
  { part: "pole", as: "line", d: "M2.75 1.5v13" },
  { part: "checks", as: "body", d: "M5.65 2.25H8.5v2.7H5.65ZM11.35 2.25h2c.6 0 .9.3.9.9v1.8h-2.9ZM2.75 4.95h2.9v2.6h-2.9ZM8.5 4.95h2.85v2.6H8.5ZM5.65 7.55H8.5v2.7H5.65ZM11.35 7.55h2.9v1.8c0 .6-.3.9-.9.9h-2Z", cut: true, joined: true, stone: true },
]

/* It is waved. */
const motion: IconMotion = {
  pole: settle(0.1),
  flag: jiggle(3, "2.75px 8px"),
  checks: jiggle(3, "2.75px 8px"),
}

function FinishFlagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FinishFlagIcon }
