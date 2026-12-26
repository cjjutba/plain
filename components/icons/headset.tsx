import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "band", as: "line", d: "M2.75 7V6.9a5.25 5.25 0 0 1 10.5 0V7", low: true },
  { part: "cups", as: "body", d: "M2.75 7h.5c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-.5c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", joined: true },
  { part: "cups", as: "body", d: "M12.75 7h.5c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-.5c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", joined: true },
  { part: "mic", as: "line", d: "M13 11.5c0 1.5-.85 2.25-2.25 2.25H9.5", stone: true },
  { part: "mic", as: "dot", d: "M9.5 13.75a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", stone: true },
]

/* The microphone swings in. */
const nodding = settle(0.4)
const motion: IconMotion = {
  band: nodding,
  cups: nodding,
  mic: [nodding, swing(-7, "13px 11.5px")],
}

function HeadsetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeadsetIcon }
