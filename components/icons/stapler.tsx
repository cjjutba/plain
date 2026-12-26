import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M2.25 9.25L12.4 3.6c1-.55 2.1.15 2.1 1.4 0 .7-.35 1.25-1 1.6L6.5 10.1H2.75c-.75 0-1-.55-.5-.85Z", joined: true, stone: true },
  { part: "base", as: "body", d: "M2.4 11.5h11.2c.56 0 .9 .34 .9 .9v.45c0 .56-.34 .9-.9 .9h-11.2c-.56 0-.9-.34-.9-.9v-.45c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "hinge", as: "line", d: "M12.5 7.5v4" },
]

/* It snaps shut. */
const motion: IconMotion = {
  top: swing(-3, "12.5px 8px"),
  base: settle(0.2, { delay: 210 }),
}

function StaplerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StaplerIcon }
