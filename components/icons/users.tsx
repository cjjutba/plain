import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "second", as: "body", d: "M10.9 2.7c-1.35 0-2.3 .95-2.3 2.3s.95 2.3 2.3 2.3 2.3-.95 2.3-2.3-.95-2.3-2.3-2.3Z" },
  { part: "second", as: "body", d: "M11 9.5c2.2 0 3.6 1 3.6 2.5 0 1.05-.75 1.65-2.1 1.65H9.6c-1.35 0-2.1-.6-2.1-1.65 0-1.5 1.3-2.5 3.5-2.5Z" },
  { part: "first", as: "body", d: "M5.75 2c-1.61 0-2.75 1.14-2.75 2.75s1.14 2.75 2.75 2.75 2.75-1.14 2.75-2.75-1.14-2.75-2.75-2.75Z", over: true, stone: true },
  { part: "first", as: "body", d: "M5.75 9.4c2.7 0 4.4 1.15 4.4 2.9 0 1.25-.85 1.95-2.4 1.95h-4c-1.55 0-2.4-.7-2.4-1.95 0-1.75 1.7-2.9 4.4-2.9Z", over: true },
]

/* The second person steps out from behind and the first makes room. */
const motion: IconMotion = {
  second: shift(1, 0),
  first: shift(-0.5, 0, { delay: 50 }),
}

function UsersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UsersIcon }
