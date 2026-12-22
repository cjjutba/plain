import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The two halves pull apart and join again. */
const motion: IconMotion = {
  far: {
    frames: [
      { transform: "none" },
      { transform: "translate(0.9px, -0.9px)" },
      { transform: "none" },
    ],
  },
  near: {
    frames: [
      { transform: "none" },
      { transform: "translate(-0.9px, 0.9px)" },
      { transform: "none" },
    ],
  },
}

function LinkIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="far" d="M7 4.6l1.35-1.35a3.1 3.1 0 0 1 4.4 4.4L11.4 9" strokeWidth={2.1} />
          <path data-part="near" d="M9 11.4l-1.35 1.35a3.1 3.1 0 0 1-4.4-4.4L4.6 7" strokeWidth={2.1} />
          <path data-part="bar" d="M6.5 9.5l3-3" strokeWidth={2.1} />
        </>
      ) : (
        <>
          <path data-part="far" d="M7 4.6l1.35-1.35a3.1 3.1 0 0 1 4.4 4.4L11.4 9" />
          <path data-part="near" d="M9 11.4l-1.35 1.35a3.1 3.1 0 0 1-4.4-4.4L4.6 7" />
          <path data-part="bar" d="M6.5 9.5l3-3" />
        </>
      )}
    </Icon>
  )
}

export { LinkIcon }
