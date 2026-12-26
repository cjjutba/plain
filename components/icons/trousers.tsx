import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trousers", as: "body", d: "M4.5 1.5h7c.55 0 .85.25.9.8l1.1 11.1c.05.7-.3 1.1-1 1.1h-1.75c-.6 0-.9-.3-1-.85L8 6.5l-1.75 7.15c-.1.55-.4.85-1 .85H3.5c-.7 0-1.05-.4-1-1.1L3.6 2.3c.05-.55.35-.8.9-.8Z", low: true, joined: true },
  { part: "belt", as: "line", d: "M3.6 4.25h8.8", cut: true, stone: true },
]

/* They are given a shake. */
const motion: IconMotion = {
  trousers: swing(4, "8px 1.5px"),
  belt: swing(4, "8px 1.5px"),
}

function TrousersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrousersIcon }
