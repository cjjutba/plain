import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leaves by the corner and comes back. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.25px, -1.25px)" },
      { transform: "none" },
    ],
  },
}

function ArrowUpRightIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M4 12 12 4M5.5 4H12v6.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M4 12 12 4M5.5 4H12v6.5" />
        </>
      )}
    </Icon>
  )
}

export { ArrowUpRightIcon }
