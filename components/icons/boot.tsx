import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boot", as: "body", d: "M4 1.5h5c.65 0 1 .35 1 1v4c0 .9.35 1.4 1.2 1.65l1.3.4c1.35.4 2 1.25 2 2.6v.35H3V2.5c0-.65.35-1 1-1Z", low: true, joined: true },
  { part: "laces", as: "line", d: "M7.75 4.25H10M7.75 6.75H10", cut: true },
  { part: "sole", as: "body", d: "M3 11.5h11.5v1.75c0 .85-.4 1.25-1.25 1.25h-9c-.85 0-1.25-.4-1.25-1.25Z", joined: true, stone: true },
]

/* It stamps on the ground. */
const motion: IconMotion = {
  boot: hop(1, "8px 14.5px"),
  laces: hop(1, "8px 14.5px"),
  sole: hop(1, "8px 14.5px"),
}

function BootIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BootIcon }
