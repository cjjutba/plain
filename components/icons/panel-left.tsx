import { EASE_IN_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The panel slides shut and springs open. */
const motion: IconMotion = {
  divider: {
    frames: [
      { transform: "translateX(0px)", easing: EASE_IN_OUT },
      { transform: "translateX(-2.75px)", offset: 0.4, easing: SPRING },
      { transform: "translateX(0px)" },
    ],
  },
  panel: {
    origin: "1px 8px",
    frames: [
      { transform: "scaleX(1)", easing: EASE_IN_OUT },
      { transform: "scaleX(0.45)", offset: 0.4, easing: SPRING },
      { transform: "scaleX(1)" },
    ],
  },
}

function PanelLeftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="panel" d="M3.75 2h1.25a0.5 0.5 0 0 1 0.5 0.5v11a0.5 0.5 0 0 1 -0.5 0.5h-1.25a2.75 2.75 0 0 1 -2.75 -2.75v-6.5a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="frame" d="M7 2h5.25a2.75 2.75 0 0 1 2.75 2.75v6.5a2.75 2.75 0 0 1 -2.75 2.75h-5.25a0.5 0.5 0 0 1 -0.5 -0.5v-11a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4 2.75h8a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="divider" d="M6.25 2.75v10.5" />
        </>
      )}
    </Icon>
  )
}

export { PanelLeftIcon }
