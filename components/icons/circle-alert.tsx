import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The mark shakes its head, less each time. */
const motion: IconMotion = {
  mark: {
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
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-17deg)", offset: 0.18 },
      { transform: "rotate(14deg)", offset: 0.4 },
      { transform: "rotate(-9deg)", offset: 0.62 },
      { transform: "rotate(4deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function CircleAlertIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0 -14ZM8 4c0.41 0 0.75 0.34 0.75 0.75v3.65c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-3.65c0-0.41 0.34-0.75 0.75-0.75ZM8 10.15a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="ring" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0 -12.5Z" />
          <path data-part="mark" d="M8 4.75V8.4" />
          <path data-part="mark" d="M8 10.15a0.95 0.95 0 1 0 0 1.9 0.95 0.95 0 0 0 0 -1.9Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { CircleAlertIcon }
