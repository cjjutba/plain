import { Icon, settle, sway, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hooks", as: "line", d: "M4.75 5V3.25c0-1.2-.6-1.75-1.5-1.75M11.25 5V3.25c0-1.2.6-1.75 1.5-1.75" },
  { part: "pearls", as: "body", d: "M4.75 5C6 7.2 7 8.9 7 10.6C7 12 6 13 4.75 13C3.5 13 2.5 12 2.5 10.6C2.5 8.9 3.5 7.2 4.75 5Z", low: true, joined: true },
  { part: "pearls", as: "body", d: "M11.25 5C12.5 7.2 13.5 8.9 13.5 10.6C13.5 12 12.5 13 11.25 13C10 13 9 12 9 10.6C9 8.9 10 7.2 11.25 5Z", low: true, joined: true },
  { part: "dots", as: "line", d: "M4.75 10.4h.1M11.25 10.4h.1", cut: true, stone: true },
]

/* The two earrings swing. */
const motion: IconMotion = {
  hooks: settle(0.2),
  pearls: sway({ skew: 8 }, "8px 5px"),
  dots: sway({ skew: 8 }, "8px 5px"),
}

function EarringsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EarringsIcon }
