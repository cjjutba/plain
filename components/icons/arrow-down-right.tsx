import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans the way it points and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.25px, 1.25px)" },
      { transform: "none" },
    ],
  },
}

function ArrowDownRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M4 4l8 8M12 5.5V12H5.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M4 4l8 8M12 5.5V12H5.5" />
        </>
      )}
    </Icon>
  )
}

export { ArrowDownRightIcon }
