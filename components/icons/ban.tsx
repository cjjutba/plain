import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It shakes its head. */
const motion: IconMotion = {
  sign: {
    frames: [
      { transform: "translateX(0px)" },
      { transform: "translateX(-1.4px)", offset: 0.18 },
      { transform: "translateX(1.2px)", offset: 0.4 },
      { transform: "translateX(-0.8px)", offset: 0.62 },
      { transform: "translateX(0.4px)", offset: 0.82 },
      { transform: "translateX(0px)" },
    ],
  },
}

function BanIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="sign" d="M8 1a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM5.53 4.47a.75.75 0 0 0-1.06 1.06l6 6a.75.75 0 0 0 1.06-1.06Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="sign" d="M8 1.75a6.25 6.25 0 1 0 0 12.5 6.25 6.25 0 0 0 0-12.5ZM3.7 3.7l8.6 8.6" />
        </>
      )}
    </Icon>
  )
}

export { BanIcon }
