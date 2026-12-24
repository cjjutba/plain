import { EASE_IN_OUT, Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both arrows chase each other half a turn round. */
const motion: IconMotion = {
  arrows: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(196deg)", offset: 0.62, easing: EASE_IN_OUT },
      { transform: "rotate(177deg)", offset: 0.84, easing: EASE_IN_OUT },
      { transform: "rotate(180deg)" },
    ],
  },
}

function RefreshCwIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="arrows" d="M2.5 8a5.5 5.5 0 0 1 10.1-3.05M12.75 1.95v3h-3M13.5 8a5.5 5.5 0 0 1-10.1 3.05M3.25 14.05v-3h3" strokeWidth={2.25} />
        </>
      ) : (
        <>
          <path data-part="arrows" d="M2.5 8a5.5 5.5 0 0 1 10.1-3.05M12.75 1.95v3h-3M13.5 8a5.5 5.5 0 0 1-10.1 3.05M3.25 14.05v-3h3" />
        </>
      )}
    </Icon>
  )
}

export { RefreshCwIcon }
