import { EASE_IN, EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The horn draws back and kicks up as the sound flies off, and the next sound comes out of it. */
const motion: IconMotion = {
  horn: {
    origin: "4px 9px",
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(5deg)", offset: 0.18, easing: EASE_IN_OUT },
      { transform: "rotate(-10deg)", offset: 0.44, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  sound: {
    duration: 600,
    frames: [
      { transform: "translateX(0px)", opacity: 1, easing: EASE_IN },
      { transform: "translateX(2px)", opacity: 0, offset: 0.32 },
      { transform: "translateX(-1px)", opacity: 0, offset: 0.32, easing: SPRING },
      { transform: "translateX(0px)", opacity: 1 },
    ],
  },
}

function MegaphoneIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="horn" d="M0.75 6.55A2.05 2.05 0 0 1 2.8 4.5L5.48 4.5A0.25 0.25 0 0 0 5.61 4.47L9.43 2.28A1.55 1.55 0 0 1 11.75 3.63L11.75 10.37A1.55 1.55 0 0 1 9.43 11.72L5.61 9.53A0.25 0.25 0 0 0 5.48 9.5L2.8 9.5A2.05 2.05 0 0 1 0.75 7.45Z" {...SOLID} />
          <path data-part="horn" d="M2.8 10.8A0.3 0.3 0 0 1 3.1 10.5L6 10.5A0.3 0.3 0 0 1 6.3 10.8L6.3 12.46A1.74 1.74 0 0 1 4.56 14.2L4.54 14.2A1.74 1.74 0 0 1 2.8 12.46Z" {...SOLID} />
          <path data-part="sound" d="M13.7 5a2.7 2.7 0 0 1 0 4" />
        </>
      ) : (
        <>
          <path data-part="horn" d="M2.45 5.35 9.6 2.3a1 1 0 0 1 1.4.92v7.56a1 1 0 0 1-1.4.92L2.45 8.65a1.15 1.15 0 0 1-.7-1.06V6.41a1.15 1.15 0 0 1 .7-1.06Z" />
          <path data-part="horn" d="M4 9.3v2.65a1.75 1.75 0 0 0 3.5 0v-1.1" />
          <path data-part="sound" d="M13.4 5.1a2.55 2.55 0 0 1 0 3.8" />
        </>
      )}
    </Icon>
  )
}

export { MegaphoneIcon }
