import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The head bobs as it picks up a voice. */
const motion: IconMotion = {
  head: {
    origin: "8px 9.75px",
    frames: [
      { transform: "none" },
      { transform: "scaleY(0.84)" },
      { transform: "scaleY(1.06)" },
      { transform: "scaleY(0.92)" },
      { transform: "none" },
    ],
  },
}

function MicIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="head" d="M8 1h0a3.15 3.15 0 0 1 3.15 3.15v3.1a3.15 3.15 0 0 1 -3.15 3.15h0a3.15 3.15 0 0 1 -3.15 -3.15v-3.1a3.15 3.15 0 0 1 3.15 -3.15Z" {...SOLID} />
          <path data-part="stand" d="M2.4 7.25a5.6 5.6 0 0 0 11.2 0M8 12.85v1.4" />
        </>
      ) : (
        <>
          <path data-part="head" d="M8 1.75h0a2.4 2.4 0 0 1 2.4 2.4v3.1a2.4 2.4 0 0 1 -2.4 2.4h0a2.4 2.4 0 0 1 -2.4 -2.4v-3.1a2.4 2.4 0 0 1 2.4 -2.4Z" />
          <path data-part="stand" d="M2.95 7.25a5.05 5.05 0 0 0 10.1 0M8 12.3v1.95" />
        </>
      )}
    </Icon>
  )
}

export { MicIcon }
