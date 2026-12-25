import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "body", d: "M8 5.83C8.25 5.3 8.74 4.99 9.26 4.99C10.1 4.99 10.73 5.66 10.73 6.56C10.73 7.82 9.76 8.87 8.38 9.75C8.25 9.84 8.13 9.88 8 9.88C7.87 9.88 7.75 9.84 7.62 9.75C6.24 8.87 5.27 7.82 5.27 6.56C5.27 5.66 5.9 4.99 6.74 4.99C7.27 4.99 7.75 5.3 8 5.83Z", cut: true, stone: true },
]

/* The heart in the bubble beats twice. */
const motion: IconMotion = {
  bubble: pop(1.06, "4px 14px"),
  mark: beat("8px 7.25px"),
}

function MessageHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageHeartIcon }
