import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "line", d: "M11 3.6c.1-.9.75-1.4 1.6-1.4.95 0 1.6.55 1.6 1.4 0 1.2-1.6 1.2-1.6 2.4M12.6 8v.05", stone: true },
]

/* Who is it? */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: hop(0.8, "12.6px 8px"),
}

function UserQuestionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserQuestionIcon }
