import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "parents", as: "body", d: "M6.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true },
  { part: "parents", as: "body", d: "M13.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", low: true },
  { part: "bodies", as: "line", d: "M1.5 12.5V10.6c0-2 1.1-3.1 3-3.1.6 0 1.1.1 1.5.3M14.5 12.5V10.6c0-2-1.1-3.1-3-3.1-.6 0-1.1.1-1.5.3" },
  { part: "child", as: "body", d: "M9.5 9a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
  { part: "child", as: "body", d: "M8 11.75C9.7 11.75 10.75 12.5 10.75 13.6C10.75 14.2 10.4 14.5 9.8 14.5L8 14.5L6.2 14.5C5.6 14.5 5.25 14.2 5.25 13.6C5.25 12.5 6.3 11.75 8 11.75Z", stone: true },
]

/* They stand together. */
const motion: IconMotion = {
  parents: settle(0.4),
  bodies: settle(0.2),
  child: hop(0.7, "8px 14.5px"),
}

function FamilyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FamilyIcon }
