import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The copy peels off the sheet behind it and they clap back together. */
const motion: IconMotion = {
  back: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-1px, -1px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  front: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.2px, 1.2px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function CopyIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="back" d="M10.25 2.75h-5.5a2 2 0 0 0-2 2v5.5" />
          <path data-part="front" d="M7.75 5h3.5A2.75 2.75 0 0 1 14 7.75v3.5A2.75 2.75 0 0 1 11.25 14h-3.5A2.75 2.75 0 0 1 5 11.25v-3.5A2.75 2.75 0 0 1 7.75 5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="back" d="M10.25 2.75h-5.5a2 2 0 0 0-2 2v5.5" />
          <path data-part="front" d="M7.75 5.75h3.5a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2h-3.5a2 2 0 0 1-2-2v-3.5a2 2 0 0 1 2-2Z" />
        </>
      )}
    </Icon>
  )
}

export { CopyIcon }
