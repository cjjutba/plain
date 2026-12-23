import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The screen dips on its stand, which spreads under the weight. */
const motion: IconMotion = {
  screen: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(1.1px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  stand: {
    origin: "8px 13.75px",
    frames: [
      { transform: "scaleX(1)", easing: EASE_OUT },
      { transform: "scaleX(1.3)", offset: 0.36, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
}

function MonitorIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="screen" d="M4 1.5h8a3 3 0 0 1 3 3v4.25a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-4.25a3 3 0 0 1 3 -3Z" {...SOLID} />
          <path data-part="stand" d="M5.5 13.75h5" />
        </>
      ) : (
        <>
          <path data-part="screen" d="M4 2.25h8a2.25 2.25 0 0 1 2.25 2.25v4.25a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-4.25a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="stand" d="M5.5 13.75h5" />
        </>
      )}
    </Icon>
  )
}

export { MonitorIcon }
