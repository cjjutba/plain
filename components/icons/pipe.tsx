import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pipe", as: "body", d: "M1.5 5h5.25C9.6 5 11 6.4 11 9.25v2H6.25V10.4c0-.6-.25-.9-.9-.9H1.5Z", low: true },
  { part: "flange", as: "body", d: "M5.9 11.25h5.45c.56 0 .9 .34 .9 .9v1.2c0 .56-.34 .9-.9 .9h-5.45c-.56 0-.9-.34-.9-.9v-1.2c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "shine", as: "line", d: "M4 7.1h2.75", cut: true },
]

/* Water runs through it. */
const motion: IconMotion = {
  pipe: settle(0.3),
  flange: settle(0.5),
  shine: nudge(1, 0),
}

function PipeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PipeIcon }
