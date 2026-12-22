import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The rows move along, one after the other. */
const motion: IconMotion = {
  first: {
    easing: EASE_OUT,
    duration: 280,
    frames: [
      { transform: "none" },
      { transform: "translateX(1.25px)" },
      { transform: "none" },
    ],
  },
  second: {
    easing: EASE_OUT,
    delay: 60,
    duration: 280,
    frames: [
      { transform: "none" },
      { transform: "translateX(1.25px)" },
      { transform: "none" },
    ],
  },
  third: {
    easing: EASE_OUT,
    delay: 120,
    duration: 280,
    frames: [
      { transform: "none" },
      { transform: "translateX(1.25px)" },
      { transform: "none" },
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
