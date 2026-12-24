import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dividers squeeze together and spring apart. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateY(-1.2px)", offset: 0.46, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  bottom: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateY(1.2px)", offset: 0.46, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function RowsIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M4 1.5h8a2.5 2.5 0 0 1 2.5 2.5v0.75a0.5 0.5 0 0 1 -0.5 0.5h-12a0.5 0.5 0 0 1 -0.5 -0.5v-0.75a2.5 2.5 0 0 1 2.5 -2.5Z" {...SOLID} />
          <path data-part="middle" d="M2 6.25h12a0.5 0.5 0 0 1 0.5 0.5v2.5a0.5 0.5 0 0 1 -0.5 0.5h-12a0.5 0.5 0 0 1 -0.5 -0.5v-2.5a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
          <path data-part="bottom" d="M2 10.75h12a0.5 0.5 0 0 1 0.5 0.5v0.75a2.5 2.5 0 0 1 -2.5 2.5h-8a2.5 2.5 0 0 1 -2.5 -2.5v-0.75a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4.5 2.75h7a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-7a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="top" d="M2.25 6.25h11.5" />
          <path data-part="bottom" d="M2.25 9.75h11.5" />
        </>
      )}
    </Icon>
  )
}

export { RowsIcon }
