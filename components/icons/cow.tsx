import { Icon, blink, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M4.1 5.9C2.7 5.3 1.7 5.7 1.25 6.9C2.1 7.9 3.2 8 4 7.4Z" },
  { part: "ears", as: "body", d: "M 11.9  5.9C 13.3  5.3  14.3  5.7  14.75  6.9C 13.9  7.9  12.8  8  12  7.4Z" },
  { part: "horns", as: "line", d: "M5.4 3.6C4.3 3.4 3.7 2.6 3.75 1.5M 10.6  3.6C 11.7  3.4  12.3  2.6  12.25  1.5" },
  { part: "head", as: "body", d: "M8 3.5C10.7 3.5 12 4.9 12 7.2C12 8.6 12.5 9.7 12.5 11.1C12.5 13.3 10.8 14.5 8 14.5C5.2 14.5 3.5 13.3 3.5 11.1C3.5 9.7 4 8.6 4 7.2C4 4.9 5.3 3.5 8 3.5Z", low: true, joined: true },
  { part: "eyes", as: "line", d: "M6 6.6v.6M10 6.6v.6", cut: true },
  { part: "muzzle", as: "line", d: "M3.9 10.3C5 9.45 6.3 9.1 8 9.1S11 9.45 12.1 10.3", cut: true },
  { part: "nose", as: "line", d: "M6.6 11.75v.1M9.4 11.75v.1", cut: true, stone: true },
]

/* The cow chews. */
const motion: IconMotion = {
  ears: swing(7),
  horns: settle(0.3),
  head: settle(0.3),
  eyes: [settle(0.3), blink("8px 6.9px")],
  muzzle: settle(0.7),
  nose: settle(0.7),
}

function CowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CowIcon }
