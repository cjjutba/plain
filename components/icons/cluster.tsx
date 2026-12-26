import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M7.28 2.12C7.72 1.86 8.28 1.86 8.72 2.12L9.83 2.76C10.28 3.02 10.55 3.49 10.55 4.01L10.55 5.29C10.55 5.81 10.28 6.28 9.83 6.54L8.72 7.18C8.28 7.44 7.72 7.44 7.28 7.18L6.17 6.54C5.72 6.28 5.45 5.81 5.45 5.29L5.45 4.01C5.45 3.49 5.72 3.02 6.17 2.76Z", stone: true },
  { part: "low", as: "body", d: "M3.63 8.77C4.07 8.51 4.63 8.51 5.07 8.77L6.18 9.41C6.63 9.67 6.9 10.14 6.9 10.66L6.9 11.94C6.9 12.46 6.63 12.93 6.18 13.19L5.07 13.83C4.63 14.09 4.07 14.09 3.63 13.83L2.52 13.19C2.07 12.93 1.8 12.46 1.8 11.94L1.8 10.66C1.8 10.14 2.07 9.67 2.52 9.41Z", low: true },
  { part: "low", as: "body", d: "M10.93 8.77C11.37 8.51 11.93 8.51 12.37 8.77L13.48 9.41C13.93 9.67 14.2 10.14 14.2 10.66L14.2 11.94C14.2 12.46 13.93 12.93 13.48 13.19L12.37 13.83C11.93 14.09 11.37 14.09 10.93 13.83L9.82 13.19C9.37 12.93 9.1 12.46 9.1 11.94L9.1 10.66C9.1 10.14 9.37 9.67 9.82 9.41Z", low: true },
]

/* The nodes pull together. */
const motion: IconMotion = {
  top: nudge(0, -0.5),
  low: nudge(0, 0.4, { delay: 60 }),
}

function ClusterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClusterIcon }
