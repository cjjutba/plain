import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 8.5c0 2.5.75 4.5 2.5 6" },
  { part: "leaves", as: "body", d: "M2.38 7.9C1.75 7.6 1.37 7.02 1.37 6.4C1.37 5.4 2.17 4.65 3.25 4.65C4.75 4.65 6 5.8 7.05 7.45C7.15 7.6 7.2 7.75 7.2 7.9C7.2 8.05 7.15 8.2 7.05 8.35C6 10 4.75 11.15 3.25 11.15C2.17 11.15 1.37 10.4 1.37 9.4C1.37 8.77 1.75 8.2 2.38 7.9Z", low: true, joined: true },
  { part: "leaves", as: "body", d: "M13.62 7.9C14.25 8.2 14.63 8.78 14.63 9.4C14.63 10.4 13.83 11.15 12.75 11.15C11.25 11.15 10 10 8.95 8.35C8.85 8.2 8.8 8.05 8.8 7.9C8.8 7.75 8.85 7.6 8.95 7.45C10 5.8 11.25 4.65 12.75 4.65C13.83 4.65 14.63 5.4 14.63 6.4C14.63 7.03 14.25 7.6 13.62 7.9Z", low: true, joined: true },
  { part: "one", as: "body", d: "M8 2.28C8.3 1.65 8.88 1.27 9.5 1.27C10.5 1.27 11.25 2.07 11.25 3.15C11.25 4.65 10.1 5.9 8.45 6.95C8.3 7.05 8.15 7.1 8 7.1C7.85 7.1 7.7 7.05 7.55 6.95C5.9 5.9 4.75 4.65 4.75 3.15C4.75 2.07 5.5 1.27 6.5 1.27C7.13 1.27 7.7 1.65 8 2.28Z", joined: true, stone: true },
]

/* The leaves open and the stem sways. */
const motion: IconMotion = {
  leaves: pop(1.08, "8px 8px"),
  one: pop(1.15, "8px 7px"),
  stem: swing(8, "8px 8px"),
}

function CloverIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloverIcon }
