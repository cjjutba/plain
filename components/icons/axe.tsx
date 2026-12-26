import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M12.04 2.5l-10.01 10.01" },
  { part: "blade", as: "body", d: "M11.02 3.52l1.87 1.87c.75 .61 1.56 .81 2.61 .78c.48 0 .68 .27 .48 .68c-1.05 2.07-2.48 3.5-4.55 4.55c-.41 .2-.68 0-.68-.48c.03-1.05-.17-1.87-.78-2.61l-1.87-1.87Z", joined: true, stone: true },
]

/* It chops. */
const motion: IconMotion = {
  handle: swing(-15, "3px 13px"),
  blade: swing(-15, "3px 13px"),
}

function AxeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AxeIcon }
