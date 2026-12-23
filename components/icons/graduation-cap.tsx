import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The board tips up and the tassel swings after it. */
const motion: IconMotion = {
  board: {
    duration: 360,
    frames: [
      { transform: "none" },
      { transform: "translateY(-1px)" },
      { transform: "none" },
    ],
  },
  tassel: {
    origin: "14px 6.5px",
    frames: [
      { transform: "none" },
      { transform: "translateY(-1px) rotate(14deg)" },
      { transform: "rotate(-8deg)" },
      { transform: "none" },
    ],
  },
}

function GraduationCapIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <path data-part="board" d="M7.35 2.65a1.6 1.6 0 0 1 1.3 0l5.6 2.65c.75.35.75 1.25 0 1.6l-5.6 2.65a1.6 1.6 0 0 1-1.3 0L1.75 6.9c-.75-.35-.75-1.25 0-1.6Z" {...SOLID} />
      ) : (
        <path data-part="board" d="M7.6 3.05a.95.95 0 0 1 .8 0L14 6.1 8.4 8.75a.95.95 0 0 1-.8 0L2 6.1Z" />
      )}
      <path data-part="cap" d="M4 9.5v2c0 .9 1.8 1.75 4 1.75s4-.85 4-1.75v-2" />
      <path data-part="tassel" d="M14 6.25v4.25" />
    </Icon>
  )
}

export { GraduationCapIcon }
