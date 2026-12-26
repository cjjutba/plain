import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M9.88 5.91l.21 .21c.47 .47 .47 1.04 0 1.51l-5.52 5.52c-.47 .47-1.04 .47-1.51 0l-.21-.21c-.47-.47-.47-1.04 0-1.51l5.52-5.52c.47-.47 1.04-.47 1.51 0Z", low: true },
  { part: "head", as: "body", d: "M10.33 .53l4.05 4.05c1.1 1.1 1.37 2.33 .79 3.81c-.17 .45-.51 .45-.79 .1c-.55-.69-1.3-1.1-2.23-1.06c-.51 .03-.86-.1-1.2-.45l-3.53-3.53c-.45-.45-.45-.93 0-1.37l1.54-1.54c.45-.45 .93-.45 1.37 0Z", joined: true, stone: true },
]

/* It strikes. */
const motion: IconMotion = {
  handle: swing(-15, "3px 13px"),
  head: swing(-15, "3px 13px"),
}

function HammerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HammerIcon }
