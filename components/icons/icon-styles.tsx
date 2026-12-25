import type * as React from "react"

import type { IconDrawing, IconShape, IconVariant } from "@/components/icons/icon"

/*
 * How one drawing is painted in each style. An icon says what its shapes are,
 * and this decides where there is a line, a fill or a hole, so every style of
 * every icon follows the same rules and moves the same way.
 *
 * A hole is a mask and not the colour of the page, so it works on any
 * background and moves with its part. A mask also keeps a see-through text
 * colour even where a line and a fill meet.
 */

/* Wider than the grid, for a part that leaves it while it moves. */
const AREA = { x: -4, y: -4, width: 24, height: 24 }

/* The styles without an outline. */
const FILLED: ReadonlySet<IconVariant> = new Set(["solid"])

/* What a shape clears around it when it lies over another. */
const CLEAR = 1

type Paint = { shape: IconShape; colour?: string; width?: number; filled?: boolean }

function paintIcon(shapes: IconDrawing, variant: IconVariant, line: number, id: string): React.ReactNode {
  const drawing = FILLED.has(variant) ? shapes : shapes.filter((s) => !s.filled)
  const overlaps = drawing.some((s) => s.over)
  const hasBody = drawing.some((s) => s.as === "body")
  let keys = 0

  /* One path. A filled one keeps its line, so it reaches as far as the outline does. */
  const path = ({ shape, colour = "currentColor", width = line, filled }: Paint) => {
    const dot = shape.as === "dot"
    const stroke = dot ? width - line : width
    return (
      <path
        key={keys++}
        data-part={shape.part}
        d={shape.d}
        fill={dot || filled ? colour : undefined}
        stroke={stroke > 0 ? (colour === "currentColor" ? undefined : colour) : "none"}
        strokeWidth={stroke > 0 && stroke !== line ? stroke : undefined}
      />
    )
  }

  const clear = (shape: IconShape) => shape.over && path({ shape, colour: "black", width: line + 2 * CLEAR, filled: shape.as === "body" })

  /*
   * A sheet of colour that shows where the shapes in its mask are white. It is
   * one very thick line, so it takes the stroke of the svg as any line does.
   */
  const sheet = (shapes: React.ReactNode, name: string) => (
    <g key={name}>
      <mask id={`${id}-${name}`} maskUnits="userSpaceOnUse" {...AREA}>
        <g stroke="white">{shapes}</g>
      </mask>
      <path d="M-4 8L20 8.01" strokeWidth={24} strokeLinecap="butt" mask={`url(#${id}-${name})`} />
    </g>
  )

  switch (variant) {
    case "solid":
      /* Only lines: there is nothing to fill, so they get heavier. */
      if (!hasBody) return drawing.map((shape) => path({ shape, width: line + 0.75 }))
      return sheet(
        drawing.map((shape) => [clear(shape), path({ shape, colour: shape.cut ? "black" : "white", filled: shape.as === "body" })]),
        "solid",
      )
    default:
      if (!overlaps) return drawing.map((shape) => path({ shape }))
      return sheet(
        drawing.map((shape) => [clear(shape), path({ shape, colour: "white" })]),
        "line",
      )
  }
}

export { paintIcon }
