import { Icon, blink, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "octopus", as: "body", d: "M8 1.5C11 1.5 12.75 3.6 12.75 6.5C12.75 8.6 12 9.5 12 10.75C12 12 13 11.9 14.25 11.75C14.1 13.5 12.9 14.25 11.4 14.25C10.4 14.25 9.75 13.75 9.5 12.75C9.4 13.8 8.9 14.5 8 14.5C7.1 14.5 6.6 13.8 6.5 12.75C6.25 13.75 5.6 14.25 4.6 14.25C3.1 14.25 1.9 13.5 1.75 11.75C3 11.9 4 12 4 10.75C4 9.5 3.25 8.6 3.25 6.5C3.25 3.6 5 1.5 8 1.5Z", low: true },
  { part: "eyes", as: "line", d: "M6.1 7h.1M9.8 7h.1", cut: true },
  { part: "mouth", as: "line", d: "M7.1 9c.6.4 1.2.4 1.8 0", cut: true, stone: true },
]

/* Its arms curl. */
const motion: IconMotion = {
  octopus: stretchY(0.94, "8px 2px"),
  eyes: [stretchY(0.94, "8px 2px"), blink("8px 7px")],
  mouth: settle(0.3),
}

function OctopusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OctopusIcon }
