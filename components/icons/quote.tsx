import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two marks hop and bounce, one after the other. */
const motion: IconMotion = {
  first: {
    duration: 480,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.34, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.64, easing: EASE_OUT },
      { transform: "translateY(-0.45px)", offset: 0.82, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  second: {
    delay: 80,
    duration: 480,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.34, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.64, easing: EASE_OUT },
      { transform: "translateY(-0.45px)", offset: 0.82, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
}

function QuoteIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M2.35 3h3.55a1.35 1.35 0 0 1 1.35 1.35v4c0 2.45-1.25 4.05-3.45 4.75a.75.75 0 0 1-.95-.88l.65-2.97H2.35a1.35 1.35 0 0 1-1.35-1.35V4.35A1.35 1.35 0 0 1 2.35 3Z" {...SOLID} />
          <path data-part="second" d="M10.1 3h3.55a1.35 1.35 0 0 1 1.35 1.35v4c0 2.45-1.25 4.05-3.45 4.75a.75.75 0 0 1-.95-.88l.65-2.97H10.1a1.35 1.35 0 0 1-1.35-1.35V4.35A1.35 1.35 0 0 1 10.1 3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="first" d="M2.35 3.75H5.9a.6.6 0 0 1 .6.6v4c0 2.1-1 3.45-2.9 4.05l.85-3.9h-2.1a.6.6 0 0 1-.6-.6V4.35a.6.6 0 0 1 .6-.6Z" />
          <path data-part="second" d="M10.1 3.75h3.55a.6.6 0 0 1 .6.6v4c0 2.1-1 3.45-2.9 4.05l.85-3.9h-2.1a.6.6 0 0 1-.6-.6V4.35a.6.6 0 0 1 .6-.6Z" />
        </>
      )}
    </Icon>
  )
}

export { QuoteIcon }
