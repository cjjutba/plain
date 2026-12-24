import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The letter is written, bar first and stem after. */
const motion: IconMotion = {
  bar: {
    easing: EASE_OUT,
    duration: 240,
    frames: [
      { strokeDasharray: "0 13" },
      { strokeDasharray: "13 13" },
    ],
  },
  stem: {
    easing: EASE_OUT,
    delay: 140,
    duration: 260,
    frames: [
      { strokeDasharray: "0 11" },
      { strokeDasharray: "11 11" },
    ],
  },
  foot: {
    easing: EASE_OUT,
    delay: 220,
    duration: 180,
    frames: [
      { strokeDasharray: "0 3", opacity: 0 },
      { strokeDasharray: "3 3", opacity: 1 },
    ],
  },
}

function TypeIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="bar" d="M3.1 5V4.1A1.1 1.1 0 0 1 4.2 3h7.6a1.1 1.1 0 0 1 1.1 1.1V5" strokeWidth={2.25} />
          <path data-part="stem" d="M8 3v10" strokeWidth={2.25} />
          <path data-part="foot" d="M8 13H6.25M8 13h1.75" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="bar" d="M3 4.75V4a1.25 1.25 0 0 1 1.25-1.25h7.5A1.25 1.25 0 0 1 13 4v.75" />
          <path data-part="stem" d="M8 2.75v10.5" />
          <path data-part="foot" d="M8 13.25H6M8 13.25h2" />
        </>
      )}
    </Icon>
  )
}

export { TypeIcon }
