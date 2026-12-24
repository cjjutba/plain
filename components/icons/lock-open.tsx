import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The shackle swings open and falls back. */
const motion: IconMotion = {
  shackle: {
    origin: "5px 7px",
    frames: [
      { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
      { transform: "translateY(-0.9px) rotate(-12deg)", offset: 0.32, easing: SPRING },
      { transform: "translateY(0px) rotate(0deg)" },
    ],
  },
  body: {
    frames: [
      { transform: "translateY(0px)" },
      { transform: "translateY(0px)", offset: 0.4, easing: EASE_OUT },
      { transform: "translateY(0.5px)", offset: 0.56, easing: SPRING },
      { transform: "translateY(0px)" },
    ],
  },
}

function LockOpenIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="shackle" d="M5 5.4v-.65a3 3 0 0 1 5.8-1.08" />
          <path data-part="body" d="M4.75 6.25h6.5A2.75 2.75 0 0 1 14 9v2.25A2.75 2.75 0 0 1 11.25 14h-6.5A2.75 2.75 0 0 1 2 11.25V9a2.75 2.75 0 0 1 2.75-2.75ZM8 8.75a.75.75 0 0 0-.75.75V11a.75.75 0 0 0 1.5 0V9.5A.75.75 0 0 0 8 8.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="shackle" d="M5 7V4.75a3 3 0 0 1 5.8-1.08" />
          <path data-part="body" d="M4.75 7h6.5a2 2 0 0 1 2 2v2.25a2 2 0 0 1-2 2h-6.5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 9.7v.85" />
        </>
      )}
    </Icon>
  )
}

export { LockOpenIcon }
