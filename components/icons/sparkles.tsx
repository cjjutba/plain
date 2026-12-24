import { EASE_IN, EASE_OUT, Icon, SOLID, SPRING, type IconMotion, type IconProps } from "@/components/icons/icon"

/* The big star dips as the small one goes out, then the small one spins back on. */
const motion: IconMotion = {
  big: {
    origin: "6.5px 9.25px",
    frames: [
      { transform: "scale(1) rotate(0deg)", easing: EASE_OUT },
      { transform: "scale(0.8) rotate(-12deg)", offset: 0.34, easing: SPRING },
      { transform: "scale(1) rotate(0deg)" },
    ],
  },
  small: {
    origin: "12.75px 3.5px",
    frames: [
      { transform: "scale(1) rotate(0deg)", easing: EASE_IN },
      { transform: "scale(0) rotate(-90deg)", offset: 0.3 },
      { transform: "scale(0) rotate(-90deg)", offset: 0.4, easing: SPRING },
      { transform: "scale(1) rotate(0deg)" },
    ],
  },
}

function SparklesIcon({ variant = "outline", ...props }: IconProps) {
  return (
    <Icon motion={motion} {...props}>
      {variant === "solid" ? (
        <>
          <path data-part="big" d="M6 4.23Q6.5 3.25 7 4.23L7.93 6.07Q8.52 7.23 9.68 7.82L11.52 8.75Q12.5 9.25 11.52 9.75L9.68 10.68Q8.52 11.27 7.93 12.43L7 14.27Q6.5 15.25 6 14.27L5.07 12.43Q4.48 11.27 3.32 10.68L1.48 9.75Q0.5 9.25 1.48 8.75L3.32 7.82Q4.48 7.23 5.07 6.07Z" {...SOLID} />
          <path data-part="small" d="M12.44 1.59Q12.75 0.75 13.06 1.59L13.28 2.19Q13.49 2.76 14.06 2.97L14.66 3.19Q15.5 3.5 14.66 3.81L14.06 4.03Q13.49 4.24 13.28 4.81L13.06 5.41Q12.75 6.25 12.44 5.41L12.22 4.81Q12.01 4.24 11.44 4.03L10.84 3.81Q10 3.5 10.84 3.19L11.44 2.97Q12.01 2.76 12.22 2.19Z" {...SOLID} />
        </>
      ) : (
        <>
          <path data-part="big" d="M6.5 4.5L7.53 6.76Q7.98 7.77 8.99 8.22L11.25 9.25L8.99 10.28Q7.98 10.73 7.53 11.74L6.5 14L5.47 11.74Q5.02 10.73 4.01 10.28L1.75 9.25L4.01 8.22Q5.02 7.77 5.47 6.76Z" />
          <path data-part="small" d="M12.44 1.59Q12.75 0.75 13.06 1.59L13.28 2.19Q13.49 2.76 14.06 2.97L14.66 3.19Q15.5 3.5 14.66 3.81L14.06 4.03Q13.49 4.24 13.28 4.81L13.06 5.41Q12.75 6.25 12.44 5.41L12.22 4.81Q12.01 4.24 11.44 4.03L10.84 3.81Q10 3.5 10.84 3.19L11.44 2.97Q12.01 2.76 12.22 2.19Z" {...SOLID} />
        </>
      )}
    </Icon>
  )
}

export { SparklesIcon }
