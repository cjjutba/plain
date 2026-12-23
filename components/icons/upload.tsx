import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The arrow and the tray dip together, then the arrow lifts off and both spring back. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(1px)", offset: 0.22, easing: EASE_OUT },
      { transform: "translateY(-2px)", offset: 0.5, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  tray: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(0.9px)", offset: 0.24, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function UploadIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M8 9V2.25M5 5.25l3-3 3 3" />
          <path data-part="tray" d="M2.25 7.5h4v1.5c0 0.97 0.78 1.75 1.75 1.75c0.97 0 1.75-0.78 1.75-1.75v-1.5h4c0.55 0 1 0.45 1 1v2.75c0 1.52-1.23 2.75-2.75 2.75h-8c-1.52 0-2.75-1.23-2.75-2.75v-2.75c0-0.55 0.45-1 1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M8 9.5V2.25M4.75 5.5 8 2.25l3.25 3.25" />
          <path data-part="tray" d="M2.25 11.25a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2" />
        </>
      )}
    </Icon>
  )
}

export { UploadIcon }
