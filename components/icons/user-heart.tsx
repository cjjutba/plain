import { Icon, beat, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "body", d: "M12.5 3.76C12.7 3.35 13.08 3.1 13.49 3.1C14.15 3.1 14.65 3.63 14.65 4.34C14.65 5.33 13.89 6.15 12.8 6.85C12.7 6.91 12.6 6.95 12.5 6.95C12.4 6.95 12.3 6.91 12.2 6.85C11.11 6.15 10.36 5.33 10.36 4.34C10.36 3.63 10.85 3.1 11.51 3.1C11.92 3.1 12.3 3.35 12.5 3.76Z", stone: true },
]

/* The heart beats twice beside the person. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: beat("12.5px 5px"),
}

function UserHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserHeartIcon }
