import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "band", as: "line", d: "M2.5 8.75V7.5a5.5 5.5 0 0 1 11 0v1.25", low: true },
  { part: "left", as: "body", d: "M2.75 8.75h.5c.78 0 1.25 .48 1.25 1.25v2.25c0 .78-.47 1.25-1.25 1.25h-.5c-.77 0-1.25-.47-1.25-1.25v-2.25c0-.77 .48-1.25 1.25-1.25Z", joined: true, stone: true },
  { part: "right", as: "body", d: "M12.75 8.75h.5c.78 0 1.25 .48 1.25 1.25v2.25c0 .78-.47 1.25-1.25 1.25h-.5c-.77 0-1.25-.47-1.25-1.25v-2.25c0-.77 .48-1.25 1.25-1.25Z", joined: true, stone: true },
]

/* The cups thump twice, in time with the beat. */
const nodding = settle(0.4)
const motion: IconMotion = {
  band: nodding,
  left: [nodding, beat("2.9px 8.75px")],
  right: [nodding, beat("13.1px 8.75px")],
}

function HeadphonesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeadphonesIcon }
