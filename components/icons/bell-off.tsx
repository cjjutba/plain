import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is wiped and drawn across again, and it drags the bell along a little. */
const motion: IconMotion = {
  slash: { draw: 15 },
  bell: {
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(0px, 0px)", offset: 0.3, easing: EASE_OUT },
      { transform: "translate(0.8px, 0.8px)", offset: 0.52, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function BellOffIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="bell" d="M4.87 2.52A4.5 4.5 0 0 1 12.5 5.75C12.5 7.68 12.93 8.52 13.55 9.45C13.93 10.03 13.89 10.71 13.58 11.23Z" {...SOLID} />
          <path data-part="bell" d="M3.5 5.85C3.48 7.71 3.06 8.54 2.45 9.45C1.73 10.53 2.5 12 3.8 12H9.65Z" {...SOLID} />
          <path data-part="bell" d="M6.75 13.85c.75.55 1.75.55 2.5 0" />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      ) : (
        <>
          <path data-part="bell" d="M6.2 2.45A3.75 3.75 0 0 1 11.75 5.75C11.75 7.85 12.25 8.85 12.92 9.85M4.21 6.71C4.08 8.18 3.64 9.02 3.08 9.85c-.4.6 0 1.4.72 1.4h4.95" />
          <path data-part="bell" d="M6.75 13.85c.75.55 1.75.55 2.5 0" />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      )}
    </Icon>
  )
}

export { BellOffIcon }
