import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shoe", as: "body", d: "M1.5 5.25c0-.7.55-1 1.1-.6 1.35 1 3.1.7 3.65-.7.2-.5.65-.6 1.1-.3l5.05 4.1c1.4.45 2.1 1.35 2.1 2.75H1.5Z", low: true, joined: true },
  { part: "laces", as: "line", d: "M7.25 6.75l1.1-1.2M9.25 8.35l1.1-1.2", cut: true },
  { part: "sole", as: "body", d: "M1.5 10.5h13v1.25c0 .78-.47 1.25-1.25 1.25h-10.5c-.77 0-1.25-.47-1.25-1.25v-1.25Z", joined: true, stone: true },
]

/* It taps its toe. */
const motion: IconMotion = {
  shoe: swing(-7, "2px 13px"),
  laces: swing(-7, "2px 13px"),
  sole: swing(-7, "2px 13px"),
}

function SneakerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SneakerIcon }
