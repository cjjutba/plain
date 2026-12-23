import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It ducks, spins on by one point and springs back to size, so it ends where it began. */
const motion: IconMotion = {
  star: {
    origin: "8px 8.5px",
    frames: [
      { transform: "rotate(0deg) scale(1)", easing: EASE_OUT },
      { transform: "rotate(20deg) scale(0.78)", offset: 0.3, easing: SPRING },
      { transform: "rotate(72deg) scale(1)" },
    ],
  },
}

function StarIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="star" d="M6.67 2.46c0.12-0.22 0.34-0.5 0.53-0.63c0.2-0.13 0.54-0.23 0.79-0.23c0.25 0 0.59 0.11 0.79 0.23c0.2 0.13 0.42 0.41 0.54 0.63l1.15 2.63l2.85 0.29c0.25 0.04 0.58 0.16 0.77 0.31c0.19 0.15 0.4 0.44 0.47 0.68c0.08 0.24 0.08 0.6 0.02 0.83c-0.06 0.23-0.26 0.53-0.44 0.71l-2.14 1.9l0.61 2.81c0.04 0.25 0.02 0.6-0.06 0.83c-0.08 0.22-0.3 0.51-0.51 0.66c-0.2 0.15-0.55 0.26-0.78 0.27c-0.24 0.01-0.58-0.09-0.8-0.2l-2.47-1.44l-2.47 1.44c-0.22 0.11-0.57 0.21-0.8 0.2c-0.24-0.01-0.58-0.13-0.78-0.27c-0.2-0.15-0.42-0.44-0.51-0.66c-0.08-0.22-0.1-0.58-0.06-0.83l0.61-2.81l-2.15-1.9c-0.18-0.18-0.37-0.48-0.44-0.71c-0.06-0.23-0.06-0.59 0.02-0.83c0.08-0.24 0.29-0.53 0.47-0.68c0.19-0.15 0.52-0.27 0.76-0.31l2.86-0.29Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="star" d="M7.36 2.76A0.7 0.7 0 0 1 8.64 2.76L9.85 5.52A0.5 0.5 0 0 0 10.26 5.82L13.26 6.12A0.7 0.7 0 0 1 13.66 7.34L11.4 9.34A0.5 0.5 0 0 0 11.25 9.82L11.89 12.77A0.7 0.7 0 0 1 10.85 13.52L8.25 12A0.5 0.5 0 0 0 7.75 12L5.15 13.52A0.7 0.7 0 0 1 4.11 12.77L4.75 9.82A0.5 0.5 0 0 0 4.6 9.34L2.34 7.34A0.7 0.7 0 0 1 2.74 6.12L5.74 5.82A0.5 0.5 0 0 0 6.15 5.52Z" />
        </>
      )}
    </Icon>
  )
}

export { StarIcon }
