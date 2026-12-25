import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "band", as: "line", d: "M2.5 9.4V8c0-3.7 2-5.9 5.5-5.9S13.5 4.3 13.5 8v1.4" },
  { part: "left", as: "body", d: "M3.35 8.9h.4c.96 0 1.6 .64 1.6 1.6v1.7c0 1.13-.67 1.8-1.8 1.8h0c-1.13 0-1.8-.67-1.8-1.8v-1.7c0-.96 .64-1.6 1.6-1.6Z", stone: true },
  { part: "right", as: "body", d: "M12.25 8.9h.4c.96 0 1.6 .64 1.6 1.6v1.7c0 1.13-.67 1.8-1.8 1.8h0c-1.13 0-1.8-.67-1.8-1.8v-1.7c0-.96 .64-1.6 1.6-1.6Z", stone: true },
]

/* The cups thump twice, in time with the beat. */
const motion: IconMotion = {
  left: beat("3.5px 11.4px"),
  right: beat("12.5px 11.4px"),
  band: settle(0.4),
}

function HeadphonesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeadphonesIcon }
