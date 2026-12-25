import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M2.9 9.75h10.2v.4c0 2.7-1.5 4.1-4.45 4.1h-1.3c-2.95 0-4.45-1.4-4.45-4.1Z" },
  { part: "ribbon", as: "line", d: "M8 10.2v3.6", cut: true },
  { part: "lid", as: "body", d: "M3 4.75h10c.75 0 1.25 .5 1.25 1.25v.15c0 .79-.46 1.25-1.25 1.25h-10c-.79 0-1.25-.46-1.25-1.25v-.15c0-.75 .5-1.25 1.25-1.25Z" },
  { part: "bow", as: "line", d: "M8 4.6C6.9 4.7 4.6 4.5 4.6 3c0-.85.55-1.4 1.35-1.4C7.3 1.6 7.9 3.3 8 4.6c.1-1.3.7-3 2.05-3 .8 0 1.35.55 1.35 1.4 0 1.5-2.3 1.7-3.4 1.6Z", stone: true },
]

/* The lid pops off the box, tips and drops back on. */
const motion: IconMotion = {
  lid: tip(-9, "2.4px 7.4px"),
  bow: tip(-9, "2.4px 7.4px"),
  box: settle(0.5, { delay: 330 }),
  ribbon: settle(0.5, { delay: 330 }),
}

function GiftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GiftIcon }
