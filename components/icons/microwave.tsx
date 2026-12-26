import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "oven", as: "body", d: "M4 2.75h8c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "window", as: "body", d: "M5.1 5.25h3.3c.68 0 1.1 .42 1.1 1.1v2.8c0 .68-.42 1.1-1.1 1.1h-3.3c-.68 0-1.1-.42-1.1-1.1v-2.8c0-.68 .42-1.1 1.1-1.1Z", cut: true, stone: true },
  { part: "one", as: "line", d: "M12 5.5h.1", cut: true },
  { part: "two", as: "line", d: "M12 7.75h.1", cut: true },
  { part: "three", as: "line", d: "M12 10h.1", cut: true },
  { part: "feet", as: "line", d: "M4 13v.75M12 13v.75" },
]

/* The window pulses and the buttons blink. */
const motion: IconMotion = {
  oven: settle(0.2),
  feet: settle(0.2),
  window: pop(0.9, "7.3px 7.75px"),
  one: pop(0.1, "12.05px 5.5px"),
  two: pop(0.1, "12.05px 7.75px", { delay: 90 }),
  three: pop(0.1, "12.05px 10px", { delay: 180 }),
}

function MicrowaveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MicrowaveIcon }
