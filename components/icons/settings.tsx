import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "gear", as: "body", d: "M6.06 3.24Q6.79 2.94 6.93 2.23L6.94 2.17Q7.08 1.46 7.96 1.46L8.04 1.46Q8.92 1.46 9.06 2.17L9.07 2.23Q9.21 2.94 9.94 3.24L10 3.27Q10.72 3.57 11.32 3.16L11.37 3.13Q11.97 2.73 12.6 3.35L12.65 3.4Q13.27 4.03 12.87 4.63L12.84 4.68Q12.43 5.28 12.73 6L12.76 6.06Q13.06 6.79 13.77 6.93L13.83 6.94Q14.54 7.08 14.54 7.96L14.54 8.04Q14.54 8.92 13.83 9.06L13.77 9.07Q13.06 9.21 12.76 9.94L12.73 10Q12.43 10.72 12.84 11.32L12.87 11.37Q13.27 11.97 12.65 12.6L12.6 12.65Q11.97 13.27 11.37 12.87L11.32 12.84Q10.72 12.43 10 12.73L9.94 12.76Q9.21 13.06 9.07 13.77L9.06 13.83Q8.92 14.54 8.04 14.54L7.96 14.54Q7.08 14.54 6.94 13.83L6.93 13.77Q6.79 13.06 6.06 12.76L6 12.73Q5.28 12.43 4.68 12.84L4.63 12.87Q4.03 13.27 3.4 12.65L3.35 12.6Q2.73 11.97 3.13 11.37L3.16 11.32Q3.57 10.72 3.27 10L3.24 9.94Q2.94 9.21 2.23 9.07L2.17 9.06Q1.46 8.92 1.46 8.04L1.46 7.96Q1.46 7.08 2.17 6.94L2.23 6.93Q2.94 6.79 3.24 6.06L3.27 6Q3.57 5.28 3.16 4.68L3.13 4.63Q2.73 4.03 3.35 3.4L3.4 3.35Q4.03 2.73 4.63 3.13L4.68 3.16Q5.28 3.57 6 3.27Z" },
  { part: "hub", as: "body", d: "M10.15 8a2.15 2.15 0 1 1 -4.3 0a2.15 2.15 0 1 1 4.3 0Z", cut: true, stone: true },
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
