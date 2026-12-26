import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M4.1 2.5c1.65 0 2.5 1.15 2.5 2.6C6.6 6.5 5.6 6.9 5.6 8c0 1.15 1 1.4 1 2.75 0 1.4-.9 2.5-2.5 2.5C2.35 13.25 1.5 11 1.5 8s.85-5.5 2.6-5.5Z", low: true, joined: true },
  { part: "right", as: "body", d: "M11.9 2.5c-1.65 0-2.5 1.15-2.5 2.6 0 1.4 1 1.8 1 2.9 0 1.15-1 1.4-1 2.75 0 1.4.9 2.5 2.5 2.5 1.75 0 2.6-2.25 2.6-5.25s-.85-5.5-2.6-5.5Z", low: true, joined: true },
  { part: "tubes", as: "line", d: "M5.6 8H6.9c.75 0 1.1.4 1.1 1.15v5.35M10.4 8H9.1C8.35 8 8 8.4 8 9.15", stone: true },
]

/* They work side by side. */
const motion: IconMotion = {
  left: pop(1.07, "5.6px 8px"),
  right: pop(1.07, "10.4px 8px", { delay: 90 }),
}

function KidneysIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KidneysIcon }
