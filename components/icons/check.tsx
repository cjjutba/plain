import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The tick is wiped away and drawn again, the way a hand draws it. */
const motion: IconMotion = {
  tick: { draw: 15, duration: 460 },
}

function CheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="tick" d="M3 8.5l3.25 3.25L13 4.5" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="tick" d="M3 8.5l3.25 3.25L13 4.5" />
        </>
      )}
    </Icon>
  )
}

export { CheckIcon }
