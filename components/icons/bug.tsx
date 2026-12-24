import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The legs scuttle, one side after the other, and the body bobs along. */
const motion: IconMotion = {
  left: {
    origin: "5px 9.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(12deg)", offset: 0.2 },
      { transform: "rotate(-10deg)", offset: 0.42 },
      { transform: "rotate(8deg)", offset: 0.64 },
      { transform: "rotate(-4deg)", offset: 0.84 },
      { transform: "rotate(0deg)" },
    ],
  },
  right: {
    origin: "11px 9.5px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(12deg)", offset: 0.2 },
      { transform: "rotate(-10deg)", offset: 0.42 },
      { transform: "rotate(8deg)", offset: 0.64 },
      { transform: "rotate(-4deg)", offset: 0.84 },
      { transform: "rotate(0deg)" },
    ],
  },
  body: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(-0.9px)", offset: 0.2 },
      { transform: "translateY(0.3px)", offset: 0.42 },
      { transform: "translateY(-0.6px)", offset: 0.64 },
      { transform: "translateY(0.1px)", offset: 0.84 },
      { transform: "translateY(0px)" },
    ],
  },
}

function BugIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="body" d="M8 4.25h0a4.15 4.15 0 0 1 4.15 4.15v1.95a4.15 4.15 0 0 1 -4.15 4.15h0a4.15 4.15 0 0 1 -4.15 -4.15v-1.95a4.15 4.15 0 0 1 4.15 -4.15ZM8 8c0.41 0 0.75 0.34 0.75 0.75v2c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75v-2c0-0.41 0.34-0.75 0.75-0.75Z" {...SOLID} />
          <path data-part="body" d="M5.9 2l.6.85M10.1 2l-.6.85" />
          <path data-part="left" d="M2 4.9v.6c0 .45.2.85.5 1.15M1.5 9.75h.9M2 14.1v-.4c0-.35.1-.7.35-1" />
          <path data-part="right" d="M14 4.9v0.6c0 0.45-0.2 0.85-0.5 1.15M14.5 9.75h-0.9M14 14.1v-0.4c0-0.35-0.1-0.7-0.35-1" />
        </>
      ) : (
        <>
          <path data-part="body" d="M8 5h0a3.4 3.4 0 0 1 3.4 3.4v1.95a3.4 3.4 0 0 1 -3.4 3.4h0a3.4 3.4 0 0 1 -3.4 -3.4v-1.95a3.4 3.4 0 0 1 3.4 -3.4Z" />
          <path data-part="body" d="M8 8.75v2M5.9 2l.9 1.3M10.1 2l-.9 1.3" />
          <path data-part="left" d="M2 4.9v.6A1.8 1.8 0 0 0 3.3 7.2M1.5 9.75h1.6M2 14.1v-.4a1.8 1.8 0 0 1 1.3-1.7" />
          <path data-part="right" d="M14 4.9v0.6c-0.01 0.79-0.54 1.48-1.3 1.7M14.5 9.75h-1.6M14 14.1v-0.4c-0.01-0.79-0.54-1.48-1.3-1.7" />
        </>
      )}
    </Icon>
  )
}

export { BugIcon }
