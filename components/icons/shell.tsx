import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shell", as: "body", d: "M8 1.75C9.6 1.75 10.5 2.2 11.2 3C13.2 3.2 14.5 4.75 14.5 6.9C14.5 9.3 12.4 10.9 10.5 12L8 12L5.5 12C3.6 10.9 1.5 9.3 1.5 6.9C1.5 4.75 2.8 3.2 4.8 3C5.5 2.2 6.4 1.75 8 1.75Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M8 2v9.75M6.6 11.75C5 9.4 4.4 6.8 4.6 4M9.4 11.75c1.6-2.35 2.2-4.95 2-7.75", cut: true, stone: true },
  { part: "foot", as: "body", d: "M5.5 12h5l.65 1.25c.3.7 0 1.25-.75 1.25H5.6c-.75 0-1.05-.55-.75-1.25Z", low: true, joined: true },
]

/* It opens a crack. */
const motion: IconMotion = {
  shell: stretchY(1.06, "8px 12px"),
  lines: stretchY(1.06, "8px 12px"),
  foot: settle(0.3),
}

function ShellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShellIcon }
