import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M2.9 8.4h10.2v1.4c0 2.95-1.5 4.45-4.45 4.45h-1.3c-2.95 0-4.45-1.5-4.45-4.45Z" },
  { part: "ribbon", as: "line", d: "M8 8.9v4.9", cut: true },
  { part: "lid", as: "body", d: "M3.15 4.9h9.7c.84 0 1.4 .56 1.4 1.4v.5c0 .88-.52 1.4-1.4 1.4h-9.7c-.88 0-1.4-.52-1.4-1.4v-.5c0-.84 .56-1.4 1.4-1.4Z" },
  { part: "bow", as: "line", d: "M8 4.6C6.9 4.7 4.6 4.5 4.6 3c0-.85.55-1.4 1.35-1.4C7.3 1.6 7.9 3.3 8 4.6c.1-1.3.7-3 2.05-3 .8 0 1.35.55 1.35 1.4 0 1.5-2.3 1.7-3.4 1.6Z", stone: true },
]

/* The lid pops off the box, tips and drops back on. */
const motion: IconMotion = {
  lid: tip(-9, "2.4px 8px"),
  bow: tip(-9, "2.4px 8px"),
  box: settle(0.5, { delay: 330 }),
  ribbon: settle(0.5, { delay: 330 }),
}

function GiftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GiftIcon }
