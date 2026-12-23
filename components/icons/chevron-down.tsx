import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge the way it points, and a spring back. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    duration: 440,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(1.75px)", offset: 0.3, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ChevronDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M4.9 5.5h6.2c.98 0 1.47 1.18.78 1.87l-3.1 3.1a1.1 1.1 0 0 1-1.56 0l-3.1-3.1c-.69-.69-.2-1.87.78-1.87Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M4.25 6.25 8 10l3.75-3.75" />
        </>
      )}
    </Icon>
  )
}

export { ChevronDownIcon }
