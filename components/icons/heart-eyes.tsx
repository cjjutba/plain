import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "dot", d: "M5.5 5.46C5.65 5.15 5.94 4.96 6.25 4.96C6.75 4.96 7.13 5.36 7.13 5.9C7.13 6.65 6.55 7.28 5.73 7.8C5.65 7.85 5.57 7.88 5.5 7.88C5.43 7.88 5.35 7.85 5.28 7.8C4.45 7.28 3.88 6.65 3.88 5.9C3.88 5.36 4.25 4.96 4.75 4.96C5.06 4.96 5.35 5.15 5.5 5.46ZM10.5 5.46C10.65 5.15 10.94 4.96 11.25 4.96C11.75 4.96 12.13 5.36 12.13 5.9C12.13 6.65 11.55 7.28 10.73 7.8C10.65 7.85 10.58 7.88 10.5 7.88C10.43 7.88 10.35 7.85 10.28 7.8C9.45 7.28 8.88 6.65 8.88 5.9C8.88 5.36 9.25 4.96 9.75 4.96C10.06 4.96 10.35 5.15 10.5 5.46Z", cut: true, stone: true },
  { part: "mouth", as: "line", d: "M5.25 9.75c.65 1.1 1.55 1.6 2.75 1.6s2.1-.5 2.75-1.6", cut: true },
]

/* Its eyes beat. */
const motion: IconMotion = {
  face: settle(0.2),
  eyes: beat("8px 6.4px"),
  mouth: settle(0.2),
}

function HeartEyesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeartEyesIcon }
