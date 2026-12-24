import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two marks hop, one after the other. */
const motion: IconMotion = {
  first: {
    duration: 280,
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateY(-1.4px)" },
      { transform: "none" },
    ],
  },
  second: {
    delay: 120,
    duration: 280,
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translateY(-1.4px)" },
      { transform: "none" },
    ],
  },
}

function QuoteIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M3.4 3.25h1.5a2.25 2.25 0 0 1 2.25 2.25V8c0 2.45-1.2 4-3.2 4.8a.75.75 0 0 1-.6-1.38c1.1-.48 1.8-1.25 2.05-2.42h-2a2.25 2.25 0 0 1-2.25-2.25V5.5A2.25 2.25 0 0 1 3.4 3.25Z" {...SOLID} />
          <path data-part="second" d="M11.1 3.25h1.5a2.25 2.25 0 0 1 2.25 2.25V8c0 2.45-1.2 4-3.2 4.8a.75.75 0 0 1-.6-1.38c1.1-.48 1.8-1.25 2.05-2.42h-2a2.25 2.25 0 0 1-2.25-2.25V5.5A2.25 2.25 0 0 1 11.1 3.25Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="first" d="M6.25 8.25V5.5a1.5 1.5 0 0 0-1.5-1.5h-1.25a1.5 1.5 0 0 0-1.5 1.5v1.25a1.5 1.5 0 0 0 1.5 1.5h2.75c0 2-1 3.2-2.75 3.9" />
          <path data-part="second" d="M14 8.25V5.5a1.5 1.5 0 0 0-1.5-1.5h-1.25a1.5 1.5 0 0 0-1.5 1.5v1.25a1.5 1.5 0 0 0 1.5 1.5h2.75c0 2-1 3.2-2.75 3.9" />
        </>
      )}
    </Icon>
  )
}

export { QuoteIcon }
