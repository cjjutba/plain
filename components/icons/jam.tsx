import { Icon, beat, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "body", d: "M4.65 1.5h6.7c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-6.7c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
  { part: "jar", as: "body", d: "M4.5 5h7c1.24 0 2 .76 2 2v4.75c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-4.75c0-1.24 .76-2 2-2Z", low: true },
  { part: "mark", as: "body", d: "M8 8.4C8.22 7.95 8.63 7.68 9.08 7.68C9.8 7.68 10.34 8.26 10.34 9.03C10.34 10.11 9.51 11.01 8.32 11.77C8.22 11.84 8.11 11.87 8 11.87C7.89 11.87 7.78 11.84 7.68 11.77C6.49 11.01 5.66 10.11 5.66 9.03C5.66 8.26 6.2 7.68 6.92 7.68C7.37 7.68 7.78 7.95 8 8.4Z", cut: true },
]

/* It wobbles, and its heart beats. */
const wobbling = swing(6, "8px 14.5px")
const motion: IconMotion = {
  lid: wobbling,
  jar: wobbling,
  mark: [wobbling, beat("8px 9.75px")],
}

function JamIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JamIcon }
