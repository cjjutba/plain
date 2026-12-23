import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It rattles and stays shut. The shackle touches the body, because a gap there reads as unlocked. */
const motion: IconMotion = {
  lock: {
    origin: "8px 3px",
    frames: [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-11deg)", offset: 0.18 },
      { transform: "rotate(9deg)", offset: 0.4 },
      { transform: "rotate(-6deg)", offset: 0.62 },
      { transform: "rotate(3deg)", offset: 0.82 },
      { transform: "rotate(0deg)" },
    ],
  },
}

function LockIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lock" d="M8 1a3.75 3.75 0 0 0-3.75 3.75V6.3A2.75 2.75 0 0 0 2 9v2.25A2.75 2.75 0 0 0 4.75 14h6.5A2.75 2.75 0 0 0 14 11.25V9a2.75 2.75 0 0 0-2.25-2.7V4.75A3.75 3.75 0 0 0 8 1ZM5.75 6.25v-1.5a2.25 2.25 0 0 1 4.5 0v1.5h-4.5ZM8 8.75a.75.75 0 0 0-.75.75V11a.75.75 0 0 0 1.5 0V9.5A.75.75 0 0 0 8 8.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lock" d="M5 7V4.75a3 3 0 0 1 6 0V7M4.75 7h6.5a2 2 0 0 1 2 2v2.25a2 2 0 0 1-2 2h-6.5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 9.7v.85" />
        </>
      )}
    </Icon>
  )
}

export { LockIcon }
