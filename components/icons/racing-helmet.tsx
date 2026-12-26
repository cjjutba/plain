import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "helmet", as: "body", d: "M1.75 8.5c0-4 2.65-6.5 6.5-6.5 3.4 0 5.75 2.1 6.25 5.25v4c0 1.65-.85 2.5-2.5 2.5H5c-2 0-3.25-1.75-3.25-5.25Z", low: true },
  { part: "visor", as: "body", d: "M14.35 6H9.25C7.8 6 7 6.75 7 8s.8 2 2.25 2h5.25V7.25C14.45 6.8 14.4 6.4 14.35 6Z", cut: true, joined: true, stone: true },
]

/* The visor closes. */
const motion: IconMotion = {
  helmet: settle(0.3),
  visor: [settle(0.3), stretchY(0.78, "9px 6px")],
}

function RacingHelmetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RacingHelmetIcon }
