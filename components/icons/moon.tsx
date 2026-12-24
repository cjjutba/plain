import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The moon rocks back and the star goes out and comes on again. */
const motion: IconMotion = {
  moon: {
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(-20deg)", offset: 0.36, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  star: {
    origin: "12.25px 3.75px",
    frames: [
      { transform: "scale(1)", easing: EASE_IN },
      { transform: "scale(0)", offset: 0.3 },
      { transform: "scale(0)", offset: 0.44, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function MoonIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="moon" d="M14.33 9.79c-0.42 1.51-1.39 2.9-2.6 3.75c-1.2 0.85-2.84 1.33-4.4 1.19c-1.57-0.13-3.09-0.88-4.14-1.92c-1.04-1.04-1.79-2.57-1.92-4.14c-0.13-1.57 0.34-3.2 1.19-4.4c0.85-1.2 2.24-2.18 3.75-2.6c0.33-0.09 0.67 0.06 0.84 0.35c0.17 0.29 0.12 0.66-0.12 0.9c-0.91 0.86-1.27 1.9-1.27 3.07c0 1.17 0.39 2.18 1.27 3.07c0.89 0.89 1.9 1.27 3.07 1.27c1.17 0 2.21-0.36 3.07-1.27c0.24-0.24 0.61-0.29 0.9-0.12c0.29 0.17 0.44 0.51 0.35 0.84Z" {...SOLID} />
          <path data-part="star" d="M12.25 2.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0 -2.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="moon" d="M13.6 9.6A5.9 5.9 0 1 1 6.4 2.4a4.9 4.9 0 0 0 7.2 7.2Z" />
          <path data-part="star" d="M12.25 2.7a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0 -2.1Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { MoonIcon }
