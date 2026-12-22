import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The braces part. */
const motion: IconMotion = {
  left: {
    frames: [
      { transform: "none" },
      { transform: "translate(-1px, 0px)" },
      { transform: "none" },
    ],
  },
  right: {
    frames: [
      { transform: "none" },
      { transform: "translate(1px, 0px)" },
      { transform: "none" },
    ],
  },
}

function BracesIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="left" d="M6 2.75h-.5a2 2 0 0 0-2 2v1.5C3.5 7.25 3 8 2 8c1 0 1.5.75 1.5 1.75v1.5a2 2 0 0 0 2 2H6" strokeWidth={2.25} />
          <path data-part="right" d="M10 2.75h0.5c1.1 0 2 0.9 2 2v1.5c0 1 0.5 1.75 1.5 1.75c-1 0-1.5 0.75-1.5 1.75v1.5c0 1.1-0.9 2-2 2h-0.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="left" d="M6 2.75h-.5a2 2 0 0 0-2 2v1.5C3.5 7.25 3 8 2 8c1 0 1.5.75 1.5 1.75v1.5a2 2 0 0 0 2 2H6" />
          <path data-part="right" d="M10 2.75h0.5c1.1 0 2 0.9 2 2v1.5c0 1 0.5 1.75 1.5 1.75c-1 0-1.5 0.75-1.5 1.75v1.5c0 1.1-0.9 2-2 2h-0.5" />
        </>
      )}
    </Icon>
  )
}

export { BracesIcon }
