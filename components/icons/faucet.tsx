import { Icon, nudge, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M6.5 5.5v-3M3.75 2.25h5.5" },
  { part: "tap", as: "body", d: "M1.5 5.5h8.25c2.5 0 3.75 1.35 3.75 3.75v.25c0 .35-.15.5-.5.5h-2c-.35 0-.5-.15-.5-.5v-.25c0-.5-.25-.75-.75-.75H1.5Z", low: true, joined: true },
  { part: "drop", as: "body", d: "M12 11.6C12.7 12.4 13.1 13 13.1 13.5C13.1 14.2 12.6 14.6 12 14.6C11.4 14.6 10.9 14.2 10.9 13.5C10.9 13 11.3 12.4 12 11.6Z", stone: true },
]

/* A drop falls from the tap. */
const motion: IconMotion = {
  handle: twist(-20, "6.5px 5.5px"),
  tap: settle(0.2),
  drop: nudge(0, 1),
}

function FaucetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FaucetIcon }
