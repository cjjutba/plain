import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both arrows nudge to the left and spring back, the front one first and further. */
const motion: IconMotion = {
  front: {
    duration: 480,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-2px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  back: {
    delay: 70,
    duration: 410,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-1.25px)", offset: 0.24, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ChevronsLeftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="front" d="M7.4 4.9v6.2c0 .98-1.18 1.47-1.87.78l-3.1-3.1c-.21-.21-.32-.49-.32-.78s.12-.57.32-.78l3.1-3.1c.69-.69 1.87-.2 1.87.78Z" {...SOLID} />
          <path data-part="back" d="M13.3 4.9v6.2c0 .98-1.18 1.47-1.87.78l-3.1-3.1c-.21-.21-.32-.49-.32-.78s.12-.57.32-.78l3.1-3.1c.69-.69 1.87-.2 1.87.78Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="front" d="M7.75 4.25 4 8l3.75 3.75" />
          <path data-part="back" d="M12 4.25 8.25 8 12 11.75" />
        </>
      )}
    </Icon>
  )
}

export { ChevronsLeftIcon }
