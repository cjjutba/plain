import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge in the direction it points. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1.5px)" },
      { transform: "none" },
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
