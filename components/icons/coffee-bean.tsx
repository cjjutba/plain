import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bean", as: "body", d: "M12.18 3.02C14.4 4.88 14.08 8.14 11.64 11.05C9.2 13.96 6.04 14.84 3.82 12.98C1.6 11.12 1.92 7.86 4.36 4.95C6.8 2.04 9.96 1.16 12.18 3.02Z", low: true, joined: true },
  { part: "fold", as: "line", d: "M12.02 3.21c-3.51 .45-2.98 7.29-8.03 9.58", cut: true, stone: true },
]

/* It rolls over. */
const motion: IconMotion = {
  bean: swing(14),
  fold: swing(14),
}

function CoffeeBeanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoffeeBeanIcon }
