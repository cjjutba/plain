import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M7.58 2.36c.72-1.05 2.2-.82 2.57 .41l.66 2.23c.13 .43 .39 .72 .83 .84l2.22 .71c1.2 .39 1.43 1.85 .4 2.59l-1.83 1.33c-.34 .25-.55 .62-.53 1.08l0 2.23c-.01 1.32-1.32 1.97-2.32 1.2l-1.76-1.34c-.41-.32-.9-.4-1.38-.22l-2.09 .73c-1.18 .42-2.23-.61-1.83-1.86l.69-2.12c.17-.43 .08-.85-.17-1.19l-1.33-1.83c-.75-1.03-.08-2.34 1.18-2.34l2.33 .01c.45 .02 .79-.18 1.05-.54Z" },
  { part: "glint", as: "line", d: "M5.23 7.56c1.01 .01 1.73-.38 2.17-1.23", cut: true, stone: true },
]

/* It ducks, spins on by one point and springs back to size, so it ends where it began. */
const motion: IconMotion = {
  star: beat("8px 8.4px"),
  glint: beat("8px 8.4px", { delay: 40 }),
}

function StarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StarIcon }
