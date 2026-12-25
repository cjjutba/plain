import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "gear", as: "body", d: "M6.11 3.34Q6.85 3.03 7.02 2.27L7.03 2.21Q7.2 1.45 7.97 1.45L8.03 1.45Q8.8 1.45 8.97 2.21L8.98 2.27Q9.15 3.03 9.89 3.34L9.96 3.37Q10.7 3.67 11.36 3.25L11.41 3.22Q12.06 2.8 12.61 3.35L12.65 3.39Q13.2 3.94 12.78 4.59L12.75 4.64Q12.33 5.3 12.63 6.04L12.66 6.11Q12.97 6.85 13.73 7.02L13.79 7.03Q14.55 7.2 14.55 7.97L14.55 8.03Q14.55 8.8 13.79 8.97L13.73 8.98Q12.97 9.15 12.66 9.89L12.63 9.96Q12.33 10.7 12.75 11.36L12.78 11.41Q13.2 12.06 12.65 12.61L12.61 12.65Q12.06 13.2 11.41 12.78L11.36 12.75Q10.7 12.33 9.96 12.63L9.89 12.66Q9.15 12.97 8.98 13.73L8.97 13.79Q8.8 14.55 8.03 14.55L7.97 14.55Q7.2 14.55 7.03 13.79L7.02 13.73Q6.85 12.97 6.11 12.66L6.04 12.63Q5.3 12.33 4.64 12.75L4.59 12.78Q3.94 13.2 3.39 12.65L3.35 12.61Q2.8 12.06 3.22 11.41L3.25 11.36Q3.67 10.7 3.37 9.96L3.34 9.89Q3.03 9.15 2.27 8.98L2.21 8.97Q1.45 8.8 1.45 8.03L1.45 7.97Q1.45 7.2 2.21 7.03L2.27 7.02Q3.03 6.85 3.34 6.11L3.37 6.04Q3.67 5.3 3.25 4.64L3.22 4.59Q2.8 3.94 3.35 3.39L3.39 3.35Q3.94 2.8 4.59 3.22L4.64 3.25Q5.3 3.67 6.04 3.37Z" },
  { part: "hub", as: "dot", d: "M6.25 8a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0Z", cut: true, stone: true },
]

/* The gear turns on by two teeth and rocks into place. The stone in the middle gives a little. */
const motion: IconMotion = {
  gear: turn(90, "8px 8px", { duration: 700 }),
  hub: pop(0.65, "8px 8px", { delay: 80 }),
}

function SettingsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SettingsIcon }
