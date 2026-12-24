import { EASE_IN_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A quarter turn that runs a little past and rocks back, which leaves a cross where it was. */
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

function XIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cross" d="M4 4l8 8M12 4l-8 8" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="cross" d="M4 4l8 8M12 4l-8 8" />
        </>
      )}
    </Icon>
  )
}

export { XIcon }
