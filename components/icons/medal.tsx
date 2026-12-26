import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbon", as: "line", d: "M4.5 1.5l2 4M11.5 1.5l-2 4", low: true },
  { part: "medal", as: "body", d: "M12.5 10a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", joined: true },
  { part: "one", as: "line", d: "M7.4 9.1l.85-.6v3", cut: true, stone: true },
]

/* The medal swings on its ribbon. */
const motion: IconMotion = {
  ribbon: settle(0.3),
  medal: swing(9, "8px 3px"),
  one: swing(9, "8px 3px"),
}

function MedalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MedalIcon }
