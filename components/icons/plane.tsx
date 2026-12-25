import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M11.64 2.34c.92-.92 1.84-1.01 2.3-.55s.37 1.38-.55 2.3L11.64 5.84l.92 4.69c.09 .46 0 .83-.32 1.1l-.32 .32c-.46 .46-1.01 .37-1.29-.23L8.97 8.5l-1.84 1.84l.14 1.24c.05 .37-.05 .69-.32 .92c-.41 .37-.87 .28-1.1-.18l-.83-1.56l-1.61-.87c-.46-.23-.55-.69-.18-1.1c.23-.28 .55-.37 .92-.32l1.29 .14l1.84-1.84L4 5.05c-.6-.28-.69-.83-.23-1.29l.32-.32c.28-.32 .64-.41 1.1-.32l4.69 .92Z" },
  { part: "trail", as: "line", d: "M1.75 14.25l1.75-1.75", stone: true },
]

/* It draws back, takes off, leaves a trail and glides home. */
const motion: IconMotion = {
  plane: nudge(1.7, -1.7),
  trail: pop(0.3, "1.75px 14.25px"),
}

function PlaneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneIcon }
