import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wand", as: "body", d: "M8.8 5.64l.21 .21c.48 .48 .48 1.07 0 1.56l-6.22 6.22c-.48 .48-1.07 .48-1.56 0l-.21-.21c-.48-.48-.48-1.07 0-1.56l6.22-6.22c.48-.48 1.07-.48 1.56 0Z", low: true, joined: true },
  { part: "band", as: "line", d: "M5.72 7.16l1.77 1.77", cut: true },
  { part: "star", as: "body", d: "M12.5 1.5C12.82 2.89 13.11 3.18 14.5 3.5C13.11 3.82 12.82 4.11 12.5 5.5C12.18 4.11 11.89 3.82 10.5 3.5C11.89 3.18 12.18 2.89 12.5 1.5Z", stone: true },
  { part: "spark", as: "line", d: "M6 1.75v2M5 2.75h2" },
]

/* The wand flicks and its stars light up. */
const motion: IconMotion = {
  wand: swing(-9, "3px 13px"),
  band: swing(-9, "3px 13px"),
  star: pop(1.4, "12.5px 3.5px", { delay: 120 }),
  spark: pop(0.4, "6px 2.75px", { delay: 60 }),
}

function WandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WandIcon }
