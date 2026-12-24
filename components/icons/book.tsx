import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It tips off the shelf and back, and the title is written in again. */
const motion: IconMotion = {
  book: {
    origin: "3px 14px",
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(-10deg)", offset: 0.3, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
  title: { draw: 4, delay: 100, duration: 480 },
}

function BookIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="book" d="M4.75 1H12a1.5 1.5 0 0 1 1.5 1.5v7.6H4.75c-1.05 0-2 .4-2.75 1.1V3.75A2.75 2.75 0 0 1 4.75 1ZM6 4.25a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5ZM4.75 11.35h8.75v2.15A1.5 1.5 0 0 1 12 15H4.75a1.83 1.83 0 0 1 0-3.65Z" {...SOLID} />
        </>
      ) : (
        <>
          <g data-part="book">
            <path d="M4.75 1.75h7a1 1 0 0 1 1 1v10.5a1 1 0 0 1-1 1h-7a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2ZM2.75 12.25a1.75 1.75 0 0 1 1.75-1.75h8.25" />
            <path data-part="title" d="M6.25 5h3.25" />
          </g>
        </>
      )}
    </Icon>
  )
}

export { BookIcon }
