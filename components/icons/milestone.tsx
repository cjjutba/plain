import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hill", as: "body", d: "M1.75 12.6l4.5-5.35c1.1-1.3 2.4-1.3 3.5 0l4.5 5.35c.75.9.35 1.9-.85 1.9H2.6c-1.2 0-1.6-1-.85-1.9Z", low: true, joined: true },
  { part: "pole", as: "line", d: "M8 6.25V1.75" },
  { part: "mark", as: "body", d: "M8 1.5h3.6c.4 0 .6.35.35.65L11.2 3.1l.75.95c.25.3.05.65-.35.65H8Z", joined: true, stone: true },
]

/* The flag is raised and flutters. */
const motion: IconMotion = {
  pole: stretchY(1.13, "8px 6.25px"),
  mark: [nudge(0, -0.55), stretch(0.85, "8px 3px", { delay: 90 })],
}

function MilestoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MilestoneIcon }
