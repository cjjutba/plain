import { Icon, act, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M4.5 14.5V6.15A4.6 5.1 0 0 0 9.1 11.25", low: true },
  { part: "root", as: "body", d: "M6.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "tip", as: "body", d: "M13.5 11.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true, stone: true },
]

/* The root takes a breath and swells, and the swell runs down the branch into the tip. Each one grows from the point where its line meets it, so they stay joined. */
const motion: IconMotion = {
  root: act({ scaleX: 0.2, scaleY: 0.2 }, "4.5px 5.75px"),
  tip: act({ scaleX: 0.24, scaleY: 0.24 }, "9.5px 11.25px", { delay: 150 }),
}

function GitMergeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitMergeIcon }
