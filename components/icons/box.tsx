import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid lifts off, drops back and the box takes the knock. */
const motion: IconMotion = {
  lid: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-2px)", offset: 0.32, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.6, easing: EASE_OUT },
      { transform: "translateY(-0.5px)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  box: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(0.6px)", offset: 0.72, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function BoxIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M7.21 1.41c0.45-0.18 1.14-0.18 1.59 0l4.52 2.39c0.28 0.22 0.62 0.7 0.62 1.05c0 0.35-0.35 0.84-0.63 1.06l-4.51 2.38c-0.45 0.18-1.14 0.18-1.59 0l-4.52-2.39c-0.28-0.22-0.62-0.7-0.62-1.05c0-0.35 0.35-0.84 0.63-1.06Z" {...SOLID} />
          <path data-part="box" d="M1.8 8.33c0.04-0.19 0.19-0.5 0.35-0.6c0.17-0.1 0.5-0.07 0.69 0l4.4 2.47c0.16 0.13 0.32 0.41 0.35 0.61l0 2.22c-0.03 0.2-0.17 0.52-0.34 0.62c-0.17 0.1-0.51 0.08-0.7 0.01l-4.41-2.39c-0.16-0.13-0.32-0.41-0.35-0.61ZM14.2 8.33c-0.04-0.19-0.19-0.5-0.35-0.6c-0.17-0.1-0.5-0.07-0.69 0l-4.4 2.47c-0.16 0.13-0.32 0.41-0.35 0.61v2.22c0.03 0.2 0.17 0.52 0.34 0.62c0.17 0.1 0.51 0.08 0.7 0.01l4.41-2.39c0.16-0.13 0.32-0.41 0.35-0.61Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M7.57 1.83A0.9 0.9 0 0 1 8.43 1.83L13.19 4.41A0.5 0.5 0 0 1 13.19 5.29L8.43 7.87A0.9 0.9 0 0 1 7.57 7.87L2.81 5.29A0.5 0.5 0 0 1 2.81 4.41Z" />
          <path data-part="box" d="M2.25 7.75v2.7a1 1 0 0 0 .52.88L8 14.2l5.23-2.87a1 1 0 0 0 .52-.88v-2.7M8 10.9v3.3" />
        </>
      )}
    </Icon>
  )
}

export { BoxIcon }
