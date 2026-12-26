import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fries", as: "line", d: "M4.25 6.75V4c0-.35.15-.5.5-.5H6M6 7.5V2c0-.35.15-.5.5-.5h3c.35 0 .5.15.5.5v5.5M8 7.75V1.75M10 3.5h1.25c.35 0 .5.15.5.5v2.75" },
  { part: "box", as: "body", d: "M2.75 6.75c1.4 1.15 3.2 1.75 5.25 1.75s3.85-.6 5.25-1.75l-.9 5.9c-.2 1.25-.9 1.85-2.15 1.85H5.8c-1.25 0-1.95-.6-2.15-1.85Z", joined: true, stone: true },
]

/* The fries jump in the box. */
const motion: IconMotion = {
  fries: hop(1, "8px 8px"),
  box: settle(0.5, { delay: 120 }),
}

function FriesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FriesIcon }
