import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cards drop down their columns. */
const motion: IconMotion = {
  one: {
    origin: "8px 5.5px",
    frames: [
      { transform: "none" },
      { transform: "scaleY(0.5)" },
      { transform: "none" },
    ],
  },
  two: {
    origin: "8px 5.5px",
    delay: 50,
    duration: 350,
    frames: [
      { transform: "none" },
      { transform: "scaleY(1.9)" },
      { transform: "none" },
    ],
  },
  three: {
    origin: "8px 5.5px",
    delay: 100,
    duration: 300,
    frames: [
      { transform: "none" },
      { transform: "scaleY(0.6)" },
      { transform: "none" },
    ],
  },
  whole: {
    frames: [
      { transform: "none" },
      { transform: "scale(0.93)" },
      { transform: "none" },
    ],
  },
}

function KanbanIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4.75 1.5h6.5a3.25 3.25 0 0 1 3.25 3.25v6.5a3.25 3.25 0 0 1 -3.25 3.25h-6.5a3.25 3.25 0 0 1 -3.25 -3.25v-6.5a3.25 3.25 0 0 1 3.25 -3.25ZM5.4 4.75c0.41 0 0.75 0.34 0.75 0.75v5c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-5c0-0.41 0.34-0.75 0.75-0.75ZM8 4.75c0.41 0 0.75 0.34 0.75 0.75v2.25c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-2.25c0-0.41 0.34-0.75 0.75-0.75ZM10.6 4.75c0.41 0 0.75 0.34 0.75 0.75v3.75c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-3.75c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4.75 2.25h6.5a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1 -2.5 2.5h-6.5a2.5 2.5 0 0 1 -2.5 -2.5v-6.5a2.5 2.5 0 0 1 2.5 -2.5Z" />
          <path data-part="one" d="M5.4 5.5v5" />
          <path data-part="two" d="M8 5.5v2.25" />
          <path data-part="three" d="M10.6 5.5v3.75" />
        </>
      )}
    </Icon>
  )
}

export { KanbanIcon }
