import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The mark shakes its head, less each time. */
const motion: IconMotion = {
  mark: {
    origin: "8px 9px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-17deg)", offset: 0.18 },
      { transform: "rotate(14deg)", offset: 0.4 },
      { transform: "rotate(-9deg)", offset: 0.62 },
      { transform: "rotate(4deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
  whole: {
    origin: "8px 13.75px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-11deg)", offset: 0.18 },
      { transform: "rotate(9deg)", offset: 0.4 },
      { transform: "rotate(-6deg)", offset: 0.62 },
      { transform: "rotate(3deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function TriangleAlertIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M5.71 3.64c0.48-0.72 1.43-1.31 2.29-1.31c0.86 0 1.81 0.59 2.29 1.31l4 6.87c0.4 0.78 0.44 1.9 0.01 2.66c-0.43 0.75-1.43 1.28-2.3 1.33h-8c-0.87-0.05-1.87-0.58-2.3-1.33c-0.43-0.75-0.38-1.88 0.01-2.66ZM8 5.35c0.41 0 0.75 0.34 0.75 0.75v2.8c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-2.8c0-0.41 0.34-0.75 0.75-0.75ZM8 10.35a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="sign" d="M6.36 4.02A1.9 1.9 0 0 1 9.64 4.02L13.64 10.89A1.9 1.9 0 0 1 12 13.75L4 13.75A1.9 1.9 0 0 1 2.36 10.89Z" />
          <path data-part="mark" d="M8 6.1v2.8" />
          <path data-part="mark" d="M8 10.35a0.9 0.9 0 1 0 0 1.8 0.9 0.9 0 0 0 0 -1.8Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { TriangleAlertIcon }
