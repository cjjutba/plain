import { EASE_IN, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The sound goes out from the speaker, one wave after the other. */
const motion: IconMotion = {
  near: {
    duration: 580,
    frames: [
      { transform: "translateX(0px)", opacity: 1, easing: EASE_IN },
      { transform: "translateX(-1.25px)", opacity: 0, offset: 0.26, easing: SPRING },
      { transform: "translateX(0px)", opacity: 1 },
    ],
  },
  far: {
    delay: 90,
    duration: 490,
    frames: [
      { transform: "translateX(0px)", opacity: 1, easing: EASE_IN },
      { transform: "translateX(-1.25px)", opacity: 0, offset: 0.26, easing: SPRING },
      { transform: "translateX(0px)", opacity: 1 },
    ],
  },
}

function VolumeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="speaker" d="M8.5 2.9v10.2a1.2 1.2 0 0 1-2 .9L4 11.75a.6.6 0 0 0-.4-.15h-.85A1.75 1.75 0 0 1 1 9.85v-3.7A1.75 1.75 0 0 1 2.75 4.4h.85a.6.6 0 0 0 .4-.15L6.5 2a1.2 1.2 0 0 1 2 .9Z" {...SOLID} />
          <path data-part="near" d="M10.8 6.1a2.9 2.9 0 0 1 0 3.8" />
          <path data-part="far" d="M12.7 4.1a5.7 5.7 0 0 1 0 7.8" />
        </>
      ) : (
        <>
          <path data-part="speaker" d="M7.75 3.1v9.8a.6.6 0 0 1-1 .46L4.3 11.1a1 1 0 0 0-.66-.25H2.75a1 1 0 0 1-1-1v-3.7a1 1 0 0 1 1-1h.89a1 1 0 0 0 .66-.25l2.45-2.26a.6.6 0 0 1 1 .46Z" />
          <path data-part="near" d="M10.4 6.1a2.9 2.9 0 0 1 0 3.8" />
          <path data-part="far" d="M12.4 4.1a5.7 5.7 0 0 1 0 7.8" />
        </>
      )}
    </Icon>
  )
}

export { VolumeIcon }
