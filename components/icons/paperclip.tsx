import { EASE_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It slides on to the page. */
const motion: IconMotion = {
  clip: {
    easing: EASE_OUT,
    frames: [
      { transform: "translate(1.4px, -1.4px)" },
      { transform: "translate(-0.4px, 0.4px)" },
      { transform: "none" },
    ],
  },
}

function PaperclipIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="clip" d="M13.25 7.6l-5.2 5.15a3.25 3.25 0 0 1-4.6-4.6l5.4-5.4a2.15 2.15 0 0 1 3.05 3.05L6.6 11.1a1.05 1.05 0 0 1-1.5-1.5l4.65-4.6" strokeWidth={1.8} />
        </>
      ) : (
        <>
          <path data-part="clip" d="M13.25 7.6l-5.2 5.15a3.25 3.25 0 0 1-4.6-4.6l5.4-5.4a2.15 2.15 0 0 1 3.05 3.05L6.6 11.1a1.05 1.05 0 0 1-1.5-1.5l4.65-4.6" />
        </>
      )}
    </Icon>
  )
}

export { PaperclipIcon }
