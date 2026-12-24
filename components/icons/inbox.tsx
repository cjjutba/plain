import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* What came in lifts and drops into the tray, which gives under it. */
const motion: IconMotion = {
  mail: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.25px)", offset: 0.24, easing: EASE_IN },
      { transform: "translateY(1px)", offset: 0.5, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  tray: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.44, easing: EASE_OUT },
      { transform: "translateY(0.8px)", offset: 0.6, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function InboxIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="mail" d="M3.4 6.1 4 4.2a2 2 0 0 1 1.9-1.45h4.2A2 2 0 0 1 12 4.2l.6 1.9" />
          <path data-part="tray" d="M2.25 8h2.4c.52 0 1 .28 1.23.74l.3.6c.13.25.38.41.66.41h2.32c.28 0 .53-.16.66-.41l.3-.6c.23-.46.71-.74 1.23-.74h2.4a1 1 0 0 1 1 1v2.25A2.75 2.75 0 0 1 12 14H4a2.75 2.75 0 0 1-2.75-2.75V9a1 1 0 0 1 1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="mail" d="M3.4 6.1 4 4.2a2 2 0 0 1 1.9-1.45h4.2A2 2 0 0 1 12 4.2l.6 1.9" />
          <path data-part="tray" d="M2 8.75h2.65c.38 0 .72.2.9.53l.35.64c.18.33.52.53.9.53h2.4c.38 0 .72-.2.9-.53l.35-.64c.18-.33.52-.53.9-.53H14v2.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2.5Z" />
        </>
      )}
    </Icon>
  )
}

export { InboxIcon }
