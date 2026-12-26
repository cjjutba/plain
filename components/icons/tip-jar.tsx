import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M9.9 3a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", stone: true },
  { part: "jar", as: "body", d: "M4 6h8v.75c0 .6 1.25 1 1.25 2.5v2.5c0 1.85-.9 2.75-2.75 2.75h-5c-1.85 0-2.75-.9-2.75-2.75v-2.5c0-1.5 1.25-1.9 1.25-2.5Z", low: true },
  { part: "label", as: "line", d: "M6.25 10.5h3.5", cut: true },
]

/* A coin is tossed and lands in the jar. */
const motion: IconMotion = {
  coin: hop(0.8, "8px 4.9px"),
  jar: settle(0.4, { delay: 560 }),
  label: settle(0.4, { delay: 560 }),
}

function TipJarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TipJarIcon }
