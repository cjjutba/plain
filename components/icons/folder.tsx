import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It leans open and springs shut. The outline is one line that never closes, with the gap at the mouth. */
const motion: IconMotion = {
  back: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-0.6px)", offset: 0.34, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
  front: {
    origin: "8px 13.25px",
    frames: [
      { transform: "skewX(0deg) scaleY(1)", easing: EASE_OUT },
      { transform: "skewX(-11deg) scaleY(0.82)", offset: 0.34, easing: SPRING },
      { transform: "skewX(0deg) scaleY(1)" },
    ],
  },
}

function FolderIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="back" d="M4 1.75h1.75c.69 0 1.35.26 1.85.73l1.1 1.02H12c.98 0 1.85.52 2.34 1.3.2.32-.05.7-.42.7H1.75a.5.5 0 0 1-.5-.5v-.5A2.75 2.75 0 0 1 4 1.75Z" {...SOLID} />
          <path data-part="front" d="M4 6.5h8a2.75 2.75 0 0 1 2.75 2.75v2A2.75 2.75 0 0 1 12 14H4a2.75 2.75 0 0 1-2.75-2.75v-2A2.75 2.75 0 0 1 4 6.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="front" d="M14 9v2.25a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2h1.75c.5 0 .97.19 1.33.52L8.4 4.25H12a2 2 0 0 1 2 2" />
        </>
      )}
    </Icon>
  )
}

export { FolderIcon }
