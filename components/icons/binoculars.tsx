import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tubes", as: "body", d: "M3.75 3.75c0-.85.4-1.25 1.25-1.25h.75c.85 0 1.25.4 1.25 1.25v7.5c0 1.75-1 2.75-2.75 2.75S1.5 13 1.5 11.25c0-2.5 2.25-4 2.25-7.5Z", low: true, joined: true },
  { part: "tubes", as: "body", d: "M12.25 3.75c0-.85-.4-1.25-1.25-1.25h-.75C9.4 2.5 9 2.9 9 3.75v7.5C9 13 10 14 11.75 14s2.75-1 2.75-2.75c0-2.5-2.25-4-2.25-7.5Z", low: true, joined: true },
  { part: "bridge", as: "line", d: "M7.25 6.25h1.5", stone: true },
  { part: "rings", as: "line", d: "M1.9 9.75h4.85M9.25 9.75h4.85", cut: true, stone: true },
]

/* They look left and right. */
const motion: IconMotion = {
  tubes: drift(0.9),
  bridge: drift(0.9),
  rings: drift(0.9),
}

function BinocularsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BinocularsIcon }
