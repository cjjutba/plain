import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is drawn from left to right. */
const motion: IconMotion = {
  line: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 13" },
      { strokeDasharray: "13 13" },
    ],
  },
}

function LineChartIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="axis" d="M2.25 2.75v8.5a2 2 0 0 0 2 2h9" />
          <path data-part="line" d="M5.9 9.4l2.1-2.6 2 1.75L13.25 4.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="axis" d="M2.5 2.75v8.5a2 2 0 0 0 2 2h8.75" />
          <path data-part="line" d="M5.5 9.75l2.4-3 2 1.75 3.6-4.75" />
        </>
      )}
    </Icon>
  )
}

export { LineChartIcon }
