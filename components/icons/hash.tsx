import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two bars slide past each other and settle. */
const motion: IconMotion = {
  top: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateX(1px)" },
      { transform: "none" },
    ],
  },
  bottom: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateX(-1px)" },
      { transform: "none" },
    ],
  },
}

function HashIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="posts" d="M6.5 2.25 5 13.75M11 2.25 9.5 13.75" strokeWidth={2.1} />
          <path data-part="top" d="M2.75 5.5h11" strokeWidth={2.1} />
          <path data-part="bottom" d="M2.25 10.5h11" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="posts" d="M6.5 2 5 14M11 2 9.5 14" />
          <path data-part="top" d="M2.5 5.5H14" />
          <path data-part="bottom" d="M2 10.5h11.5" />
        </>
      )}
    </Icon>
  )
}

export { HashIcon }
