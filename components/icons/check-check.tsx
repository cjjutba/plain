import { Icon, type IconMotion, type IconProps } from "@/components/icons/icon"

/* Both ticks are wiped and drawn again, the second a beat after the first. */
const motion: IconMotion = {
  first: { draw: 13, duration: 420 },
  second: { draw: 10, delay: 110, duration: 420 },
}

function CheckCheckIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="first" d="M1.25 8.75 4 11.5 9.75 4.75" strokeWidth={2} />
          <path data-part="second" d="M8.2 11.3l.2.2 6.35-6.75" strokeWidth={2} />
        </>
      ) : (
        <>
          <path data-part="first" d="M1.25 8.75 4 11.5 9.75 4.75" />
          <path data-part="second" d="M8 11.1l.4.4 6.35-6.75" />
        </>
      )}
    </Icon>
  )
}

export { CheckCheckIcon }
