import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "teat", as: "body", d: "M8 .9C8.9 .9 9.2 1.5 9.2 2.2C9.2 3 10.5 3.2 10.5 4.25L8 4.25L5.5 4.25C5.5 3.2 6.8 3 6.8 2.2C6.8 1.5 7.1 .9 8 .9Z", joined: true, stone: true },
  { part: "collar", as: "body", d: "M5.1 4.25h5.8c.37 0 .6 .23 .6 .6v.8c0 .37-.23 .6-.6 .6h-5.8c-.37 0-.6-.23-.6-.6v-.8c0-.37 .23-.6 .6-.6Z" },
  { part: "bottle", as: "body", d: "M5 6.25h6v5.5c0 1.85-.9 2.75-2.75 2.75h-.5C5.9 14.5 5 13.6 5 11.75Z", low: true, joined: true },
  { part: "marks", as: "line", d: "M5.25 9h2M5.25 11.25h2", cut: true },
]

/* It is tipped to drink. */
const motion: IconMotion = {
  teat: swing(11, "8px 13px"),
  collar: swing(11, "8px 13px"),
  bottle: swing(11, "8px 13px"),
  marks: swing(11, "8px 13px"),
}

function BabyBottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BabyBottleIcon }
