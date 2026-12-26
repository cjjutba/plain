import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M1.75 7.5C1.75 6 4.25 5 8 5s6.25 1 6.25 2.5v4c0 1.75-2.4 3-6.25 3s-6.25-1.25-6.25-3Z", low: true, joined: true },
  { part: "skin", as: "line", d: "M1.9 8c.75 1.1 3.1 1.75 6.1 1.75s5.35-.65 6.1-1.75", cut: true },
  { part: "sticks", as: "line", d: "M2 1.5l3 2.25M14 1.5l-3 2.25", stone: true },
]

/* The sticks beat it. */
const motion: IconMotion = {
  sticks: nudge(0, 0.5),
  body: settle(0.35, { delay: 300 }),
  skin: settle(0.35, { delay: 300 }),
}

function DrumIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DrumIcon }
