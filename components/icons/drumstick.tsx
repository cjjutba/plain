import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bone", as: "body", d: "M5.67 9.02l1.32 1.32l-1.05 1.05c1.05 .46 1.32 1.45 .69 2.07c-.49 .49-1.18 .46-1.71-.07c-.62 .36-1.28 .16-1.87-.43s-.79-1.25-.43-1.87c-.53-.53-.56-1.22-.07-1.71c.62-.62 1.61-.36 2.07 .69Z", low: true, stone: true },
  { part: "meat", as: "body", d: "M13.4 2.6C15.37 4.58 15.11 7.14 13.33 8.92C11.36 10.89 8.96 10.2 7.64 10.66C7.31 10.79 7.08 10.76 6.82 10.49L6.16 9.84L5.51 9.18C5.24 8.92 5.21 8.69 5.34 8.36C5.8 7.04 5.11 4.64 7.08 2.67C8.86 .89 11.42 .63 13.4 2.6Z", over: true },
  { part: "shine", as: "line", d: "M8.89 4.48c.72-.72 1.58-.85 2.37-.39", cut: true },
]

/* It is lifted for a bite. */
const motion: IconMotion = {
  bone: swing(9, "4px 12px"),
  meat: swing(9, "4px 12px"),
  shine: swing(9, "4px 12px"),
}

function DrumstickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DrumstickIcon }
