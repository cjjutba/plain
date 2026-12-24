import { EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The slice is pulled out and springs back. */
const motion: IconMotion = {
  slice: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(1.1px, -1.1px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
  pie: {
    frames: [
      { transform: "translate(0px, 0px)", easing: EASE_OUT },
      { transform: "translate(-0.5px, 0.5px)", offset: 0.34, easing: SPRING },
      { transform: "translate(0px, 0px)" },
    ],
  },
}

function PieChartIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="pie" d="M6.6 2.6a.75.75 0 0 1 .9.73V7.5a1 1 0 0 0 1 1h4.17a.75.75 0 0 1 .73.9A6.15 6.15 0 1 1 6.6 2.6Z" {...SOLID} />
          <path data-part="slice" d="M9 1.95c0-.5.42-.88.9-.8a6.1 6.1 0 0 1 4.95 4.95.8.8 0 0 1-.8.9H10a1 1 0 0 1-1-1Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="pie" d="M13 10.25A5.7 5.7 0 1 1 5.75 3" />
          <path data-part="slice" d="M9 1.9V6a1 1 0 0 0 1 1h4.1A5.6 5.6 0 0 0 9 1.9Z" />
        </>
      )}
    </Icon>
  )
}

export { PieChartIcon }
