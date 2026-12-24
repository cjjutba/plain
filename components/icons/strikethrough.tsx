import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is drawn through the letter again and pulls it along a little. */
const motion: IconMotion = {
  line: { draw: 12 },
  letter: {
    frames: [
      { transform: "translateX(0px)" },
      { transform: "translateX(0px)", offset: 0.3, easing: EASE_OUT },
      { transform: "translateX(1.25px)", offset: 0.5, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function StrikethroughIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="letter" d="M10.9 4.45C10.5 3.4 9.5 2.75 8 2.75c-1.7 0-2.95.75-2.95 2.1M5.1 11.55c.4 1.05 1.4 1.7 2.9 1.7 1.7 0 2.95-.75 2.95-2.1" strokeWidth={2.25} />
          <path data-part="line" d="M2.5 8h11" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="letter" d="M11 4.6C10.65 3.3 9.6 2.5 8 2.5c-1.8 0-3.1.95-3.1 2.5 0 .3.05.55.15.8M5 11.4c.35 1.3 1.4 2.1 3 2.1 1.8 0 3.1-.95 3.1-2.5 0-.3-.05-.55-.15-.8" />
          <path data-part="line" d="M2.25 8h11.5" />
        </>
      )}
    </Icon>
  )
}

export { StrikethroughIcon }
