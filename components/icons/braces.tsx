import { EASE_OUT, Icon, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The braces squeeze together and spring apart. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(-1.5px)", offset: 0.46, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  right: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.6px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.5px)", offset: 0.46, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function BracesIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M6 2.75h-.5a2 2 0 0 0-2 2v1.5C3.5 7.25 3 8 2 8c1 0 1.5.75 1.5 1.75v1.5a2 2 0 0 0 2 2H6" strokeWidth={2.25} />
          <path data-part="right" d="M10 2.75h0.5c1.1 0 2 0.9 2 2v1.5c0 1 0.5 1.75 1.5 1.75c-1 0-1.5 0.75-1.5 1.75v1.5c0 1.1-0.9 2-2 2h-0.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="left" d="M6 2.75h-.5a2 2 0 0 0-2 2v1.5C3.5 7.25 3 8 2 8c1 0 1.5.75 1.5 1.75v1.5a2 2 0 0 0 2 2H6" />
          <path data-part="right" d="M10 2.75h0.5c1.1 0 2 0.9 2 2v1.5c0 1 0.5 1.75 1.5 1.75c-1 0-1.5 0.75-1.5 1.75v1.5c0 1.1-0.9 2-2 2h-0.5" />
        </>
      )}
    </Icon>
  )
}

export { BracesIcon }
