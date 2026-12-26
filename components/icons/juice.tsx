import { Icon, settle, stretchY, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "straw", as: "line", d: "M9.25 4.5V2.75c0-.85.4-1.25 1.25-1.25h1.75", stone: true },
  { part: "carton", as: "body", d: "M4 4.5h7.5c.62 0 1 .38 1 1v7c0 1.24-.76 2-2 2h-5.5c-1.24 0-2-.76-2-2v-7c0-.62 .38-1 1-1Z", low: true, joined: true },
  { part: "fruit", as: "body", d: "M9.85 9.5a2.1 2.1 0 1 1 -4.2 0a2.1 2.1 0 1 1 4.2 0Z", cut: true },
  { part: "fruit", as: "line", d: "M7.75 7.5c0-.5.3-.9.9-1", cut: true },
]

/* The straw is pushed in and the fruit swings. */
const resting = settle(0.3, { delay: 90 })
const motion: IconMotion = {
  straw: [resting, stretchY(0.75, "9.25px 4.5px")],
  carton: resting,
  fruit: swing(24, "7.75px 9.5px"),
}

function JuiceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JuiceIcon }
