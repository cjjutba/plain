import { EASE_IN_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cross makes a quarter turn and rocks back. */
const motion: IconMotion = {
  cross: {
    origin: "12.5px 8px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
}

function VolumeOffIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="speaker" d="M8.5 2.9v10.2a1.2 1.2 0 0 1-2 .9L4 11.75a.6.6 0 0 0-.4-.15h-.85A1.75 1.75 0 0 1 1 9.85v-3.7A1.75 1.75 0 0 1 2.75 4.4h.85a.6.6 0 0 0 .4-.15L6.5 2a1.2 1.2 0 0 1 2 .9Z" {...SOLID} />
          <path data-part="cross" d="M10.75 6.25l3.5 3.5M14.25 6.25l-3.5 3.5" />
        </>
      ) : (
        <>
          <path data-part="speaker" d="M7.75 3.1v9.8a.6.6 0 0 1-1 .46L4.3 11.1a1 1 0 0 0-.66-.25H2.75a1 1 0 0 1-1-1v-3.7a1 1 0 0 1 1-1h.89a1 1 0 0 0 .66-.25l2.45-2.26a.6.6 0 0 1 1 .46Z" />
          <path data-part="cross" d="M10.75 6.25l3.5 3.5M14.25 6.25l-3.5 3.5" />
        </>
      )}
    </Icon>
  )
}

export { VolumeOffIcon }
