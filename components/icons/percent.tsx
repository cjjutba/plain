import { EASE_IN_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It makes half a turn, so the two rings trade places. */
const motion: IconMotion = {
  sign: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(196deg)", offset: 0.62, easing: EASE_IN_OUT },
      { transform: "rotate(177deg)", offset: 0.84, easing: EASE_IN_OUT },
      { transform: "rotate(180deg)" },
    ],
  },
}

function PercentIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="sign" d="M12.5 3.5l-9 9" strokeWidth={2.25} />
          <path data-part="sign" d="M4.4 1.9a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM11.6 9.1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="sign" d="M12.5 3.5l-9 9M4.5 2.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM11.5 9.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z" />
        </>
      )}
    </Icon>
  )
}

export { PercentIcon }
