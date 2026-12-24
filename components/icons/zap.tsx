import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It draws up, strikes, flickers and springs home. */
const motion: IconMotion = {
  bolt: {
    duration: 600,
    frames: [
      { transform: "translate(0px, 0px)", opacity: 1, easing: EASE_OUT },
      { transform: "translate(0.6px, -1.5px)", opacity: 1, offset: 0.28, easing: EASE_IN },
      { transform: "translate(-0.7px, 1.75px)", opacity: 1, offset: 0.48, easing: SPRING },
      { opacity: 0.25, offset: 0.56 },
      { opacity: 1, offset: 0.64 },
      { opacity: 0.5, offset: 0.72 },
      { opacity: 1, offset: 0.8 },
      { transform: "translate(0px, 0px)", opacity: 1 },
    ],
  },
}

function ZapIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="bolt" d="M7.99 2.13A1.05 1.05 0 0 1 9.82 2.99L9.31 5.99A0.01 0.01 0 0 0 9.32 6L11.53 6A1.5 1.5 0 0 1 12.67 8.48L8.01 13.87A1.05 1.05 0 0 1 6.18 13.01L6.69 10.01A0.01 0.01 0 0 0 6.68 10L4.47 10A1.5 1.5 0 0 1 3.33 7.52Z" {...SOLID} />
      ) : (
        <path data-part="bolt" d="M8.45 2.52A0.45 0.45 0 0 1 9.23 2.89L8.69 6.07A0.45 0.45 0 0 0 9.13 6.6L11.53 6.6A0.9 0.9 0 0 1 12.21 8.09L7.55 13.48A0.45 0.45 0 0 1 6.77 13.11L7.31 9.93A0.45 0.45 0 0 0 6.87 9.4L4.47 9.4A0.9 0.9 0 0 1 3.79 7.91Z" />
      )}
    </Icon>
  )
}

export { ZapIcon }
