import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The parts of the page come apart and spring back into place, one after the other. */
const motion: IconMotion = {
  top: {
    duration: 420,
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0px, -1px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  left: {
    delay: 60,
    duration: 420,
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.9px, 0.8px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  right: {
    delay: 120,
    duration: 420,
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(0.9px, 0.8px)", offset: 0.32, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function LayoutIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M3.35 1.5h9.3a1.85 1.85 0 0 1 1.85 1.85v0.8a1.85 1.85 0 0 1 -1.85 1.85h-9.3a1.85 1.85 0 0 1 -1.85 -1.85v-0.8a1.85 1.85 0 0 1 1.85 -1.85Z" {...SOLID} />
          <path data-part="left" d="M3.35 7.5h2.3a1.85 1.85 0 0 1 1.85 1.85v3.3a1.85 1.85 0 0 1 -1.85 1.85h-2.3a1.85 1.85 0 0 1 -1.85 -1.85v-3.3a1.85 1.85 0 0 1 1.85 -1.85Z" {...SOLID} />
          <path data-part="right" d="M10.85 7.5h1.8a1.85 1.85 0 0 1 1.85 1.85v3.3a1.85 1.85 0 0 1 -1.85 1.85h-1.8a1.85 1.85 0 0 1 -1.85 -1.85v-3.3a1.85 1.85 0 0 1 1.85 -1.85Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="top" d="M3.35 2.25h9.3a1.1 1.1 0 0 1 1.1 1.1v0.8a1.1 1.1 0 0 1 -1.1 1.1h-9.3a1.1 1.1 0 0 1 -1.1 -1.1v-0.8a1.1 1.1 0 0 1 1.1 -1.1Z" />
          <path data-part="left" d="M3.35 8.25h2.3a1.1 1.1 0 0 1 1.1 1.1v3.3a1.1 1.1 0 0 1 -1.1 1.1h-2.3a1.1 1.1 0 0 1 -1.1 -1.1v-3.3a1.1 1.1 0 0 1 1.1 -1.1Z" />
          <path data-part="right" d="M10.85 8.25h1.8a1.1 1.1 0 0 1 1.1 1.1v3.3a1.1 1.1 0 0 1 -1.1 1.1h-1.8a1.1 1.1 0 0 1 -1.1 -1.1v-3.3a1.1 1.1 0 0 1 1.1 -1.1Z" />
        </>
      )}
    </Icon>
  )
}

export { LayoutIcon }
