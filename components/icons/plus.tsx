import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* A quarter turn, which leaves a plus where it was. */
const motion: IconMotion = {
  cross: {
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(90deg)" },
    ],
  },
}

function PlusIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cross" d="M8 3v10M3 8h10" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="cross" d="M8 3v10M3 8h10" />
        </>
      )}
    </Icon>
  )
}

export { PlusIcon }
