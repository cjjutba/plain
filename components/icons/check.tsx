import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tick is drawn again. */
const motion: IconMotion = {
  tick: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 16" },
      { strokeDasharray: "16 16" },
    ],
  },
}

function CheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="tick" d="M3 8.5l3.25 3.25L13 4.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="tick" d="M3 8.5l3.25 3.25L13 4.5" />
        </>
      )}
    </Icon>
  )
}

export { CheckIcon }
