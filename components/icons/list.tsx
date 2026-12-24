import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  first: {
    duration: 400,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  second: {
    delay: 60,
    duration: 400,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  third: {
    delay: 120,
    duration: 400,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ListIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M2.75 2.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="first" d="M6.5 4h7.25" strokeWidth={2.25} />
          <path data-part="second" d="M2.75 6.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="second" d="M6.5 8h7.25" strokeWidth={2.25} />
          <path data-part="third" d="M2.75 10.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="third" d="M6.5 12h7.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="first" d="M2.75 2.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="first" d="M6.5 4h7.25" />
          <path data-part="second" d="M2.75 6.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="second" d="M6.5 8h7.25" />
          <path data-part="third" d="M2.75 10.95a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
          <path data-part="third" d="M6.5 12h7.25" />
        </>
      )}
    </Icon>
  )
}

export { ListIcon }
