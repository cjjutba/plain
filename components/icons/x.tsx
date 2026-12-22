import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A quarter turn, which leaves a cross where it was. */
const motion: IconMotion = {
  cross: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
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
