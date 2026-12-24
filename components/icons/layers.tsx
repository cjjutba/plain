import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The top sheets are lifted one after the other and drop back, and the pile gives under them. */
const motion: IconMotion = {
  top: {
    duration: 560,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.75px)", offset: 0.34, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.62, easing: EASE_OUT },
      { transform: "translateY(-0.45px)", offset: 0.8, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  middle: {
    delay: 70,
    duration: 490,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1px)", offset: 0.28, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.52, easing: EASE_OUT },
      { transform: "translateY(0.4px)", offset: 0.66, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  bottom: {
    duration: 560,
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.56, easing: EASE_OUT },
      { transform: "translateY(0.6px)", offset: 0.7, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function LayersIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M7.32 1.2A1.55 1.55 0 0 1 8.68 1.2L13.55 3.59A1.4 1.4 0 0 1 13.55 6.11L8.68 8.5A1.55 1.55 0 0 1 7.32 8.5L2.45 6.11A1.4 1.4 0 0 1 2.45 3.59Z" {...SOLID} />
          <path data-part="middle" d="M1.9 8.1L7.65 10.93A0.8 0.8 0 0 0 8.35 10.93L14.1 8.1" strokeWidth={1.75} />
          <path data-part="bottom" d="M1.9 11.3L7.65 14.13A0.8 0.8 0 0 0 8.35 14.13L14.1 11.3" strokeWidth={1.75} />
        </>
      ) : (
        <>
          <path data-part="top" d="M7.65 1.87A0.8 0.8 0 0 1 8.35 1.87L13.22 4.27A0.65 0.65 0 0 1 13.22 5.43L8.35 7.83A0.8 0.8 0 0 1 7.65 7.83L2.78 5.43A0.65 0.65 0 0 1 2.78 4.27Z" />
          <path data-part="middle" d="M1.9 8.05L7.65 10.88A0.8 0.8 0 0 0 8.35 10.88L14.1 8.05" />
          <path data-part="bottom" d="M1.9 11.15L7.65 13.98A0.8 0.8 0 0 0 8.35 13.98L14.1 11.15" />
        </>
      )}
    </Icon>
  )
}

export { LayersIcon }
