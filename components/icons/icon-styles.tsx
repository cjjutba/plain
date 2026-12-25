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
const FILLED: ReadonlySet<IconVariant> = new Set(["solid", "tonal", "glass"])

/* What a shape clears around it when it lies over another. */
const CLEAR = 1

/* The one colour of the accent style. Set --icon-accent for another one. It is the accent of Plain, or the colour of the icon where there is none. */
const ACCENT = "var(--icon-accent, var(--brand, currentColor))"

/*
 * The cradle of the mark: the lower part of a body, under a bowed edge. It lies
 * at the same height in every icon, and gives the styles without lines a front
 * and a back.
 */
const BOW = "M-4 6C3 9.8 13 9.8 20 6"
const LOW = `${BOW}V20H-4Z`
const HIGH = `${BOW}V-4H-4Z`

/* The width of the lit edge of a glass pane. */
const EDGE = 0.6

type Paint = { shape: IconShape; colour?: string; width?: number; filled?: boolean; bare?: boolean }

function paintIcon(shapes: IconDrawing, variant: IconVariant, line: number, id: string): React.ReactNode {
  const drawing = FILLED.has(variant) ? shapes : shapes.filter((s) => !s.filled)
  const overlaps = drawing.some((s) => s.over)
  const hasBody = drawing.some((s) => s.as === "body")
  let keys = 0

  /* One path. A filled one keeps its line, so it reaches as far as the outline does. */
  const path = ({ shape, colour = "currentColor", width = line, filled, bare }: Paint) => {
    const dot = shape.as === "dot"
    const stroke = bare ? 0 : dot ? width - line : width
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

  const mask = (name: string, show: (shape: IconShape) => React.ReactNode, last?: React.ReactNode) => (
    <mask key={`${name}-mask`} id={`${id}-${name}`} maskUnits="userSpaceOnUse" {...AREA}>
      <g stroke="white">{drawing.map((shape) => [clear(shape), show(shape)])}{last}</g>
    </mask>
  )

  /*
   * Colour that shows where the shapes in a mask are white. It is one very thick
   * line, so it takes the stroke of the svg as any line does.
   */
  const colour = (name: string, props?: React.ComponentProps<"path">) => (
    <path key={keys++} d="M-4 8L20 8.01" strokeWidth={24} strokeLinecap="butt" mask={`url(#${id}-${name})`} {...props} />
  )

  const sheet = (name: string, show: (shape: IconShape) => React.ReactNode, props?: React.ComponentProps<"path">) => [
    mask(name, show),
    colour(name, props),
  ]

  const white = (shape: IconShape, width = line) => path({ shape, colour: "white", width, filled: shape.as === "body" })

  const clip = (name: string, d: string) => (
    <clipPath key={`${name}-clip`} id={`${id}-${name}`}>
      <path d={d} />
    </clipPath>
  )

  /* What stands in front in the styles with two tones: the details on a body, and the stone. */
  const inFront = (shape: IconShape) => shape.cut || shape.stone
  const isBack = (shape: IconShape) => !inFront(shape)

  const outline = () =>
    overlaps ? sheet("line", (shape) => path({ shape, colour: "white" })) : drawing.map((shape) => path({ shape }))

  const isBody = (shape: IconShape) => isBack(shape) && shape.as === "body"

  /* The lines and dots behind the front, up to the body they touch. They are too thin to be split by the cradle, so they have one tone. */
  const thin = () => {
    if (!drawing.some((shape) => isBack(shape) && !isBody(shape))) return null
    const bodies = drawing.filter((shape) => shape.as === "body").map((shape) => path({ shape, colour: "black", filled: true }))
    return [mask("thin", (shape) => isBack(shape) && !isBody(shape) && white(shape), bodies), colour("thin", { opacity: 0.5 })]
  }

  switch (variant) {
    case "solid":
      /* Only lines: there is nothing to fill, so they get heavier. */
      if (!hasBody) return drawing.map((shape) => path({ shape, width: line + 0.75 }))
      return sheet("solid", (shape) => (shape.cut ? path({ shape, colour: "black" }) : white(shape)))

    case "duotone":
      /* The outline over a tint. An icon of lines keeps its stone dark and the rest steps back. */
      if (!hasBody)
        return [
          <g key="back" opacity={0.4}>
            {drawing.filter((shape) => !shape.stone).map((shape) => path({ shape }))}
          </g>,
          drawing.filter((shape) => shape.stone).map((shape) => path({ shape })),
        ]
      return [sheet("tint", (shape) => shape.as === "body" && path({ shape, colour: "white", filled: true, bare: true }), { opacity: 0.22 }), outline()]

    case "tonal":
      /* No lines around anything. The back of a body is light, its cradle is darker, and what is in front is at full strength. */
      if (!hasBody)
        return [
          sheet("body", (shape) => isBack(shape) && white(shape, line + 0.5), { opacity: 0.35 }),
          sheet("front", (shape) => inFront(shape) && white(shape, line + 0.5)),
        ]
      return [
        sheet("body", (shape) => isBody(shape) && white(shape), { opacity: 0.26 }),
        clip("low", LOW),
        colour("body", { opacity: 0.3, clipPath: `url(#${id}-low)` }),
        thin(),
        sheet("front", (shape) => inFront(shape) && white(shape)),
      ]

    case "glass":
      /*
       * The cradle is a clear pane with a lit edge, in front of a darker back. The
       * details stand on both.
       */
      return [
        <defs key="light">
          <linearGradient id={`${id}-shade`} gradientUnits="userSpaceOnUse" x1={3} y1={1} x2={9} y2={11}>
            <stop stopColor="currentColor" stopOpacity={0.62} />
            <stop offset={1} stopColor="currentColor" stopOpacity={0.3} />
          </linearGradient>
          <linearGradient id={`${id}-edge`} gradientUnits="userSpaceOnUse" x1={2} y1={7} x2={13} y2={15}>
            <stop stopColor="currentColor" stopOpacity={0.75} />
            <stop offset={0.6} stopColor="currentColor" stopOpacity={0.22} />
            <stop offset={1} stopColor="currentColor" stopOpacity={0.5} />
          </linearGradient>
        </defs>,
        hasBody
          ? [
              mask("body", (shape) => isBody(shape) && white(shape)),
              clip("high", HIGH),
              clip("low", LOW),
              colour("body", { stroke: `url(#${id}-shade)`, clipPath: `url(#${id}-high)` }),
              colour("body", { opacity: 0.14, clipPath: `url(#${id}-low)` }),
              sheet("rim", (shape) => isBody(shape) && path({ shape, colour: "white", width: EDGE }), {
                stroke: `url(#${id}-edge)`,
                clipPath: `url(#${id}-low)`,
              }),
              colour("body", { d: BOW, stroke: `url(#${id}-edge)`, strokeWidth: EDGE }),
              thin(),
            ]
          : sheet("body", (shape) => isBack(shape) && white(shape), { stroke: `url(#${id}-shade)` }),
        sheet("front", (shape) => inFront(shape) && white(shape)),
      ]

    case "accent":
      /* The outline, with its stone in the one colour. */
      if (overlaps)
        return [
          sheet("line", (shape) => !shape.stone && path({ shape, colour: "white" })),
          sheet("stone", (shape) => shape.stone && path({ shape, colour: "white" }), { stroke: ACCENT }),
        ]
      return drawing.map((shape) => path({ shape, colour: shape.stone ? ACCENT : undefined }))

    default:
      return outline()
  }
}

export { paintIcon }
