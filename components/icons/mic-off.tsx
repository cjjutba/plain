import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The line is wiped and drawn across again, and it drags the mic along a little. */
const motion: IconMotion = {
  slash: { draw: 15 },
  mic: {
    frames: [
      { transform: "translate(0px, 0px)" },
      { transform: "translate(0px, 0px)", offset: 0.3, easing: EASE_OUT },
      { transform: "translate(0.8px, 0.8px)", offset: 0.52, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function MicOffIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="mic" d="M5.15 2.8A3.15 3.15 0 0 1 11.15 4.15v3.1c0 .42-.08.82-.23 1.18ZM4.85 6.25v1a3.15 3.15 0 0 0 4.7 2.75Z" {...SOLID} />
          <path data-part="mic" d="M2.4 7.25a5.6 5.6 0 0 0 8.35 4.85M13.6 7.25c0 .85-.19 1.66-.53 2.38M8 12.85v1.4" />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      ) : (
        <>
          <path data-part="mic" d="M5.75 3.3A2.4 2.4 0 0 1 10.4 4.15v3.1c0 .2-.02.4-.07.58M5.6 6.7v.55a2.4 2.4 0 0 0 3.2 2.26M2.95 7.25a5.05 5.05 0 0 0 7.7 4.3M13.05 7.25c0 .75-.17 1.47-.46 2.1M8 12.3v1.95" />
          <path data-part="slash" d="M2.75 2.75l10.5 10.5" />
        </>
      )}
    </Icon>
  )
}

export { MicOffIcon }
