import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "binder", as: "body", d: "M5 1.5h7c1.24 0 2 .76 2 2v9c0 1.24-.76 2-2 2h-7c-1.24 0-2-.76-2-2v-9c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "spine", as: "line", d: "M6.25 1.75v12.5", cut: true },
  { part: "rings", as: "line", d: "M1.7 5h2.55M1.7 8h2.55M1.7 11h2.55", lined: true },
  { part: "rings", as: "line", d: "M1.7 5h1.05M1.7 8h1.05M1.7 11h1.05", filled: true },
  { part: "label", as: "line", d: "M8.75 5.25h2.75", cut: true, stone: true },
]

/* The rings close. */
const motion: IconMotion = {
  binder: settle(0.3),
  spine: settle(0.3),
  rings: nudge(0.6, 0),
  label: settle(0.5),
}

function BinderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BinderIcon }
