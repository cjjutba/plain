import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.4 2.5h1.45c.56 0 .9 .34 .9 .9v10.2c0 .56-.34 .9-.9 .9h-1.45c-.56 0-.9-.34-.9-.9v-10.2c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "two", as: "body", d: "M5.65 2.5h1.45c.56 0 .9 .34 .9 .9v10.2c0 .56-.34 .9-.9 .9h-1.45c-.56 0-.9-.34-.9-.9v-10.2c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "two", as: "line", d: "M4.75 2.5v12", cut: true, filled: true },
  { part: "lines", as: "line", d: "M1.75 5.5H4.5M5 5.5h2.75", cut: true },
  { part: "three", as: "body", d: "M9.52 1.63l1.41-.35c.54-.14 .96 .11 1.09 .66l2.41 9.65c.14 .54-.11 .96-.66 1.09l-1.41 .35c-.54 .14-.96-.11-1.09-.66l-2.41-9.65c-.14-.54 .11-.96 .66-1.09Z", joined: true, stone: true },
  { part: "three", as: "line", d: "M9.59 4.6l2.67-.67", cut: true },
]

/* The last book leans over. */
const motion: IconMotion = {
  one: settle(0.3),
  two: settle(0.3),
  lines: settle(0.3),
  three: swing(5, "13px 14px"),
}

function LibraryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LibraryIcon }
