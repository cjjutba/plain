import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.65L12.1 2.85C13 3.2 13.5 3.85 13.5 4.8L13.5 7.5C13.5 10.8 11.8 13 8.9 14.3C8.6 14.45 8.3 14.5 8 14.5C7.7 14.5 7.4 14.45 7.1 14.3C4.2 13 2.5 10.8 2.5 7.5L2.5 4.8C2.5 3.85 3 3.2 3.9 2.85L7.1 1.65C7.4 1.55 7.7 1.5 8 1.5Z", low: true },
  { part: "mark", as: "body", d: "M8 6.05C8.31 5.4 8.91 5.01 9.56 5.01C10.6 5.01 11.38 5.84 11.38 6.96C11.38 8.52 10.18 9.82 8.47 10.91C8.31 11.02 8.16 11.07 8 11.07C7.84 11.07 7.69 11.02 7.53 10.91C5.82 9.82 4.62 8.52 4.62 6.96C4.62 5.84 5.4 5.01 6.44 5.01C7.09 5.01 7.69 5.4 8 6.05Z", cut: true, stone: true },
]

/* It keeps you well. */
const motion: IconMotion = {
  shield: settle(0.4),
  mark: beat("8px 8px"),
}

function ShieldHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldHeartIcon }
