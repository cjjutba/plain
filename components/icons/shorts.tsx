import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shorts", as: "body", d: "M3.9 3h8.2c.5 0 .8.25.9.75l1.45 7.4c.15.75-.15 1.2-.85 1.3l-2.9.5c-.65.1-1.05-.15-1.25-.75L8 8.25 6.55 12.2c-.2.6-.6.85-1.25.75l-2.9-.5c-.7-.1-1-.55-.85-1.3L3 3.75c.1-.5.4-.75.9-.75Z", low: true, joined: true },
  { part: "belt", as: "line", d: "M2.9 5.5h10.2", cut: true, stone: true },
]

/* They bounce once. */
const motion: IconMotion = {
  shorts: hop(0.8, "8px 13px"),
  belt: hop(0.8, "8px 13px"),
}

function ShortsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShortsIcon }
