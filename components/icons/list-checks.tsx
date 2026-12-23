import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The ticks are wiped and drawn again, top to bottom. */
const motion: IconMotion = {
  tick1: { draw: 6, duration: 380 },
  tick2: { draw: 6, delay: 140, duration: 380 },
}

function ListChecksIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="tick1" d="M1.5 4.35l1.3 1.3L5.5 2.6" strokeWidth={2} />
          <path data-part="row1" d="M8.5 4.25h5.25" strokeWidth={2} />
          <path data-part="tick2" d="M1.5 11.85l1.3 1.3 2.7-3.05" strokeWidth={2} />
          <path data-part="row2" d="M8.5 11.75h5.25" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="tick1" d="M1.5 4.35l1.3 1.3L5.5 2.6" />
          <path data-part="row1" d="M8.5 4.25h5.25" />
          <path data-part="tick2" d="M1.5 11.85l1.3 1.3 2.7-3.05" />
          <path data-part="row2" d="M8.5 11.75h5.25" />
        </>
      )}
    </Icon>
  )
}

export { ListChecksIcon }
