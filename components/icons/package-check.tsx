import { EASE_IN, EASE_OUT, Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The lid lifts and drops back, and the tick is drawn on the parcel again. */
const motion: IconMotion = {
  lid: {
    frames: [
      { transform: "translateY(0px)", easing: EASE_OUT },
      { transform: "translateY(-1.5px)", offset: 0.3, easing: EASE_IN },
      { transform: "translateY(0px)", offset: 0.58, easing: EASE_OUT },
      { transform: "translateY(-0.4px)", offset: 0.78, easing: EASE_IN },
      { transform: "translateY(0px)" },
    ],
  },
  tick: { draw: 8, delay: 80, duration: 420 },
}

function PackageCheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="lid" d="M7.21 1.41c0.45-0.18 1.14-0.18 1.59 0l4.52 2.39c0.28 0.22 0.62 0.7 0.62 1.05c0 0.35-0.35 0.84-0.63 1.06l-4.51 2.38c-0.45 0.18-1.14 0.18-1.59 0l-4.52-2.39c-0.28-0.22-0.62-0.7-0.62-1.05c0-0.35 0.35-0.84 0.63-1.06Z" {...SOLID} />
          <path data-part="side" d="M1.8 8.33c0.04-0.19 0.19-0.5 0.35-0.6c0.17-0.1 0.5-0.07 0.69 0l3.5 1.97c0.16 0.13 0.32 0.41 0.35 0.61l0 2.27c-0.04 0.19-0.18 0.48-0.35 0.57c-0.16 0.09-0.5 0.07-0.68 0.02l-3.49-1.87c-0.17-0.13-0.35-0.42-0.39-0.63Z" {...SOLID} />
          <path data-part="tick" d="M8.6 12.1l1.75 1.75L14 9.75" strokeWidth={1.75} />
        </>
      ) : (
        <>
          <path data-part="lid" d="M7.57 1.83A0.9 0.9 0 0 1 8.43 1.83L13.19 4.41A0.5 0.5 0 0 1 13.19 5.29L8.43 7.87A0.9 0.9 0 0 1 7.57 7.87L2.81 5.29A0.5 0.5 0 0 1 2.81 4.41Z" />
          <path data-part="side" d="M2.25 7.75v2.7a1 1 0 0 0 .52.88l3.1 1.7" />
          <path data-part="tick" d="M8.6 12.1l1.75 1.75L14 9.75" />
        </>
      )}
    </Icon>
  )
}

export { PackageCheckIcon }
