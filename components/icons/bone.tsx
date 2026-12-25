import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bone", as: "body", d: "M11.82 4.18C13.09 3.62 14.26 4 14.75 4.99C15.39 6.2 14.61 7.54 13.34 7.68C12.31 7.79 11.39 7.08 10.51 7.96L7.96 10.51C7.08 11.39 7.79 12.31 7.68 13.34C7.54 14.61 6.2 15.39 4.99 14.75C4 14.26 3.62 13.09 4.18 11.82C2.91 12.38 1.74 12 1.25 11.01C.61 9.8 1.39 8.46 2.66 8.32C3.69 8.21 4.61 8.92 5.49 8.04L8.04 5.49C8.92 4.61 8.21 3.69 8.32 2.66C8.46 1.39 9.8 .61 11.01 1.25C12 1.74 12.38 2.91 11.82 4.18Z", low: true },
  { part: "shine", as: "line", d: "M9.06 6.94l-2.12 2.12", cut: true, stone: true },
]

/* It rocks and comes to rest. */
const motion: IconMotion = {
  bone: swing(-20),
  shine: swing(-20),
}

function BoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoneIcon }
