import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The hand lifts at the wrist, then comes back to rest. */
const motion: IconMotion = {
  hand: {
    origin: "5.25px 7.25px",
    easing: EASE_OUT,
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-11deg)" },
      { transform: "rotate(3deg)" },
      { transform: "rotate(0deg)" },
    ],
  },
}

function ThumbsUpIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cuff" d="M2.1 7.4v5.7" strokeWidth={2.25} />
          <path data-part="hand" d="M4.5 7.3A1.65 1.65 0 0 1 4.66 6.6L6.95 1.69A1.2 1.2 0 0 1 8.04 1L7.96 1A2.5 2.5 0 0 1 10.43 3.88L10.18 5.49A0.01 0.01 0 0 0 10.19 5.5L12.39 5.5A2.45 2.45 0 0 1 14.8 8.41L14.13 11.85A2.65 2.65 0 0 1 11.53 14L6.05 14A1.55 1.55 0 0 1 4.5 12.45Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="cuff" d="M2.25 7.25v6" />
          <path data-part="hand" d="M5.25 7.3A0.9 0.9 0 0 1 5.33 6.92L7.63 2.01A0.45 0.45 0 0 1 8.04 1.75L7.96 1.75A1.75 1.75 0 0 1 9.69 3.77L9.34 5.96A0.25 0.25 0 0 0 9.59 6.25L12.39 6.25A1.7 1.7 0 0 1 14.06 8.27L13.4 11.71A1.9 1.9 0 0 1 11.53 13.25L6.05 13.25A0.8 0.8 0 0 1 5.25 12.45Z" />
        </>
      )}
    </Icon>
  )
}

export { ThumbsUpIcon }
