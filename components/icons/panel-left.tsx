import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The panel slides shut and open. */
const motion: IconMotion = {
  divider: {
    frames: [
      { transform: "none" },
      { transform: "translate(-2px, 0px)" },
      { transform: "none" },
    ],
  },
  panel: {
    origin: "1px 8px",
    frames: [
      { transform: "none" },
      { transform: "scaleX(0.6)" },
      { transform: "none" },
    ],
  },
}

function PanelLeftIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="panel" d="M3.75 2h1.25a0.5 0.5 0 0 1 0.5 0.5v11a0.5 0.5 0 0 1 -0.5 0.5h-1.25a2.75 2.75 0 0 1 -2.75 -2.75v-6.5a2.75 2.75 0 0 1 2.75 -2.75Z" {...SOLID} />
          <path data-part="frame" d="M7 2h5.25a2.75 2.75 0 0 1 2.75 2.75v6.5a2.75 2.75 0 0 1 -2.75 2.75h-5.25a0.5 0.5 0 0 1 -0.5 -0.5v-11a0.5 0.5 0 0 1 0.5 -0.5Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="frame" d="M4 2.75h8a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1 -2.25 2.25h-8a2.25 2.25 0 0 1 -2.25 -2.25v-6a2.25 2.25 0 0 1 2.25 -2.25Z" />
          <path data-part="divider" d="M6.25 2.75v10.5" />
        </>
      )}
    </Icon>
  )
}

export { PanelLeftIcon }
