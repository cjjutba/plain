import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The bubble rocks on its tail as the words are written in again. */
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
  first: { draw: 7, duration: 400 },
  second: { draw: 4, delay: 110, duration: 390 },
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

function MessageTextIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4.25 1.75h7.5c0.84 0.03 1.75 0.4 2.3 0.95c0.55 0.55 0.92 1.45 0.95 2.3v4c-0.03 0.84-0.4 1.75-0.95 2.3c-0.55 0.55-1.45 0.92-2.3 0.95h-2.88l-2.74 2.23c-0.36 0.22-1.01 0.35-1.39 0.17c-0.38-0.18-0.69-0.76-0.74-1.18v-1.24c-0.77-0.09-1.55-0.44-2.05-0.93c-0.55-0.55-0.92-1.45-0.95-2.3v-4c0.03-0.84 0.4-1.75 0.95-2.3c0.55-0.55 1.45-0.92 2.3-0.95ZM4.25 5.75c0-0.41 0.34-0.75 0.75-0.75h6c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-6c-0.41 0-0.75-0.34-0.75-0.75ZM4.25 8.4c0-0.41 0.34-0.75 0.75-0.75h3.5c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-3.5c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <g data-part="bubble">
            <path d="M4.25 2.5h7.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H8.6l-2.95 2.4a.55.55 0 0 1-.9-.43V11.5h-.5A2.5 2.5 0 0 1 1.75 9V5a2.5 2.5 0 0 1 2.5-2.5Z" />
            <path data-part="first" d="M5 5.75h6" />
            <path data-part="second" d="M5 8.4h3.5" />
          </g>
        </>
      )}
    </Icon>
  )
}

export { MessageTextIcon }
