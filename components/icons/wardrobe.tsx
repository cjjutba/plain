import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M4 1.5h8c1.09 0 1.75 .67 1.75 1.75v7.75c0 1.09-.66 1.75-1.75 1.75h-8c-1.08 0-1.75-.66-1.75-1.75v-7.75c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "split", as: "line", d: "M8 1.75v10.75", cut: true },
  { part: "handles", as: "line", d: "M6 6.5v1.5M10 6.5v1.5", cut: true, stone: true },
  { part: "feet", as: "line", d: "M4.25 12.75v1.75M11.75 12.75v1.75" },
]

/* The doors open a crack. */
const motion: IconMotion = {
  body: settle(0.3),
  split: settle(0.3),
  handles: stretch(1.4),
  feet: settle(0.1),
}

function WardrobeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WardrobeIcon }
