import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The sheets press together and spread out again. */
const motion: IconMotion = {
  top: {
    frames: [
      { transform: "none" },
      { transform: "translateY(0.8px)" },
      { transform: "none" },
    ],
  },
  bottom: {
    frames: [
      { transform: "none" },
      { transform: "translateY(-0.8px)" },
      { transform: "none" },
    ],
  },
}

function LayersIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="top" d="M7.32 1.2A1.55 1.55 0 0 1 8.68 1.2L13.55 3.59A1.4 1.4 0 0 1 13.55 6.11L8.68 8.5A1.55 1.55 0 0 1 7.32 8.5L2.45 6.11A1.4 1.4 0 0 1 2.45 3.59Z" {...SOLID} />
          <path data-part="middle" d="M1.9 8.1L7.65 10.93A0.8 0.8 0 0 0 8.35 10.93L14.1 8.1" strokeWidth={1.75} />
          <path data-part="bottom" d="M1.9 11.3L7.65 14.13A0.8 0.8 0 0 0 8.35 14.13L14.1 11.3" strokeWidth={1.75} />
        </>
      ) : (
        <>
          <path data-part="top" d="M7.65 1.87A0.8 0.8 0 0 1 8.35 1.87L13.22 4.27A0.65 0.65 0 0 1 13.22 5.43L8.35 7.83A0.8 0.8 0 0 1 7.65 7.83L2.78 5.43A0.65 0.65 0 0 1 2.78 4.27Z" />
          <path data-part="middle" d="M1.9 8.05L7.65 10.88A0.8 0.8 0 0 0 8.35 10.88L14.1 8.05" />
          <path data-part="bottom" d="M1.9 11.15L7.65 13.98A0.8 0.8 0 0 0 8.35 13.98L14.1 11.15" />
        </>
      )}
    </Icon>
  )
}

export { LayersIcon }
