import { Icon, SOLID, type IconMotion, type IconProps } from "@/components/icons/icon"

/* It drifts from side to side. */
const motion: IconMotion = {
  cloud: {
    frames: [
      { transform: "translateX(0px)" },
      { transform: "translateX(-1.1px)", offset: 0.28 },
      { transform: "translateX(0.8px)", offset: 0.6 },
      { transform: "translateX(-0.3px)", offset: 0.84 },
      { transform: "translateX(0px)" },
    ],
  },
}

function CloudIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="cloud" d="M4.45 13.25c-.91-.03-1.88-.4-2.5-.96-.62-.56-1.11-1.49-1.2-2.39-.08-.9.22-1.9.73-2.57.51-.67 1.09-1.02 1.81-1.27.31-.9.75-1.66 1.54-2.32.79-.66 1.92-1.11 3.02-1.14 1.09-.03 2.25.35 3.08.96.83.61 1.35 1.37 1.7 2.27.71.29 1.31.67 1.8 1.35.49.68.78 1.67.71 2.56-.07.89-.53 1.82-1.12 2.41-.59.59-1.58 1.02-2.47 1.11Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="cloud" d="M4.45 12.75a2.95 2.95 0 0 1-.55-5.85 4.2 4.2 0 0 1 8.15-.25 3.1 3.1 0 0 1-.5 6.1Z" />
        </>
      )}
    </Icon>
  )
}

export { CloudIcon }
