import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.5 8h2M7 8h2M12.5 8h2" },
  { part: "left", as: "body", d: "M4 5.5h8c.5 0 .7-.3.45-.75L11 2c-.2-.35-.45-.5-.85-.5h-4.3c-.4 0-.65.15-.85.5L3.55 4.75C3.3 5.2 3.5 5.5 4 5.5Z", low: true },
  { part: "right", as: "body", d: "M4 10.5h8c.5 0 .7.3.45.75L11 14c-.2.35-.45.5-.85.5h-4.3c-.4 0-.65-.15-.85-.5l-1.45-2.75c-.25-.45-.05-.75.45-.75Z", stone: true },
]

/* It turns over. */
const motion: IconMotion = {
  line: settle(0.1),
  left: stretchY(0.8, "8px 5.5px"),
  right: stretchY(0.8, "8px 10.5px"),
}

function FlipVerticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlipVerticalIcon }
