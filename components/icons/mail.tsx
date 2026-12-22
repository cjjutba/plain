import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The flap lifts and closes. */
const motion: IconMotion = {
  flap: {
    origin: "8px 6.3px",
    frames: [
      { transform: "none" },
      { transform: "scaleY(0.2)" },
      { transform: "none" },
    ],
  },
  whole: {
    frames: [
      { transform: "none" },
      { transform: "translate(0px, -1px)" },
      { transform: "none" },
    ],
  },
}

function MailIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="whole" d="M4 2.5h8a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3ZM4 5.84c0.25-0.33 0.72-0.39 1.05-0.14l2.34 1.8c0.2 0.18 0.34 0.2 0.6 0.2c0.26 0 0.39-0.02 0.59-0.2l2.35-1.8c0.33-0.25 0.8-0.19 1.05 0.14c0.25 0.33 0.19 0.8-0.14 1.05l-2.35 1.8c-0.42 0.29-1.02 0.5-1.51 0.5c-0.48 0-1.08-0.21-1.5-0.5l-2.36-1.8c-0.33-0.25-0.39-0.72-0.14-1.05Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="envelope" d="M4 3.25h8a2.25 2.25 0 0 1 2.25 2.25v5a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-5a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="flap" d="M4.6 6.3 6.95 8.1a1.75 1.75 0 0 0 2.1 0l2.35-1.8" />
        </>
      )}
    </Icon>
  )
}

export { MailIcon }
