import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M7.09 7.85l1.06 1.06c.55 .55 .54 1.22 0 1.77l-3.36 3.36c-.55 .55-1.22 .55-1.77 0l-1.06-1.06c-.54-.54-.55-1.22 0-1.77l3.36-3.36c.54-.54 1.22-.54 1.77 0Z", low: true },
  { part: "switch", as: "line", d: "M5.86 10.14l-.88 .88", cut: true },
  { part: "head", as: "body", d: "M7.62 3.78l4.6 4.6c-1.13 1.13-2.23 .46-3.18 1.41l-2.83-2.83C7.16 6.01 6.49 4.91 7.62 3.78Z", over: true },
  { part: "rays", as: "line", d: "M9.75 3.75L9.1 1.5M12.25 6.25l2.25.65M11.5 4.5l2.25-2.25", stone: true },
]

/* The light comes on. */
const motion: IconMotion = {
  body: swing(6, "4px 12px"),
  switch: swing(6, "4px 12px"),
  head: swing(6, "4px 12px"),
  rays: pop(0.6, "9.5px 6.5px"),
}

function FlashlightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlashlightIcon }
