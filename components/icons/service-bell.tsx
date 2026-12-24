import { EASE_IN, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The button is pressed and springs up, and the sound goes out from the dome. */
const motion: IconMotion = {
  button: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_IN },
      { transform: "translateY(1px)", offset: 0.26, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  sound: {
    origin: "8px 9px",
    delay: 70,
    duration: 530,
    frames: [
      { transform: "scale(1)", opacity: 1, easing: EASE_IN },
      { transform: "scale(0.82)", opacity: 0, offset: 0.24, easing: SPRING },
      { transform: "scale(1)", opacity: 1 },
    ],
  },
}

function ServiceBellIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="dome" d="M8 6.25a4.9 4.9 0 0 0-4.9 4.55L1.9 12.6a.9.9 0 0 0 .75 1.4h10.7a.9.9 0 0 0 .75-1.4l-1.2-1.8A4.9 4.9 0 0 0 8 6.25Z" {...SOLID} />
      ) : (
        <>
          <path data-part="dome" d="M3.75 11.1a4.25 4.25 0 0 1 8.5 0Z" />
          <path data-part="base" d="M3.75 11.1 2.5 13.25h11L12.25 11.1" />
        </>
      )}
      <path data-part="button" d="M8 6.6V4.5M6.9 4.25h2.2" />
      <path data-part="sound" d="m3.35 5.35.8.85M12.65 5.35l-.8.85M1.5 8.6l1.1.3M14.5 8.6l-1.1.3" />
    </Icon>
  )
}

export { ServiceBellIcon }
