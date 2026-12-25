import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shirt", as: "body", d: "M5.5 2.1c.35 1.35 1.15 2 2.5 2s2.15-.65 2.5-2c.9.1 1.55.4 2.1.95l1.45 1.5c.6.6.6 1.3.05 1.95l-.7.8c-.4.45-.85.55-1.4.3v3.9c0 1.65-.95 2.6-2.6 2.6H6.6c-1.65 0-2.6-.95-2.6-2.6V7.6c-.55.25-1 .15-1.4-.3l-.7-.8c-.55-.65-.55-1.35.05-1.95L3.4 3.05c.55-.55 1.2-.85 2.1-.95Z" },
  { part: "print", as: "dot", d: "M6.45 8.4a1.55 1.55 0 1 0 3.11 0a1.55 1.55 0 1 0 -3.1 0Z", cut: true, stone: true },
]

/* The print is lifted off and stamped on the front again, and the shirt gives. */
const motion: IconMotion = {
  print: pop(1.5, "8px 8.4px"),
  shirt: settle(0.5, { delay: 160 }),
}

function ShirtIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShirtIcon }
