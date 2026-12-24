import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It is picked up by the handle and set down. */
const motion: IconMotion = {
  handle: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateY(-0.9px)" },
      { transform: "none" },
    ],
  },
  case: {
    easing: EASE_OUT,
    delay: 40,
    duration: 360,
    frames: [
      { transform: "none" },
      { transform: "translateY(-0.5px) rotate(-3deg)" },
      { transform: "none" },
    ],
  },
}

function BriefcaseIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="handle" d="M5.5 3.8A1.55 1.55 0 0 1 7.05 2.25h1.9A1.55 1.55 0 0 1 10.5 3.8" />
          <path data-part="case" d="M4 4h8a3 3 0 0 1 3 3v.35a.5.5 0 0 1-.27.45C12.7 8.85 10.45 9.35 8 9.35S3.3 8.85 1.27 7.8A.5.5 0 0 1 1 7.35V7a3 3 0 0 1 3-3Z" {...SOLID} />
          <path data-part="case" d="M1 9.35c0-.18.2-.3.36-.22C3.4 10 5.6 10.4 8 10.4s4.6-.4 6.64-1.27A.25.25 0 0 1 15 9.35v1.9a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="case" d="M4 4.75h8a2.25 2.25 0 0 1 2.25 2.25v4.25a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-4.25a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="handle" d="M5.5 4.75v-.9A1.6 1.6 0 0 1 7.1 2.25h1.8a1.6 1.6 0 0 1 1.6 1.6v.9" />
          <path data-part="case" d="M1.75 8.1C3.6 9.1 5.7 9.6 8 9.6s4.4-.5 6.25-1.5" />
        </>
      )}
    </Icon>
  )
}

export { BriefcaseIcon }
