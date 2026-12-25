import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cookie", as: "body", d: "M8.6 1.5a6.5 6.5 0 1 0 5.85 6.2c-1.4.45-2.75-.3-3-1.7-1.6.35-3-.75-2.7-2.3-.6-.55-.65-1.55-.15-2.2Z", low: true },
  { part: "chips", as: "line", d: "M5.25 6.5h.1M7.75 8.25h.1M5.5 10.5h.1M9.75 11h.1", cut: true, stone: true },
]

/* A bite is taken and it bounces back. */
const motion: IconMotion = {
  cookie: swing(-10),
  chips: swing(-10),
}

function CookieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CookieIcon }
