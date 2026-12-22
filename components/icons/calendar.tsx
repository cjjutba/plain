import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The day moves along the week. */
const motion: IconMotion = {
  day: {
    easing: EASE_OUT,
    frames: [
      { transform: "translateX(-5px)" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(-2.5px)" },
      { transform: "translateX(-2.5px)" },
      { transform: "none" },
    ],
  },
  rings: {
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -0.7px)" },
      { transform: "none" },
    ],
  },
}

function CalendarIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="rings" d="M6 2.25h4v-0.5c0-0.41 0.34-0.75 0.75-0.75c0.41 0 0.75 0.34 0.75 0.75v0.5c1.66 0 3 1.34 3 3v0.25c0 0.14-0.11 0.25-0.25 0.25h-12.5c-0.14 0-0.25-0.11-0.25-0.25v-0.25c0-1.66 1.34-3 3-3v-0.5c0-0.41 0.34-0.75 0.75-0.75c0.41 0 0.75 0.34 0.75 0.75Z" {...SOLID} />
          <path data-part="page" d="M1.75 7.15h12.5a0.25 0.25 0 0 1 0.25 0.25v4.1a3 3 0 0 1 -3 3h-7a3 3 0 0 1 -3 -3v-4.1a0.25 0.25 0 0 1 0.25 -0.25ZM10.5 9.45a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0 -2.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="page" d="M4.5 3h7a2.25 2.25 0 0 1 2.25 2.25v6.25a2.25 2.25 0 0 1 -2.25 2.25h-7a2.25 2.25 0 0 1 -2.25 -2.25v-6.25a2.25 2.25 0 0 1 2.25 -2.25ZM2.25 6.6h11.5" />
          <path data-part="rings" d="M5.25 1.75v1.5M10.75 1.75v1.5" />
          <path data-part="day" d="M10.5 9.05a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0 -2.3Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CalendarIcon }
