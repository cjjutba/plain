import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M7.22 1.9C7.7 1.62 8.3 1.62 8.78 1.9L9.99 2.6C10.48 2.88 10.77 3.39 10.77 3.95L10.77 5.35C10.77 5.91 10.48 6.42 9.99 6.7L8.78 7.4C8.3 7.68 7.7 7.68 7.22 7.4L6.01 6.7C5.52 6.42 5.23 5.91 5.23 5.35L5.23 3.95C5.23 3.39 5.52 2.88 6.01 2.6Z", stone: true },
  { part: "low", as: "body", d: "M3.57 8.55C4.05 8.27 4.65 8.27 5.13 8.55L6.34 9.25C6.83 9.53 7.12 10.04 7.12 10.6L7.12 12C7.12 12.56 6.83 13.07 6.34 13.35L5.13 14.05C4.65 14.33 4.05 14.33 3.57 14.05L2.36 13.35C1.87 13.07 1.58 12.56 1.58 12L1.58 10.6C1.58 10.04 1.87 9.53 2.36 9.25Z", low: true },
  { part: "low", as: "body", d: "M10.87 8.55C11.35 8.27 11.95 8.27 12.43 8.55L13.64 9.25C14.13 9.53 14.42 10.04 14.42 10.6L14.42 12C14.42 12.56 14.13 13.07 13.64 13.35L12.43 14.05C11.95 14.33 11.35 14.33 10.87 14.05L9.66 13.35C9.17 13.07 8.88 12.56 8.88 12L8.88 10.6C8.88 10.04 9.17 9.53 9.66 9.25Z", low: true },
]

/* The nodes pull together. */
const motion: IconMotion = {
  top: nudge(0, 0.7),
  low: nudge(0, -0.7),
}

function ClusterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClusterIcon }
