import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mail", as: "body", d: "M4.25 3H8.4c.1 2.6 1.6 4.25 4.1 4.6.8.1 1.4.1 2-.1v3.25c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-5C1.5 3.9 2.4 3 4.25 3Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2 5.25l4.6 3.5c.95.7 1.85.7 2.8 0l.7-.55", cut: true },
  { part: "mark", as: "body", d: "M12.25 2.55C12.47 2.1 12.88 1.83 13.33 1.83C14.05 1.83 14.59 2.41 14.59 3.18C14.59 4.26 13.76 5.16 12.57 5.92C12.47 5.99 12.36 6.02 12.25 6.02C12.14 6.02 12.03 5.99 11.93 5.92C10.74 5.16 9.91 4.26 9.91 3.18C9.91 2.41 10.45 1.83 11.17 1.83C11.62 1.83 12.03 2.1 12.25 2.55Z", stone: true },
]

/* It comes with love. */
const motion: IconMotion = {
  mail: settle(0.3),
  flap: settle(0.3),
  mark: beat("12.25px 3.9px"),
}

function MailHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailHeartIcon }
