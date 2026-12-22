import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans the way it points and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0px, 1.5px)" },
      { transform: "none" },
    ],
  },
}

function ArrowDownIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M8 2.75v10.5M3.75 9 8 13.25 12.25 9" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M8 2.75v10.5M3.75 9 8 13.25 12.25 9" />
        </>
      )}
    </Icon>
  )
}

export { ArrowDownIcon }
