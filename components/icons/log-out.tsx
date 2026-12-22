import { EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The arrow goes out of the door. */
const motion: IconMotion = {
  arrow: {
    easing: EASE_OUT,
    frames: [
      { transform: "none" },
      { transform: "translate(1.5px, 0px)" },
      { transform: "none" },
    ],
  },
}

function LogOutIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="door" d="M4.75 2h1.75a0.75 0.75 0 0 1 0.75 0.75v10.5a0.75 0.75 0 0 1 -0.75 0.75h-1.75a2.75 2.75 0 0 1 -2.75 -2.75v-6.5a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="arrow" d="M9.25 8h4.5M11.75 5.75 14 8l-2.25 2.25" />
        </>
      ) : (
        <>
          <path data-part="door" d="M6.25 2.75h-1.5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 2 2h1.5" />
          <path data-part="arrow" d="M6.5 8h7M10.5 5l3 3-3 3" />
        </>
      )}
    </Icon>
  )
}

export { LogOutIcon }
