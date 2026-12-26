import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M1.5 6.6c0-.7.3-1.2.9-1.6L6.7 2c.85-.6 1.75-.6 2.6 0l4.3 3c.6.4.9.9.9 1.6v5.15c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2 6.75l4.65 3.1c.9.6 1.8.6 2.7 0L14 6.75", cut: true, stone: true },
]

/* The flap folds, and the envelope sinks a little. */
const motion: IconMotion = {
  back: settle(0.4, { delay: 60 }),
  flap: stretchY(0.6, "8px 6.75px"),
}

function MailOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailOpenIcon }
