import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A nudge in the direction it points. Nothing separates, so there is no gap. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.5px, 0px)" },
      { transform: "none" },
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
