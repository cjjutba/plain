import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M13.74 2.56l-5.04 5.04" },
  { part: "brush", as: "body", d: "M5.85 7.43l3.02 3.02l-2.42 4.57c-.24 .44-.57 .5-.91 .17l-4.43-4.43c-.34-.34-.27-.67 .17-.91Z", low: true, joined: true },
  { part: "hairs", as: "line", d: "M4.44 10.38l-1.68 1.68M5.92 11.86l-1.68 1.68", cut: true },
  { part: "collar", as: "body", d: "M7.53 6.42l2.35 2.35c.21 .21 .21 .46 0 .67l-.67 .67c-.21 .21-.46 .21-.67 0l-2.35-2.35c-.21-.21-.21-.46 0-.67l.67-.67c.21-.21 .46-.21 .67 0Z", joined: true, stone: true },
]

/* It sweeps from side to side. */
const motion: IconMotion = {
  stick: swing(9, "14px 2px"),
  collar: swing(9, "14px 2px"),
  brush: swing(9, "14px 2px"),
  hairs: swing(9, "14px 2px"),
}

function BroomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BroomIcon }
