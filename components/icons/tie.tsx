import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tie", as: "body", d: "M6.45 4.94C6.48 4.82 6.58 4.75 6.7 4.75L9.3 4.75C9.42 4.75 9.52 4.82 9.55 4.94L11.08 11.22C11.19 11.64 11.05 12.08 10.74 12.37L8.44 14.49C8.17 14.75 7.83 14.75 7.56 14.49L5.26 12.37C4.95 12.08 4.81 11.64 4.92 11.22Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M6.1 9.5l3.3-1.75M6.25 12.25l4-2.1", cut: true },
  { part: "knot", as: "body", d: "M5.68 2.07C5.57 1.72 5.73 1.5 6.1 1.5L9.9 1.5C10.27 1.5 10.43 1.72 10.32 2.07L9.59 4.46C9.53 4.64 9.39 4.75 9.2 4.75L6.8 4.75C6.61 4.75 6.47 4.64 6.41 4.46Z", joined: true, stone: true },
]

/* It swings from its knot. */
const motion: IconMotion = {
  knot: settle(0.3),
  tie: swing(7, "8px 4.75px"),
  stripes: swing(7, "8px 4.75px"),
}

function TieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TieIcon }
