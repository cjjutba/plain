import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "shackle", as: "line", d: "M6.75 8.4v-.65a1.25 1.25 0 0 1 2.5 0v.65", cut: true },
  { part: "mark", as: "body", d: "M6.65 8.4h2.7c.56 0 .9 .34 .9 .9v1.3c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.3c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
]

/* The lock on the folder snaps shut. */
const motion: IconMotion = {
  folder: settle(0.4, { delay: 210 }),
  mark: settle(0.5, { delay: 90 }),
  shackle: [settle(0.5, { delay: 90 }), stretchY(0.75, "8px 8.4px", { delay: 90 })],
}

function FolderLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderLockIcon }
