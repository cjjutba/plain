import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line draws in and lets go. */
const motion: IconMotion = {
  line: {
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.6)" },
      { transform: "none" },
    ],
  },
}

function MinusIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="line" d="M3 8h10" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="line" d="M3 8h10" />
        </>
      )}
    </Icon>
  )
}

export { MinusIcon }
