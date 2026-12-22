import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The screen dips on its stand. */
const motion: IconMotion = {
  screen: {
    frames: [
      { transform: "none" },
      { transform: "translateY(0.8px)" },
      { transform: "none" },
    ],
  },
}

function MonitorIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="screen" d="M4 1.5h8a3 3 0 0 1 3 3v4.25a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-4.25a3 3 0 0 1 3 -3Z" {...SOLID} />
          <path data-part="stand" d="M5.5 13.75h5" />
        </>
      ) : (
        <>
          <path data-part="screen" d="M4 2.25h8a2.25 2.25 0 0 1 2.25 2.25v4.25a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-4.25a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="stand" d="M5.5 13.75h5" />
        </>
      )}
    </Icon>
  )
}

export { MonitorIcon }
