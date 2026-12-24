import { EASE_IN_OUT, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The rays turn on by two, run a little past and rock into place while the middle glows. */
const motion: IconMotion = {
  rays: {
    duration: 600,
    frames: [
      { transform: "rotate(0deg)", easing: EASE_IN_OUT },
      { transform: "rotate(102deg)", offset: 0.55, easing: EASE_IN_OUT },
      { transform: "rotate(87deg)", offset: 0.8, easing: EASE_IN_OUT },
      { transform: "rotate(90deg)" },
    ],
  },
  core: {
    duration: 600,
    frames: [
      { transform: "scale(1)", easing: EASE_OUT },
      { transform: "scale(0.8)", offset: 0.25, easing: SPRING },
      { transform: "scale(1)" },
    ],
  },
}

function SunIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="core" d="M8 4.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0 -6.8Z" {...SOLID} />
          <path data-part="rays" d="M13.75 8L14.4 8M12.07 12.07L12.53 12.53M8 13.75L8 14.4M3.93 12.07L3.47 12.53M2.25 8L1.6 8M3.93 3.93L3.47 3.47M8 2.25L8 1.6M12.07 3.93L12.53 3.47" />
        </>
      ) : (
        <>
          <path data-part="core" d="M8 5.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0 -5.2Z" />
          <path data-part="rays" d="M13.75 8L14.4 8M12.07 12.07L12.53 12.53M8 13.75L8 14.4M3.93 12.07L3.47 12.53M2.25 8L1.6 8M3.93 3.93L3.47 3.47M8 2.25L8 1.6M12.07 3.93L12.53 3.47" />
        </>
      )}
    </Icon>
  )
}

export { SunIcon }
