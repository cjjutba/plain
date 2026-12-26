import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "posts", as: "line", d: "M6.25 1.5l-1.5 13M11.25 1.5l-1.5 13" },
  { part: "top", as: "line", d: "M2.25 5.5h12", joined: true, stone: true },
  { part: "bottom", as: "line", d: "M1.75 10.5h12", joined: true, stone: true },
]

/* The two bars are pulled apart and spring back, one just after the other. */
const motion: IconMotion = {
  top: nudge(1.3, 0),
  bottom: nudge(-1.3, 0, { delay: 50 }),
  posts: settle(0.4, { delay: 90 }),
}

function HashIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HashIcon }
