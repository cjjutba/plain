import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The sight closes in on the spot. */
const motion: IconMotion = {
  sight: {
    frames: [
      { transform: "none" },
      { transform: "scale(0.82)" },
      { transform: "none" },
    ],
  },
}

function LocateIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="sight" d="M2.55 7.25c0.33-2.44 2.26-4.37 4.7-4.7v-1.3c0-0.41 0.34-0.75 0.75-0.75c0.41 0 0.75 0.34 0.75 0.75v1.3c2.44 0.33 4.37 2.26 4.7 4.7h1.3c0.41 0 0.75 0.34 0.75 0.75c0 0.41-0.34 0.75-0.75 0.75h-1.3c-0.33 2.44-2.26 4.37-4.7 4.7v1.3c0 0.41-0.34 0.75-0.75 0.75c-0.41 0-0.75-0.34-0.75-0.75l0-1.3c-2.44-0.33-4.37-2.26-4.7-4.7h-1.3c-0.41 0-0.75-0.34-0.75-0.75c0-0.41 0.34-0.75 0.75-0.75ZM8 4.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0 -6.8Z" {...SOLID} />
          <path data-part="spot" d="M8 5.9a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0 -4.2Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="sight" d="M8 3.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0 -9.5ZM8 1.25v2M8 12.75v2M1.25 8h2M12.75 8h2" />
          <path data-part="spot" d="M8 6.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0 -3.2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { LocateIcon }
