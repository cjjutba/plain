import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bread", as: "body", d: "M4.5 2h7c1.9 0 3 1.05 3 2.6 0 .95-.45 1.7-1.25 2.15v5c0 1.5-.75 2.25-2.25 2.25H5c-1.5 0-2.25-.75-2.25-2.25v-5C1.95 6.3 1.5 5.55 1.5 4.6 1.5 3.05 2.6 2 4.5 2Z", low: true },
  { part: "butter", as: "body", d: "M7.66 6.01l1.88 .68c.44 .16 .61 .53 .45 .96l-.68 1.88c-.16 .44-.53 .61-.96 .45l-1.88-.68c-.43-.16-.61-.53-.45-.96l.68-1.88c.16-.43 .53-.61 .96-.45Z", cut: true, stone: true },
]

/* The toast pops up. */
const motion: IconMotion = {
  bread: nudge(0, -1.2),
  butter: nudge(0, -1.2, { delay: 40 }),
}

function BreadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BreadIcon }
