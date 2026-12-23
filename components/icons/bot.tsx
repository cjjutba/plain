import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It blinks twice and the light on top bounces. */
const motion: IconMotion = {
  eyes: {
    origin: "8px 9.6px",
    frames: [
      { transform: "scaleY(1)" },
      { transform: "scaleY(0.1)", offset: 0.14 },
      { transform: "scaleY(1)", offset: 0.3 },
      { transform: "scaleY(1)", offset: 0.42 },
      { transform: "scaleY(0.1)", offset: 0.56 },
      { transform: "scaleY(1)", offset: 0.74 },
      { transform: "scaleY(1)" },
    ],
  },
  light: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(-0.5px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  whole: {
    origin: "8px 14.25px",
    frames: [
      { transform: "scale(1, 1)", easing: EASE_OUT },
      { transform: "scale(1.04, 0.88)", offset: 0.3, easing: SPRING },
      { transform: "scale(1, 1)" },
    ],
  },
}

function BotIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="light" d="M8 1a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0 -2.7Z" {...SOLID} />
          <path data-part="whole" d="M5.25 5h5.5a3.25 3.25 0 0 1 3.25 3.25v2.75a3.25 3.25 0 0 1 -3.25 3.25h-5.5a3.25 3.25 0 0 1 -3.25 -3.25v-2.75a3.25 3.25 0 0 1 3.25 -3.25ZM6 8.35c0.41 0 0.75 0.34 0.75 0.75v1c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-1c0-0.41 0.34-0.75 0.75-0.75ZM10 8.35c0.41 0 0.75 0.34 0.75 0.75v1c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-1c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="light" d="M8 1.15a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0 -2.4Z" {...SOLID} />
          <g data-part="whole">
            <path data-part="head" d="M5.25 5.75h5.5a2.5 2.5 0 0 1 2.5 2.5v2.75a2.5 2.5 0 0 1 -2.5 2.5h-5.5a2.5 2.5 0 0 1 -2.5 -2.5v-2.75a2.5 2.5 0 0 1 2.5 -2.5Z" />
            <path data-part="eyes" d="M6 9.1v1M10 9.1v1" />
          </g>
        </>
      )}
    </Icon>
  )
}

export { BotIcon }
