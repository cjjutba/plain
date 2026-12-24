import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It kicks back a little as the sound comes out. */
const motion: IconMotion = {
  horn: {
    origin: "4px 9px",
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-7deg)" },
      { transform: "rotate(2deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
  sound: {
    easing: EASE_OUT,
    frames: [
      { opacity: 1, transform: "none" },
      { opacity: 0.2, transform: "translateX(-0.8px)" },
      { opacity: 1, transform: "translateX(0.8px)" },
      { opacity: 1, transform: "none" },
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
          <path data-part="horn" d="M1.5 6.55A1.3 1.3 0 0 1 2.8 5.25L5.48 5.25A1 1 0 0 0 5.98 5.12L9.8 2.93A0.8 0.8 0 0 1 11 3.63L11 10.37A0.8 0.8 0 0 1 9.8 11.07L5.98 8.88A1 1 0 0 0 5.48 8.75L2.8 8.75A1.3 1.3 0 0 1 1.5 7.45Z" />
          <path data-part="horn" d="M3.5 8.75v3.2a1.65 1.65 0 0 0 3.3 0V9.4" />
          <path data-part="sound" d="M13.4 5.1a2.55 2.55 0 0 1 0 3.8" />
        </>
      )}
    </Icon>
  )
}

export { MegaphoneIcon }
