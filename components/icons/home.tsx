import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The roof lifts, drops back and the walls take the knock. */
const motion: IconMotion = {
  roof: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.6px)", offset: 0.32, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.6, easing: EASE_OUT },
      { transform: "translateY(-0.45px)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  walls: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(0.5px)", offset: 0.72, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function HomeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="roof" d="M1.75 7.1 6.95 2.55a1.6 1.6 0 0 1 2.1 0l5.2 4.55" />
          <path data-part="walls" d="M2.7 8.89c0.02-0.17 0.13-0.41 0.26-0.54l4.41-3.6c0.17-0.13 0.43-0.23 0.63-0.23c0.2 0 0.46 0.1 0.63 0.23l4.41 3.6c0.12 0.12 0.24 0.37 0.26 0.54v2.91c-0.02 0.61-0.28 1.23-0.67 1.63c-0.39 0.39-1.02 0.66-1.63 0.67h-6c-0.61-0.02-1.23-0.28-1.63-0.67c-0.39-0.39-0.66-1.02-0.67-1.63ZM6.75 10.25c-0.41 0-0.75 0.34-0.75 0.75c0 0.41 0.34 0.75 0.75 0.75h2.5c0.41 0 0.75-0.34 0.75-0.75c0-0.41-0.34-0.75-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="roof" d="M1.75 7.1 6.95 2.55a1.6 1.6 0 0 1 2.1 0l5.2 4.55" />
          <path data-part="walls" d="M3.25 9v2.5a2 2 0 0 0 2 2h5.5a2 2 0 0 0 2-2V9M6.75 10.6h2.5" />
        </>
      )}
    </Icon>
  )
}

export { HomeIcon }
