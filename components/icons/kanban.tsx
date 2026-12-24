import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The cards change length in turn, as if work moves along the board. */
const motion: IconMotion = {
  one: {
    origin: "8px 5.5px",
    duration: 420,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.45)", offset: 0.36, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  two: {
    origin: "8px 5.5px",
    delay: 70,
    duration: 420,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(2)", offset: 0.36, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  three: {
    origin: "8px 5.5px",
    delay: 140,
    duration: 420,
    frames: [
      { transform: "scaleY(1)", easing: EASE_OUT },
      { transform: "scaleY(0.5)", offset: 0.36, easing: SPRING },
      { transform: "scaleY(1)" },
    ],
  },
  whole: {
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.9)", offset: 0.3, easing: SPRING },
      { transform: "scale(1)" },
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
