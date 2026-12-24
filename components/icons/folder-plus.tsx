import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The plus makes a quarter turn. The solid folder leans open. */
const motion: IconMotion = {
  sign: {
    easing: EASE_OUT,
    origin: "8px 8.75px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(90deg)" },
    ],
  },
  back: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-0.4px)" },
      { transform: "none" },
    ],
  },
  front: {
    origin: "8px 14px",
    frames: [
      { transform: "none" },
      { transform: "skewX(-9deg) scaleY(0.84)" },
      { transform: "none" },
    ],
  },
}

function FolderPlusIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="back" d="M4 1.75h1.75c.69 0 1.35.26 1.85.73l1.1 1.02H12c.98 0 1.85.52 2.34 1.3.2.32-.05.7-.42.7H1.75a.5.5 0 0 1-.5-.5v-.5A2.75 2.75 0 0 1 4 1.75Z" {...SOLID} />
          <path data-part="front" d="M4 6.5h8a2.75 2.75 0 0 1 2.75 2.75v2A2.75 2.75 0 0 1 12 14H4a2.75 2.75 0 0 1-2.75-2.75v-2A2.75 2.75 0 0 1 4 6.5ZM8.75 9.5L9.75 9.5A0.75 0.75 0 0 1 9.75 11L8.75 11L8.75 12A0.75 0.75 0 0 1 7.25 12L7.25 11L6.25 11A0.75 0.75 0 0 1 6.25 9.5L7.25 9.5L7.25 8.5A0.75 0.75 0 0 1 8.75 8.5L8.75 9.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="folder" d="M14 9v2.25a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2h1.75c.5 0 .97.19 1.33.52L8.4 4.25H12a2 2 0 0 1 2 2" />
          <path data-part="sign" d="M8 7v3.5M6.25 8.75h3.5" />
        </>
      )}
    </Icon>
  )
}

export { FolderPlusIcon }
