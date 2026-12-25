import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M11.54 2.44c.92-.92 1.84-1.01 2.3-.55s.37 1.38-.55 2.3L11.54 5.94l.92 4.69c.09 .46 0 .83-.32 1.1l-.32 .32c-.46 .46-1.01 .37-1.29-.23L8.87 8.6l-1.84 1.84l.14 1.24c.05 .37-.05 .69-.32 .92c-.41 .37-.87 .28-1.1-.18l-.83-1.56l-1.61-.87c-.46-.23-.55-.69-.18-1.1c.23-.28 .55-.37 .92-.32l1.29 .14l1.84-1.84L3.9 5.15c-.6-.28-.69-.83-.23-1.29l.32-.32c.28-.32 .64-.41 1.1-.32l4.69 .92Z" },
  { part: "puff", as: "dot", d: "M1.15 13.5a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0Z", stone: true },
]

/* It draws back, takes off with a puff behind it and glides home. */
const motion: IconMotion = {
  plane: nudge(1.7, -1.7),
  puff: pop(0.2, "2.7px 13.3px"),
}

function PlaneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneIcon }
