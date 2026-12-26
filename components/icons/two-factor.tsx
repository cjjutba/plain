import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M3.75 1.5h3.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-3.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "line", as: "line", d: "M4.5 11.75h2", cut: true },
  { part: "mark", as: "body", d: "M7.65 4h5.45c.87 0 1.4 .53 1.4 1.4v1.2c0 .87-.53 1.4-1.4 1.4h-5.45c-.87 0-1.4-.53-1.4-1.4v-1.2c0-.87 .53-1.4 1.4-1.4Z", over: true, stone: true },
  { part: "dots", as: "line", d: "M8.6 6h.1M10.35 6h.1M12.1 6h.1", cut: true },
]

/* The code comes in. */
const motion: IconMotion = {
  phone: settle(0.3),
  line: settle(0.3),
  mark: pop(1.08, "10.4px 6px"),
  dots: pop(1.08, "10.4px 6px"),
}

function TwoFactorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TwoFactorIcon }
