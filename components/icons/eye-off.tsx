import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is wiped and drawn across again, and the eye squints under it. */
const motion: IconMotion = {
  slash: { draw: 15 },
  eye: {
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.78)", offset: 0.3, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
}

function EyeOffIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="eye" d="M8 2.75c3.1 0 5.58 1.98 6.93 4.94c0.09 0.2 0.09 0.42 0 0.62c-0.45 0.99-1.03 1.87-1.72 2.6l-2.37-2.37c0.03-0.18 0.05-0.36 0.05-0.55c0-1.6-1.3-2.9-2.9-2.9c-0.19 0-0.37 0.02-0.55 0.05l-1.94-1.94c0.77-0.3 1.61-0.46 2.49-0.46ZM10.49 12.79c-0.77 0.3-1.61 0.46-2.49 0.46c-3.1 0-5.58-1.98-6.93-4.94c-0.09-0.2-0.09-0.42 0-0.62c0.45-0.99 1.03-1.87 1.72-2.6l2.37 2.37c-0.03 0.18-0.05 0.36-0.05 0.55c0 1.6 1.3 2.9 2.9 2.9c0.19 0 0.37-0.02 0.55-0.05Z" {...SOLID} />
          <path data-part="eye" d="" {...SOLID} />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      ) : (
        <>
          <path data-part="eye" d="M6.75 3.6A6 6 0 0 1 8 3.5c2.75 0 5 1.75 6.25 4.5-.4.88-.9 1.65-1.5 2.28M9.7 12.3a6.2 6.2 0 0 1-1.7.2C5.25 12.5 3 10.75 1.75 8c.55-1.2 1.28-2.22 2.16-2.98" />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      )}
    </Icon>
  )
}

export { EyeOffIcon }
