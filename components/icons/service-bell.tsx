import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The button goes down, and the sound goes out. */
const motion: IconMotion = {
  button: {
    duration: 320,
    frames: [
      { transform: "none" },
      { transform: "translateY(1px)" },
      { transform: "none" },
      { transform: "none" },
    ],
  },
  sound: {
    duration: 400,
    origin: "8px 9px",
    frames: [
      { transform: "none", opacity: 1 },
      { transform: "scale(0.8)", opacity: 0 },
      { transform: "scale(1.06)", opacity: 1 },
      { transform: "none", opacity: 1 },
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
