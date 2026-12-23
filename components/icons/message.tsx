import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bubble rocks on its tail and the three dots hop in turn, like someone typing. */
const motion: IconMotion = {
  bubble: {
    origin: "4.5px 13.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-7deg)", offset: 0.28 },
      { transform: "rotate(4deg)", offset: 0.6 },
      { transform: "rotate(-1.5deg)", offset: 0.84 },
      { transform: "rotate(0deg)" },
    ],
  },
  one: {
    duration: 320,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.8 },
      { transform: "translateY(0px)" },
    ],
  },
  two: {
    delay: 90,
    duration: 320,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.8 },
      { transform: "translateY(0px)" },
    ],
  },
  three: {
    delay: 180,
    duration: 320,
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.4, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.8 },
      { transform: "translateY(0px)" },
    ],
  },
  whole: {
    origin: "4.5px 13.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-7deg)", offset: 0.28 },
      { transform: "rotate(4deg)", offset: 0.6 },
      { transform: "rotate(-1.5deg)", offset: 0.84 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function MessageIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4.25 1.75h7.5c0.84 0.03 1.75 0.4 2.3 0.95c0.55 0.55 0.92 1.45 0.95 2.3v4c-0.03 0.84-0.4 1.75-0.95 2.3c-0.55 0.55-1.45 0.92-2.3 0.95h-2.88l-2.74 2.23c-0.36 0.22-1.01 0.35-1.39 0.17c-0.38-0.18-0.69-0.76-0.74-1.18v-1.24c-0.77-0.09-1.55-0.44-2.05-0.93c-0.55-0.55-0.92-1.45-0.95-2.3v-4c0.03-0.84 0.4-1.75 0.95-2.3c0.55-0.55 1.45-0.92 2.3-0.95ZM5.1 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8ZM8 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8ZM10.9 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <g data-part="bubble">
            <path d="M4.25 2.5h7.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H8.6l-2.95 2.4a.55.55 0 0 1-.9-.43V11.5h-.5A2.5 2.5 0 0 1 1.75 9V5a2.5 2.5 0 0 1 2.5-2.5Z" />
            <path data-part="one" d="M5.1 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
            <path data-part="two" d="M8 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
            <path data-part="three" d="M10.9 6.1a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
          </g>
        </>
      )}
    </Icon>
  )
}

export { MessageIcon }
