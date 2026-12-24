import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is drawn again and the tip shoots down. */
const motion: IconMotion = {
  line: { draw: 18, duration: 420 },
  tip: {
    duration: 600,
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(0px, 0px)", offset: 0.45, easing: EASE_OUT },
      { transform: "translate(1.25px, 1.25px)", offset: 0.68, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function TrendingDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="line" d="M1.75 4.75l3.8 3.8a1 1 0 0 0 1.4 0l1.6-1.6a1 1 0 0 1 1.4 0l4.3 4.3" strokeWidth={2.25} />
          <path data-part="tip" d="M10.5 11.25h3.75V7.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="line" d="M1.75 4.75l3.8 3.8a1 1 0 0 0 1.4 0l1.6-1.6a1 1 0 0 1 1.4 0l4.3 4.3" />
          <path data-part="tip" d="M10.5 11.25h3.75V7.5" />
        </>
      )}
    </Icon>
  )
}

export { TrendingDownIcon }
