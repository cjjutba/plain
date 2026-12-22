import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid tips open on its right corner and drops shut. */
const motion: IconMotion = {
  lid: {
    origin: "13px 4px",
    frames: [
      { transform: "none" },
      { transform: "translateY(-0.75px) rotate(14deg)" },
      { transform: "translateY(-0.75px) rotate(14deg)" },
      { transform: "none" },
    ],
  },
}

function TrashIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M2.75 4.25h10.5M5.75 4.25v-.5a2 2 0 0 1 2-2h.5a2 2 0 0 1 2 2v.5" />
          <path data-part="body" d="M3.96 6.25h8.08a1 1 0 0 1 1 1.08l-.4 4.65A2.75 2.75 0 0 1 9.9 14.5H6.1a2.75 2.75 0 0 1-2.74-2.52l-.4-4.65a1 1 0 0 1 1-1.08Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M2.75 4.25h10.5M5.75 4.25v-.5a2 2 0 0 1 2-2h.5a2 2 0 0 1 2 2v.5" />
          <path data-part="body" d="M3.75 7l.42 4.92a2 2 0 0 0 2 1.83h3.66a2 2 0 0 0 2-1.83L12.25 7" />
        </>
      )}
    </Icon>
  )
}

export { TrashIcon }
