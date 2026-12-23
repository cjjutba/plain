import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge the way it points, and a spring back. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    duration: 440,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.3, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function ChevronUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M11.1 10.5l-6.2 0c-0.98 0-1.47-1.18-0.78-1.87l3.1-3.1c0.21-0.21 0.49-0.32 0.78-0.32c0.29 0 0.57 0.12 0.78 0.32l3.1 3.1c0.69 0.69 0.2 1.87-0.78 1.87Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M4.25 9.75 8 6l3.75 3.75" />
        </>
      )}
    </Icon>
  )
}

export { ChevronUpIcon }
