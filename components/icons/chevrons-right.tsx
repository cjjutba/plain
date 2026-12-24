import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both arrows nudge to the right, the front one a little further. */
const motion: IconMotion = {
  front: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateX(1.5px)" },
      { transform: "none" },
    ],
  },
  back: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateX(0.9px)" },
      { transform: "none" },
    ],
  },
}

function ChevronsRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="back" d="M2.7 4.9v6.2c0 .98 1.18 1.47 1.87.78l3.1-3.1c.21-.21.32-.49.32-.78s-.12-.57-.32-.78l-3.1-3.1c-.69-.69-1.87-.2-1.87.78Z" {...SOLID} />
          <path data-part="front" d="M8.6 4.9v6.2c0 .98 1.18 1.47 1.87.78l3.1-3.1c.21-.21.32-.49.32-.78s-.12-.57-.32-.78l-3.1-3.1c-.69-.69-1.87-.2-1.87.78Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="back" d="M4 4.25 7.75 8 4 11.75" />
          <path data-part="front" d="M8.25 4.25 12 8l-3.75 3.75" />
        </>
      )}
    </Icon>
  )
}

export { ChevronsRightIcon }
