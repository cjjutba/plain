import { EASE_IN_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cross makes a quarter turn that runs a little past and rocks back. */
const motion: IconMotion = {
  cross: {
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
}

function CircleXIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="cross" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM9.06 8L10.68 9.62A0.75 0.75 0 0 1 9.62 10.68L8 9.06L6.38 10.68A0.75 0.75 0 0 1 5.32 9.62L6.94 8L5.32 6.38A0.75 0.75 0 0 1 6.38 5.32L8 6.94L9.62 5.32A0.75 0.75 0 0 1 10.68 6.38L9.06 8Z" {...SOLID} />
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="cross" d="M5.85 5.85l4.3 4.3M10.15 5.85l-4.3 4.3" />
        </>
      )}
    </Icon>
  )
}

export { CircleXIcon }
