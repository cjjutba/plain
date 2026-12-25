import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cells", as: "body", d: "M2.5 1.5h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "cells", as: "body", d: "M7.25 6.25h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "cells", as: "body", d: "M12 1.5h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "cells", as: "body", d: "M2.5 11h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "cells", as: "body", d: "M7.25 11h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "cells", as: "body", d: "M12 6.25h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", low: true },
  { part: "mark", as: "body", d: "M7.25 1.5h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", stone: true },
  { part: "mark", as: "body", d: "M2.5 6.25h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", stone: true },
  { part: "mark", as: "body", d: "M12 11h1.5c.62 0 1 .38 1 1v1.5c0 .62-.38 1-1 1h-1.5c-.62 0-1-.38-1-1v-1.5c0-.62 .38-1 1-1Z", stone: true },
]

/* The cells light up. */
const motion: IconMotion = {
  cells: settle(0.4),
  mark: blink("8px 8px"),
}

function HeatmapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeatmapIcon }
