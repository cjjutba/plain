import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dome", as: "body", d: "M3 8.5a5 5 0 0 1 10 0Z", low: true },
  { part: "tube", as: "body", d: "M11.69 3.11l1.07 .9c.38 .32 .42 .74 .1 1.13l-2.83 3.37c-.32 .38-.74 .42-1.13 .1l-1.07-.9c-.38-.32-.42-.74-.1-1.13l2.83-3.37c.32-.38 .74-.42 1.13-.1Z", over: true, stone: true },
  { part: "base", as: "body", d: "M2.35 8.5h11.3c.37 0 .6 .23 .6 .6v3.9c0 .93-.57 1.5-1.5 1.5h-9.5c-.93 0-1.5-.57-1.5-1.5v-3.9c0-.37 .23-.6 .6-.6Z", over: true },
  { part: "door", as: "line", d: "M8 14.25V12", cut: true },
]

/* The dome turns to the stars. */
const motion: IconMotion = {
  dome: settle(0.1),
  tube: swing(-9, "8px 8.5px"),
  base: settle(0.1),
  door: settle(0.1),
}

function ObservatoryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ObservatoryIcon }
