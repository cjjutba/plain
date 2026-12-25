import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M4.25 2.5c1.75 0 2.75 1.15 2.75 2.6C7 6.5 5.9 6.9 5.9 8c0 1.15 1.1 1.4 1.1 2.75 0 1.4-1 2.5-2.75 2.5C2.4 13.25 1.5 11 1.5 8s.9-5.5 2.75-5.5Z", low: true },
  { part: "right", as: "body", d: "M11.75 2.5C10 2.5 9 3.65 9 5.1c0 1.4 1.1 1.8 1.1 2.9 0 1.15-1.1 1.4-1.1 2.75 0 1.4 1 2.5 2.75 2.5 1.85 0 2.75-2.25 2.75-5.25s-.9-5.5-2.75-5.5Z", low: true },
  { part: "tubes", as: "line", d: "M5.9 8h1c.75 0 1.1.4 1.1 1.15v5.35M10.1 8h-1C8.35 8 8 8.4 8 9.15", stone: true },
]

/* They work side by side. */
const motion: IconMotion = {
  left: pop(1.07, "4px 8px"),
  right: pop(1.07, "12px 8px", { delay: 90 }),
  tubes: settle(0.2),
}

function KidneysIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KidneysIcon }
