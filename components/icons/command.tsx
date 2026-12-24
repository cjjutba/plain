import { EASE_IN_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The four loops turn by one, go a little too far and settle. */
const motion: IconMotion = {
  loops: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
}

const LOOPS =
  "M5.75 4v8a1.75 1.75 0 1 1 -1.75 -1.75h8a1.75 1.75 0 1 1 -1.75 1.75v-8a1.75 1.75 0 1 1 1.75 1.75h-8A1.75 1.75 0 1 1 5.75 4Z"

function CommandIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? <path data-part="loops" d={LOOPS} strokeWidth={2.25} /> : <path data-part="loops" d={LOOPS} />}
    </Icon>
  )
}

export { CommandIcon }
