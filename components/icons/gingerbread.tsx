import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "man", as: "body", d: "M8 1.5c1.65 0 2.75 1.1 2.75 2.6 0 .75-.2 1.3-.6 1.9h2.35c1 0 1.6.6 1.6 1.4S13.5 8.75 12.5 8.75H10.6l1.5 3.4c.4.95.1 1.8-.65 2.15-.8.35-1.55 0-2-.85L8 11l-1.45 2.45c-.45.85-1.2 1.2-2 .85-.75-.35-1.05-1.2-.65-2.15l1.5-3.4H3.5c-1 0-1.6-.55-1.6-1.35S2.5 6 3.5 6h2.35c-.4-.6-.6-1.15-.6-1.9 0-1.5 1.1-2.6 2.75-2.6Z", low: true },
  { part: "buttons", as: "line", d: "M8 6.75h.1M8 9h.1", cut: true, stone: true },
  { part: "eyes", as: "line", d: "M7 3.9h.1M8.9 3.9h.1", cut: true },
]

/* He does a little dance. */
const motion: IconMotion = {
  man: swing(7),
  buttons: swing(7),
  eyes: swing(7),
}

function GingerbreadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GingerbreadIcon }
