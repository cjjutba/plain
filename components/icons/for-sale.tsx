import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "post", as: "line", d: "M2.75 1.5v13M2.75 3.25H14", joined: true },
  { part: "sign", as: "body", d: "M6.25 5.25h6c.78 0 1.25 .48 1.25 1.25v3.25c0 .78-.47 1.25-1.25 1.25h-6c-.77 0-1.25-.47-1.25-1.25v-3.25c0-.77 .48-1.25 1.25-1.25Z", low: true, joined: true },
  { part: "chains", as: "line", d: "M7 3.25v2M11.5 3.25v2" },
  { part: "words", as: "line", d: "M7.25 8.1h4", cut: true, stone: true },
]

/* It swings in the wind. */
const motion: IconMotion = {
  post: settle(0.1),
  sign: swing(6, "9.25px 3.25px"),
  chains: swing(6, "9.25px 3.25px"),
  words: swing(6, "9.25px 3.25px"),
}

function ForSaleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForSaleIcon }
