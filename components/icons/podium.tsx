import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "second", as: "body", d: "M2.5 8.5h2.25c.62 0 1 .38 1 1v5h-4.25v-5c0-.62 .38-1 1-1Z", low: true },
  { part: "third", as: "body", d: "M11.25 10.5h2.25c.62 0 1 .38 1 1v3h-4.25v-3c0-.62 .38-1 1-1Z", low: true },
  { part: "first", as: "body", d: "M6.75 5.25h2.5c.62 0 1 .38 1 1v8.25h-4.5v-8.25c0-.62 .38-1 1-1Z", joined: true, stone: true },
  { part: "one", as: "line", d: "M7.6 8.1l.75-.5v3.15", cut: true },
  { part: "star", as: "line", d: "M8 1.25v2M7 2.25h2" },
]

/* The winner's step jumps up. */
const motion: IconMotion = {
  second: settle(0.4, { delay: 60 }),
  third: settle(0.4, { delay: 100 }),
  first: nudge(0, -0.7),
  one: nudge(0, -0.7),
  star: pop(1.4, "8px 2.25px"),
}

function PodiumIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PodiumIcon }
