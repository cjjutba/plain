import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The corners pull away from each other. */
const motion: IconMotion = {
  out: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(0.9px, -0.9px)" },
      { transform: "none" },
    ],
  },
  in: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(-0.9px, 0.9px)" },
      { transform: "none" },
    ],
  },
}

function ExpandIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="out" d="M9.5 2.75h3.75V6.5M13.25 2.75 9.25 6.75" strokeWidth={2.1} />
          <path data-part="in" d="M6.5 13.25H2.75V9.5M2.75 13.25l4-4" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="out" d="M9.5 2.75h3.75V6.5M13.25 2.75 9.25 6.75" />
          <path data-part="in" d="M6.5 13.25H2.75V9.5M2.75 13.25l4-4" />
        </>
      )}
    </Icon>
  )
}

export { ExpandIcon }
