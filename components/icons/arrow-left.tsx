import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans the way it points and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(-1.5px, 0px)" },
      { transform: "none" },
    ],
  },
}

function ArrowLeftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M13.25 8H2.75M7 3.75 2.75 8 7 12.25" />
        </>
      )}
    </Icon>
  )
}

export { ArrowLeftIcon }
