import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "canister", as: "body", d: "M4.5 1.5h3c.62 0 1 .38 1 1v2.25c0 .62-.38 1-1 1h-3c-.62 0-1-.38-1-1v-2.25c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "body", as: "body", d: "M2.75 5.25h6.5v4h3.5c.85 0 1.25.4 1.25 1.25v2.75c0 .85-.4 1.25-1.25 1.25h-7.5c-1.65 0-2.5-.85-2.5-2.5Z", low: true },
  { part: "line", as: "line", d: "M5 8.25h2", cut: true },
]

/* The top is pressed. */
const resting = settle(0.3, { delay: 90 })
const motion: IconMotion = {
  canister: [resting, stretchY(0.78, "6px 5.75px")],
  body: resting,
  line: resting,
}

function InhalerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InhalerIcon }
