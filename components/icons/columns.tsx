import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The dividers squeeze together and spring apart. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(-1.3px)", offset: 0.46, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  right: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.3px)", offset: 0.46, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ColumnsIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M4.25 2h0.5a0.5 0.5 0 0 1 0.5 0.5v11a0.5 0.5 0 0 1 -0.5 0.5h-0.5a2.75 2.75 0 0 1 -2.75 -2.75v-6.5a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="middle" d="M6.75 2h2.5a0.5 0.5 0 0 1 0.5 0.5v11a0.5 0.5 0 0 1 -0.5 0.5h-2.5a0.5 0.5 0 0 1 -0.5 -0.5v-11a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
          <path data-part="right" d="M11.25 2h0.5a2.75 2.75 0 0 1 2.75 2.75v6.5a2.75 2.75 0 0 1 -2.75 2.75h-0.5a0.5 0.5 0 0 1 -0.5 -0.5v-11a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4.5 2.75h7a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-7a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="left" d="M6.1 2.75v10.5" />
          <path data-part="right" d="M9.9 2.75v10.5" />
        </>
      )}
    </Icon>
  )
}

export { ColumnsIcon }
