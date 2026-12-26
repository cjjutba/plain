import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M4.5 2h7c.55 0 .8.3.75.8l-.6 8.2h-7.3l-.6-8.2c-.05-.5.2-.8.75-.8Z", low: true, joined: true },
  { part: "band", as: "line", d: "M4.4 8h7.2", cut: true, stone: true },
  { part: "brim", as: "body", d: "M1.5 11.75c0-.5.25-.75.75-.75h11.5c.5 0 .75.25.75.75C14.5 13.2 13.2 14 11 14H5c-2.2 0-3.5-.8-3.5-2.25Z", low: true, joined: true },
]

/* It is lifted in a greeting. */
const motion: IconMotion = {
  hat: hop(1.2, "8px 14px"),
  band: hop(1.2, "8px 14px"),
  brim: hop(1.2, "8px 14px"),
}

function TopHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TopHatIcon }
