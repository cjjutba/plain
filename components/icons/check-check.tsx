import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both ticks are drawn, one after the other. */
const motion: IconMotion = {
  first: {
    easing: EASE_OUT,
    duration: 300,
    frames: [
      { strokeDasharray: "0 15" },
      { strokeDasharray: "15 15" },
    ],
  },
  second: {
    easing: EASE_OUT,
    delay: 100,
    duration: 300,
    frames: [
      { strokeDasharray: "0 13" },
      { strokeDasharray: "13 13" },
    ],
  },
}

function CheckCheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M1.25 8.75 4 11.5 9.75 4.75" strokeWidth={2} />
          <path data-part="second" d="M8.2 11.3l.2.2 6.35-6.75" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="first" d="M1.25 8.75 4 11.5 9.75 4.75" />
          <path data-part="second" d="M8 11.1l.4.4 6.35-6.75" />
        </>
      )}
    </Icon>
  )
}

export { CheckCheckIcon }
