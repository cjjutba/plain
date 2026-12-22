import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge in the direction it points. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateY(1.5px)" },
      { transform: "none" },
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
