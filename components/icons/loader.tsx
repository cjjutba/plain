import { EASE_IN_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* One turn. Add animate-spin to keep it going. */
const motion: IconMotion = {
  ring: {
    duration: 600,
    easing: EASE_IN_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(360deg)" },
    ],
  },
}

function LoaderIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="ring" d="M13.9 8A5.9 5.9 0 1 1 8 2.1" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M14.25 8A6.25 6.25 0 1 1 8 1.75" />
        </>
      )}
    </Icon>
  )
}

export { LoaderIcon }
