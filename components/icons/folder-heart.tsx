import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "body", d: "M8 7.78C8.23 7.3 8.66 7.01 9.14 7.01C9.9 7.01 10.47 7.62 10.47 8.44C10.47 9.58 9.6 10.53 8.34 11.33C8.23 11.4 8.11 11.44 8 11.44C7.89 11.44 7.77 11.4 7.66 11.33C6.4 10.53 5.53 9.58 5.53 8.44C5.53 7.62 6.1 7.01 6.86 7.01C7.34 7.01 7.77 7.3 8 7.78Z", cut: true, stone: true },
]

/* The heart on the folder beats twice. */
const motion: IconMotion = {
  folder: settle(0.4, { delay: 210 }),
  mark: beat("8px 9px"),
}

function FolderHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderHeartIcon }
