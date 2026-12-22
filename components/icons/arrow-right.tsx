import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans the way it points and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.5px, 0px)" },
      { transform: "none" },
    ],
  },
}

function ArrowRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M2.75 8h10.5M9 3.75 13.25 8 9 12.25" />
        </>
      )}
    </Icon>
  )
}

export { ArrowRightIcon }
