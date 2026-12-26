import { Icon, lean, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shelf", as: "body", d: "M3.25 1.5h9.5c.93 0 1.5 .57 1.5 1.5v10c0 .93-.57 1.5-1.5 1.5h-9.5c-.93 0-1.5-.57-1.5-1.5v-10c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "boards", as: "line", d: "M2 8h12", cut: true, joined: true },
  { part: "books", as: "line", d: "M4.75 4v3.75M7 3.75v4M9 4.25l1.75 3.25M4.75 10.5v3.75M11.25 10.5v3.75M9 11v3.25", cut: true, stone: true },
]

/* The books lean over. */
const motion: IconMotion = {
  shelf: settle(0.2),
  boards: settle(0.2),
  books: lean(-7, "8px 14px"),
}

function BookshelfIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookshelfIcon }
