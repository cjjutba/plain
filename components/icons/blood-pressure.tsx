import { Icon, beat, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cuff", as: "body", d: "M3.75 1.5h4c1.4 0 2.25 .86 2.25 2.25v4c0 1.4-.85 2.25-2.25 2.25h-4c-1.39 0-2.25-.85-2.25-2.25v-4c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "heart", as: "body", d: "M5.75 4.55C5.97 4.1 6.38 3.83 6.83 3.83C7.55 3.83 8.09 4.41 8.09 5.18C8.09 6.26 7.26 7.16 6.07 7.92C5.97 7.99 5.86 8.02 5.75 8.02C5.64 8.02 5.53 7.99 5.43 7.92C4.24 7.16 3.41 6.26 3.41 5.18C3.41 4.41 3.95 3.83 4.67 3.83C5.12 3.83 5.53 4.1 5.75 4.55Z", cut: true, stone: true },
  { part: "tube", as: "line", d: "M5.75 10v1.5c0 1 .5 1.5 1.5 1.5h2.25" },
  { part: "bulb", as: "body", d: "M11.35 10.75h1.3c1.15 0 1.85 .7 1.85 1.85v.05c0 1.15-.7 1.85-1.85 1.85h-1.3c-1.15 0-1.85-.7-1.85-1.85v-.05c0-1.15 .7-1.85 1.85-1.85Z", low: true },
]

/* The heart beats as the cuff fills. */
const motion: IconMotion = {
  cuff: pop(1.04, "5.75px 5.75px"),
  heart: beat("5.75px 5.75px"),
  tube: settle(0.2),
  bulb: stretch(0.85, "14.5px 12.5px"),
}

function BloodPressureIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BloodPressureIcon }
