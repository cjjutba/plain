import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tiles spread and come back. */
const motion: IconMotion = {
  a: {
    frames: [
      { transform: "none" },
      { transform: "translate(-0.6px, -0.6px)" },
      { transform: "none" },
    ],
  },
  b: {
    frames: [
      { transform: "none" },
      { transform: "translate(0.6px, -0.6px)" },
      { transform: "none" },
    ],
  },
  c: {
    frames: [
      { transform: "none" },
      { transform: "translate(-0.6px, 0.6px)" },
      { transform: "none" },
    ],
  },
  d: {
    frames: [
      { transform: "none" },
      { transform: "translate(0.6px, 0.6px)" },
      { transform: "none" },
    ],
  },
}

function GridIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="a" d="M3.5 1.5h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="b" d="M10.75 1.5h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="c" d="M3.5 8.75h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
          <path data-part="d" d="M10.75 8.75h1.75a2 2 0 0 1 2 2v1.75a2 2 0 0 1 -2 2h-1.75a2 2 0 0 1 -2 -2v-1.75a2 2 0 0 1 2 -2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="a" d="M3.5 2.25h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="b" d="M10.75 2.25h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="c" d="M3.5 9.5h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
          <path data-part="d" d="M10.75 9.5h1.75a1.25 1.25 0 0 1 1.25 1.25v1.75a1.25 1.25 0 0 1 -1.25 1.25h-1.75a1.25 1.25 0 0 1 -1.25 -1.25v-1.75a1.25 1.25 0 0 1 1.25 -1.25Z" />
        </>
      )}
    </Icon>
  )
}

export { GridIcon }
