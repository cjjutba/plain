import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "body", d: "M7.81 6.53C7.93 6.26 8.07 6.26 8.19 6.53L8.72 7.71C8.78 7.85 8.9 7.94 9.05 7.95L10.34 8.09C10.63 8.12 10.67 8.26 10.45 8.45L9.49 9.32C9.39 9.42 9.34 9.57 9.37 9.71L9.64 10.97C9.7 11.26 9.58 11.35 9.33 11.2L8.2 10.55C8.08 10.48 7.92 10.48 7.8 10.55L6.67 11.2C6.42 11.35 6.3 11.26 6.36 10.97L6.63 9.71C6.66 9.57 6.61 9.42 6.51 9.32L5.55 8.45C5.33 8.26 5.37 8.12 5.66 8.09L6.95 7.95C7.1 7.94 7.22 7.85 7.28 7.71Z", cut: true, stone: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: turn(72, "8px 9.05px"),
}

function FolderStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderStarIcon }
