import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two bars are pulled apart and spring back, one just after the other. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  bottom: {
    delay: 60,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function HashIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="posts" d="M6.5 2.25 5 13.75M11 2.25 9.5 13.75" strokeWidth={2.1} />
          <path data-part="top" d="M2.75 5.5h11" strokeWidth={2.1} />
          <path data-part="bottom" d="M2.25 10.5h11" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="posts" d="M6.5 2 5 14M11 2 9.5 14" />
          <path data-part="top" d="M2.5 5.5H14" />
          <path data-part="bottom" d="M2 10.5h11.5" />
        </>
      )}
    </Icon>
  )
}

export { HashIcon }
