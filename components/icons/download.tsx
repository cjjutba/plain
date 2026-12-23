import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The arrow winds up and drops. The tray gives under it and both spring back. */
const motion: IconMotion = {
  arrow: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.25px)", offset: 0.22, easing: EASE_IN },
      { transform: "translateY(1.75px)", offset: 0.48, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  tray: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.42, easing: EASE_OUT },
      { transform: "translateY(1px)", offset: 0.58, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function DownloadIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrow" d="M8 1.75V8M5 5l3 3 3-3" />
          <path data-part="tray" d="M2.25 7.5h2c.28 0 .55.11.75.3l1.94 1.94a1.5 1.5 0 0 0 2.12 0L11 7.8c.2-.19.47-.3.75-.3h2a1 1 0 0 1 1 1v2.75A2.75 2.75 0 0 1 12 14H4a2.75 2.75 0 0 1-2.75-2.75V8.5a1 1 0 0 1 1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="arrow" d="M8 2v7.5M4.75 6.25 8 9.5l3.25-3.25" />
          <path data-part="tray" d="M2.25 11.25a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2" />
        </>
      )}
    </Icon>
  )
}

export { DownloadIcon }
