import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* What was shared moves out to the others, and the sender kicks back. */
const motion: IconMotion = {
  out: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(-0.5px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(1.3px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  source: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_OUT },
      { transform: "translateX(0.4px)", offset: 0.2, easing: EASE_OUT },
      { transform: "translateX(-0.9px)", offset: 0.48, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
}

function ShareIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="source" d="M1.1 8c0-1.46 1.19-2.65 2.65-2.65c0.77 0 1.46 0.33 1.94 0.85l2.28-1.14c0.37-0.19 0.82-0.04 1.01 0.34c0.19 0.37 0.04 0.82-0.34 1.01l-2.28 1.14c0.03 0.15 0.04 0.3 0.04 0.45c0 0.15-0.01 0.3-0.04 0.45l2.28 1.14c0.37 0.19 0.52 0.64 0.34 1.01c-0.19 0.37-0.64 0.52-1.01 0.34l-2.28-1.14c-0.48 0.52-1.18 0.85-1.94 0.85c-1.46 0-2.65-1.19-2.65-2.65Z" {...SOLID} />
          <path data-part="out" d="M12.25 1.1a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0 -5.3ZM12.25 9.6a2.65 2.65 0 1 0 0 5.3 2.65 2.65 0 0 0 0 -5.3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="source" d="M3.75 6.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
          <path data-part="source" d="M5.9 6.93 8.3 5.73M5.9 9.07l2.4 1.2" />
          <path data-part="out" d="M12.25 1.85a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8ZM12.25 10.35a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0 -3.8Z" />
        </>
      )}
    </Icon>
  )
}

export { ShareIcon }
