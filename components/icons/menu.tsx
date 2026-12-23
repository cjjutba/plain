import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lines come together and spring apart. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(2px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  bottom: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-2px)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function MenuIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M2.5 5h11" strokeWidth={2.25} />
          <path data-part="bottom" d="M2.5 11h11" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="top" d="M2.5 5h11" />
          <path data-part="bottom" d="M2.5 11h11" />
        </>
      )}
    </Icon>
  )
}

export { MenuIcon }
