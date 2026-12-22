import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It feeds out of the printer. */
const motion: IconMotion = {
  paper: {
    easing: EASE_OUT,
    frames: [
      { transform: "translateY(2px)" },
      { transform: "none" },
    ],
  },
  first: {
    easing: EASE_OUT,
    frames: [
      { strokeDasharray: "0 5" },
      { strokeDasharray: "5 5" },
    ],
  },
  second: {
    easing: EASE_OUT,
    delay: 100,
    duration: 300,
    frames: [
      { strokeDasharray: "0 4" },
      { strokeDasharray: "4 4" },
    ],
  },
}

function ReceiptIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="paper" d="M2.55 13.6v-9.35c0.03-0.7 0.34-1.46 0.79-1.91c0.45-0.45 1.21-0.76 1.91-0.79h5.5c0.7 0.03 1.46 0.34 1.91 0.79c0.45 0.45 0.76 1.21 0.79 1.91v9.35c0 0.26-0.14 0.49-0.36 0.61c-0.22 0.12-0.5 0.11-0.71-0.02l-1.98-1.26l-2.03 1.27c-0.23 0.14-0.52 0.14-0.74 0l-2.03-1.27l-1.98 1.26c-0.22 0.14-0.49 0.15-0.71 0.02c-0.22-0.12-0.36-0.36-0.36-0.61ZM5.25 5.9c0-0.41 0.34-0.75 0.75-0.75h4c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-4c-0.41 0-0.75-0.34-0.75-0.75ZM5.25 8.75c0-0.41 0.34-0.75 0.75-0.75h2.25c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-2.25c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="paper" d="M3.25 13.6V4.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v9.35l-2.35-1.5L8 13.6l-2.4-1.5Z" />
          <path data-part="first" d="M6 5.9h4" />
          <path data-part="second" d="M6 8.75h2.25" />
        </>
      )}
    </Icon>
  )
}

export { ReceiptIcon }
