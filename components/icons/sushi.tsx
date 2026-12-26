import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "roll", as: "body", d: "M1.75 5.75C1.75 3.5 4.5 2 8 2s6.25 1.5 6.25 3.75v4.5C14.25 12.5 11.5 14 8 14s-6.25-1.5-6.25-3.75Z", low: true, joined: true },
  { part: "rim", as: "line", d: "M2 6.25C2.6 8.1 5 9.25 8 9.25s5.4-1.15 6-3", cut: true },
  { part: "filling", as: "body", d: "M8 4.25c1.4 0 2.4.55 2.4 1.35S9.4 6.95 8 6.95s-2.4-.55-2.4-1.35S6.6 4.25 8 4.25Z", cut: true, stone: true },
]

/* The roll is set down. */
const motion: IconMotion = {
  roll: settle(0.7),
  rim: settle(0.7),
  filling: settle(0.7, { delay: 50 }),
}

function SushiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SushiIcon }
