import { Icon, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "body", d: "M5.75 5.75L13.6 3.6c.55-.15.9.1.9.65v1.6c0 .4-.2.7-.55.9l-1.7.9-.75-1.1-1.3 2.3-.95-1.15-1.4 2.4-.85-1.15-1.25 2Z", low: true },
  { part: "handle", as: "body", d: "M3.5 5h.25c1.24 0 2 .76 2 2v4.25c0 .78-.47 1.25-1.25 1.25h-1.75c-.77 0-1.25-.47-1.25-1.25v-4.25c0-1.24 .76-2 2-2Z", joined: true, stone: true },
  { part: "handle", as: "line", d: "M3.6 7.5V10", cut: true },
]

/* It saws back and forth. */
const motion: IconMotion = {
  blade: scribble(),
  handle: scribble(),
}

function SawIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SawIcon }
