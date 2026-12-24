import { EASE_IN, EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Each shape does the move that suits it: the triangle hops, the square tumbles, the circle rolls off and back. */
const motion: IconMotion = {
  triangle: {
    duration: 420,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.4px)", offset: 0.34, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.66, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.83, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  square: {
    origin: "4.25px 11.75px",
    delay: 70,
    duration: 430,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
  circle: {
    delay: 130,
    duration: 370,
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(1.2px)", offset: 0.34, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ShapesIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="triangle" d="M6.59 2.28c0.3-0.4 0.91-0.8 1.41-0.8c0.5 0 1.11 0.39 1.41 0.79l1.8 2.96c0.23 0.47 0.28 1.22 0.03 1.67c-0.25 0.45-0.92 0.79-1.44 0.84l-3.6 0c-0.52-0.05-1.19-0.39-1.44-0.84c-0.25-0.45-0.2-1.2 0.03-1.67Z" {...SOLID} />
          <path data-part="square" d="M3.25 9h2a1.75 1.75 0 0 1 1.75 1.75v2a1.75 1.75 0 0 1 -1.75 1.75h-2a1.75 1.75 0 0 1 -1.75 -1.75v-2a1.75 1.75 0 0 1 1.75 -1.75Z" {...SOLID} />
          <path data-part="circle" d="M11.75 8.85a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0 -5.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="triangle" d="M7.23 2.67A0.9 0.9 0 0 1 8.77 2.67L10.57 5.63A0.9 0.9 0 0 1 9.8 7L6.2 7A0.9 0.9 0 0 1 5.43 5.63Z" />
          <path data-part="square" d="M3.25 9.75h2a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1Z" />
          <path data-part="circle" d="M11.75 9.6a2.15 2.15 0 1 0 0 4.3 2.15 2.15 0 0 0 0 -4.3Z" />
        </>
      )}
    </Icon>
  )
}

export { ShapesIcon }
