import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The signal climbs from the dot to the outer line. */
const motion: IconMotion = {
  dot: {
    duration: 400,
    frames: [
      { opacity: 1 },
      { opacity: 0.15, offset: 0.35 },
      { opacity: 1 },
    ],
  },
  near: {
    delay: 90,
    duration: 400,
    frames: [
      { opacity: 1 },
      { opacity: 0.15, offset: 0.35 },
      { opacity: 1 },
    ],
  },
  far: {
    delay: 180,
    duration: 400,
    frames: [
      { opacity: 1 },
      { opacity: 0.15, offset: 0.35 },
      { opacity: 1 },
    ],
  },
}

function WifiIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="far" d="M1.75 6.2a9 9 0 0 1 12.5 0" strokeWidth={2.25} />
          <path data-part="near" d="M4.1 9.1a5.7 5.7 0 0 1 7.8 0" strokeWidth={2.25} />
          <path data-part="dot" d="M8 11.15a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="far" d="M1.75 6.2a9 9 0 0 1 12.5 0" />
          <path data-part="near" d="M4.1 9.1a5.7 5.7 0 0 1 7.8 0" />
          <path data-part="dot" d="M8 11.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { WifiIcon }
