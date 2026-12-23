import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It tips over on to its side and springs upright. */
const motion: IconMotion = {
  tablet: {
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: "rotate(-18deg)", offset: 0.34, easing: SPRING },
      { transform: "rotate(0deg)" },
    ],
  },
}

function TabletIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="tablet" d="M4.75 1h6.5a2.75 2.75 0 0 1 2.75 2.75v8.5a2.75 2.75 0 0 1 -2.75 2.75h-6.5a2.75 2.75 0 0 1 -2.75 -2.75v-8.5a2.75 2.75 0 0 1 2.75 -2.75ZM6.25 11.6c0-0.41 0.34-0.75 0.75-0.75h2c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-2c-0.41 0-0.75-0.34-0.75-0.75Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="tablet" d="M4.75 1.75h6.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1 -2 2h-6.5a2 2 0 0 1 -2 -2v-8.5a2 2 0 0 1 2 -2Z" />
          <path data-part="tablet" d="M7 11.6h2" />
        </>
      )}
    </Icon>
  )
}

export { TabletIcon }
