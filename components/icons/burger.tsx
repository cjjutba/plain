import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M2 6.5C2 3.6 4.4 1.75 8 1.75s6 1.85 6 4.75c0 .5-.2.75-.75.75H2.75C2.2 7.25 2 7 2 6.5Z", low: true },
  { part: "seeds", as: "line", d: "M6 4.25h.1M9.5 4h.1", cut: true },
  { part: "filling", as: "line", d: "M1.5 9.4c1.1 0 1.1.95 2.15.95s1.1-.95 2.2-.95 1.1.95 2.15.95 1.1-.95 2.15-.95 1.1.95 2.2.95 1.05-.95 2.15-.95", stone: true },
  { part: "bottom", as: "body", d: "M2 12.25h12c0 1.5-.9 2.25-2.25 2.25h-7.5C2.9 14.5 2 13.75 2 12.25Z", low: true },
]

/* The bun is squeezed and springs back. */
const motion: IconMotion = {
  top: nudge(0, 0.8),
  seeds: nudge(0, 0.8),
  filling: stretch(1.08),
  bottom: nudge(0, -0.5),
}

function BurgerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BurgerIcon }
