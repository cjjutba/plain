import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M2 2l0.96 0a.9.9 0 0 0 1.8 0l0.96 0a.9.9 0 0 0 1.8 0l0.96 0a.9.9 0 0 0 1.8 0l0.96 0a.9.9 0 0 0 1.8 0l0.96 0l0 0.96a.9.9 0 0 0 0 1.8l0 0.96a.9.9 0 0 0 0 1.8l0 0.96a.9.9 0 0 0 0 1.8l0 0.96a.9.9 0 0 0 0 1.8l0 0.96l-0.96 0a.9.9 0 0 0 -1.8 0l-0.96 0a.9.9 0 0 0 -1.8 0l-0.96 0a.9.9 0 0 0 -1.8 0l-0.96 0a.9.9 0 0 0 -1.8 0l-0.96 0l0 -0.96a.9.9 0 0 0 0 -1.8l0 -0.96a.9.9 0 0 0 0 -1.8l0 -0.96a.9.9 0 0 0 0 -1.8l0 -0.96a.9.9 0 0 0 0 -1.8l0 -0.96Z", low: true },
  { part: "mark", as: "line", d: "M6.25 5.25h3.5c.62 0 1 .38 1 1v3.5c0 .62-.38 1-1 1h-3.5c-.62 0-1-.38-1-1v-3.5c0-.62 .38-1 1-1Z", cut: true, stone: true },
]

/* It sticks on. */
const motion: IconMotion = {
  paper: settle(0.6),
  mark: settle(0.6),
}

function PostageStampIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PostageStampIcon }
