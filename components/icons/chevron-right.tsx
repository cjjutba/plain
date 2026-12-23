import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge the way it points, and a spring back. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    duration: 440,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.75px)", offset: 0.3, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ChevronRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M5.5 11.1l0-6.2c0-0.98 1.18-1.47 1.87-0.78l3.1 3.1c0.21 0.21 0.32 0.49 0.32 0.78c0 0.29-0.12 0.57-0.32 0.78l-3.1 3.1c-0.69 0.69-1.87 0.2-1.87-0.78Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M6.25 4.25 10 8l-3.75 3.75" />
        </>
      )}
    </Icon>
  )
}

export { ChevronRightIcon }
