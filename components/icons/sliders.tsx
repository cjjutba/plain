import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two knobs slide past each other and spring back. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-2.25px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  bottom: {
    delay: 60,
    duration: 440,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(2.25px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function SlidersIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="rail" d="M2 4.75h4M10 11.25h4" />
          <path data-part="top" d="M10.75 2a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0 -5.5Z" {...SOLID} />
          <path data-part="bottom" d="M5.25 8.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0 -5.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="rail" d="M2 4.75h4M10 11.25h4" />
          <path data-part="top" d="M10.75 2.75a2 2 0 1 0 0 4 2 2 0 0 0 0 -4Z" />
          <path data-part="bottom" d="M5.25 9.25a2 2 0 1 0 0 4 2 2 0 0 0 0 -4Z" />
        </>
      )}
    </Icon>
  )
}

export { SlidersIcon }
