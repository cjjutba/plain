import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The pencil scribbles and the line is written under it again. */
const motion: IconMotion = {
  pencil: {
    origin: "3px 13px",
    frames: [
      { transform: "translateX(0px) rotate(0deg)" },
      { transform: "translateX(1px) rotate(-7deg)", offset: 0.24 },
      { transform: "translateX(-0.3px) rotate(4deg)", offset: 0.5 },
      { transform: "translateX(0.7px) rotate(-3deg)", offset: 0.74 },
      { transform: "translateX(0px) rotate(0deg)" },
    ],
  },
  line: { draw: 4, delay: 60, duration: 440 },
}

function PencilIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="pencil" d="M3.44 13.92c-0.31 0.02-0.82-0.1-1.04-0.31c-0.22-0.22-0.33-0.73-0.31-1.04l0.51-2.46c0.08-0.33 0.3-0.73 0.52-0.98l6.06-6.06c0.38-0.34 1.01-0.63 1.52-0.63c0.51 0 1.14 0.29 1.52 0.63l0.72 0.72c0.34 0.38 0.63 1.01 0.63 1.52c0 0.51-0.29 1.14-0.63 1.52l-6.06 6.06c-0.25 0.23-0.65 0.44-0.97 0.52Z" {...SOLID} />
          <path data-part="line" d="M10.25 13.25h3.25" />
        </>
      ) : (
        <>
          <path data-part="pencil" d="M3.29 13.18A0.4 0.4 0 0 1 2.82 12.71L3.33 10.25A1.2 1.2 0 0 1 3.65 9.65L9.71 3.59A1.4 1.4 0 0 1 11.69 3.59L12.41 4.31A1.4 1.4 0 0 1 12.41 6.29L6.35 12.35A1.2 1.2 0 0 1 5.75 12.67Z" />
          <path data-part="line" d="M10 13.25h3.5" />
        </>
      )}
    </Icon>
  )
}

export { PencilIcon }
