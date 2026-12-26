import type * as React from "react"

import type { IconDrawing, IconShape, IconVariant } from "@/components/icons/icon"

/*
 * How one drawing is painted in each style. An icon says what its shapes are,
 * and this decides where there is a line, a fill, a shade or a hole, so every
 * style of every icon follows the same rules and moves the same way. A style
 * changes the paint and never the size: an icon has one outer edge and one line
 * thickness in all of them.
 *
 * A hole is a mask and not the colour of the page, so it works on any
 * background and moves with its part. A mask also keeps a see-through text
 * colour even where a line and a fill meet.
 */

/* Wider than the grid, for a part that leaves it while it moves. */
const AREA = { x: -4, y: -4, width: 24, height: 24 }

/* The styles that are drawn with lines. The others are filled. */
const LINED: ReadonlySet<IconVariant> = new Set(["outline", "duotone", "accent"])

/* What a part in front keeps clear around it in the filled styles. */
const GAP = 0.9

/* Where two colours meet, the one behind is trimmed at the line in front. A little under its full width, so no light shows between them. */
const TRIM = 0.9

/* How far the lit side of a body reaches over it. The rest is its shaded side. */
const LIGHT = "translate(-1.75 -1.75)"

/* The parts that step back in tonal. A line steps back less, because a faint line looks like a thinner one. */
const BACK = 0.32
const BACK_LINE = 0.5

/* The one colour of the accent style. Set --icon-accent for another one. It is the accent of Plain, or the colour of the icon where there is none. */
const ACCENT = "var(--icon-accent, var(--brand, currentColor))"

type Paint = { shape: IconShape; colour?: string; width?: number; filled?: boolean }

function paintIcon(shapes: IconDrawing, variant: IconVariant, line: number, id: string): React.ReactNode {
  const lines = LINED.has(variant)
  const drawing = shapes.filter((shape) => !(lines ? shape.filled : shape.lined))
  /* Shapes of one part are one path, so nothing is painted twice. Parts that are joined and move apart need a mask. */
  const overlaps = drawing.some((shape) => shape.over || (shape.joined && drawing.some((other) => other.part !== shape.part)))
  const hasBody = drawing.some((shape) => shape.as === "body")
  let keys = 0

  /* One path. A filled one keeps its line, so it reaches as far as the outline does. */
  const path = ({ shape, colour = "currentColor", width = line, filled }: Paint) => {
    const dot = shape.as === "dot"
    const stroke = dot ? width - line : width
    return (
      <path
        key={keys++}
        data-part={shape.part}
        d={(filled && !lines && shape.fill) || shape.d}
        fill={dot || filled ? colour : undefined}
        stroke={stroke > 0 ? (colour === "currentColor" ? undefined : colour) : "none"}
        strokeWidth={stroke > 0 && stroke !== line ? stroke : undefined}
      />
    )
  }

  /*
   * In the line styles a joined shape also trims a line that comes after it, because a detail on a body runs into its edge
   * as well. So between two shapes that are over the rest, the joined ones go last.
   */
  const layers = !lines ? drawing : drawing.reduce<IconShape[][]>((all, shape) => (shape.over ? [...all, [shape], []] : [...all.slice(0, -1), [...all.at(-1)!, shape]]), [[]])
    .flatMap((group) => [...group.filter((shape) => !shape.joined), ...group.filter((shape) => shape.joined)])

  /* In the line styles a body in front hides what is behind it. Anything else in front keeps a gap. */
  const clear = (shape: IconShape) => {
    if (shape.joined && !shape.over) return path({ shape, colour: "black", filled: !lines && shape.as === "body", width: line * TRIM })
    if (!shape.over) return null
    const filled = shape.as === "body"
    return path({ shape, colour: "black", filled, width: lines && filled ? line * 0.8 : line + 2 * GAP })
  }

  const mask = (name: string, show: (shape: IconShape) => React.ReactNode) => (
    <mask key={`${name}-mask`} id={`${id}-${name}`} maskUnits="userSpaceOnUse" {...AREA}>
      <g stroke="white">{layers.map((shape) => {
        const shown = show(shape)
        /* A joined shape in the same colour as what it joins becomes one with it, with no seam. */
        return [(shape.over || !shown) && clear(shape), shown]
      })}</g>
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

  const inside = (shape: IconShape, colour: string) => path({ shape: shape.fill ? { ...shape, d: shape.fill } : shape, colour, filled: true, width: 0 })
  const full = (shape: IconShape, colour = "white") =>
    path({ shape, colour, filled: shape.as === "body" })

  /* Shapes that move together, as one path. */
  const merged = (list: IconShape[], colour?: string) => {
    const lines = new Map<string | undefined, IconShape>()
    for (const shape of list) {
      const key = shape.as === "dot" ? `dot-${shape.part}` : shape.part
      const before = lines.get(key)
      lines.set(key, before ? { ...before, d: before.d + shape.d } : shape)
    }
    return [...lines.values()].map((shape) => path({ shape, colour }))
  }

  const outline = () => (overlaps ? sheet("line", (shape) => path({ shape, colour: "white" })) : merged(drawing))

  /* The side of a body that is turned away from the light. A closed detail on a body is all shade. */
  const shade = (shape: IconShape) =>
    shape.as === "body" && [
      inside(shape, "white"),
      !shape.cut && (
        <g key={keys++} transform={LIGHT}>
          {inside(shape, "black")}
        </g>
      ),
    ]

  /*
   * The tint of duotone, from back to front. It stops at every line, so a see-through colour is as strong on both sides of it.
   * What is in front paints over the lines behind it, because the outline doesn't show those.
   */
  const tint = (name: string, show: (shape: IconShape) => React.ReactNode, opacity: number) => {
    const groups = drawing.reduce<IconShape[][]>((all, shape) => (shape.over ? [...all, [shape]] : [...all.slice(0, -1), [...all.at(-1)!, shape]]), [[]])
    return [
      <mask key={`${name}-mask`} id={`${id}-${name}`} maskUnits="userSpaceOnUse" {...AREA}>
        <g stroke="white">
          {groups.map((group) => [
            group.map((shape) => [shape.over && clear(shape), show(shape)]),
            group.map((shape) => path({ shape, colour: "black", width: line * TRIM })),
          ])}
        </g>
      </mask>,
      colour(name, { opacity }),
    ]
  }

  /* The body a detail lies on. */
  const under = (shape: IconShape) =>
    drawing.slice(0, drawing.indexOf(shape)).findLast((other) => other.as === "body" && !other.cut)
  const isLow = (shape: IconShape) => shape.low || (!hasBody && !shape.stone)
  /* A detail is a hole in a body at full strength, and stands dark on one that steps back. */
  const isHole = (shape: IconShape) => {
    const body = shape.cut && under(shape)
    return shape.through || (body && !isLow(body))
  }

  switch (variant) {
    case "solid":
      return sheet("solid", (shape) => full(shape, shape.cut ? "black" : "white"))

    case "duotone":
      /* The outline over a tint with a shaded side. An icon of lines keeps its stone dark and the rest steps back. */
      if (!hasBody && (overlaps || drawing.some((shape) => shape.joined)))
        return [
          sheet("back", (shape) => !shape.stone && path({ shape, colour: "white" }), { opacity: BACK_LINE }),
          sheet("stone", (shape) => shape.stone && path({ shape, colour: "white" })),
        ]
      if (!hasBody)
        return [
          <g key="back" opacity={BACK_LINE}>
            {drawing.filter((shape) => !shape.stone).map((shape) => path({ shape }))}
          </g>,
          drawing.filter((shape) => shape.stone).map((shape) => path({ shape })),
        ]
      return [
        tint("tint", (shape) => shape.as === "body" && !shape.cut && inside(shape, "white"), 0.13),
        tint("shade", shade, 0.2),
        outline(),
      ]

    case "tonal":
      /* No lines around anything. What is low steps back, and the rest stands in front of it. */
      return [
        sheet("low", (shape) => (shape.through ? full(shape, "black") : isLow(shape) && !shape.cut && full(shape)), { opacity: hasBody ? BACK : BACK_LINE }),
        sheet("front", (shape) => (shape.cut || !isLow(shape)) && full(shape, isHole(shape) ? "black" : "white")),
      ]

    case "glass": {
      const deep = `url(#${id}-deep)`
      const light = (
        <defs key="light">
          <linearGradient id={`${id}-deep`} gradientUnits="userSpaceOnUse" x1={8} y1={1} x2={8} y2={15}>
            <stop stopColor="currentColor" stopOpacity={0.95} />
            <stop offset={1} stopColor="currentColor" stopOpacity={0.62} />
          </linearGradient>
          <linearGradient id={`${id}-tint`} gradientUnits="userSpaceOnUse" x1={8} y1={1} x2={8} y2={15}>
            <stop stopColor="currentColor" stopOpacity={0.12} />
            <stop offset={1} stopColor="currentColor" stopOpacity={0.26} />
          </linearGradient>
          <linearGradient id={`${id}-rim`} gradientUnits="userSpaceOnUse" x1={3} y1={2} x2={13} y2={14}>
            <stop stopColor="currentColor" stopOpacity={0.5} />
            <stop offset={0.55} stopColor="currentColor" stopOpacity={0.1} />
            <stop offset={1} stopColor="currentColor" stopOpacity={0.34} />
          </linearGradient>
          <filter id={`${id}-frost`} filterUnits="userSpaceOnUse" {...AREA}>
            <feGaussianBlur stdDeviation={1.1} />
          </filter>
          <filter id={`${id}-soft`} filterUnits="userSpaceOnUse" {...AREA}>
            <feGaussianBlur stdDeviation={0.7} />
          </filter>
        </defs>
      )
      if (!hasBody)
        return [
          light,
          sheet("low", (shape) => !shape.stone && full(shape), { opacity: BACK_LINE }),
          sheet("front", (shape) => shape.stone && full(shape), { stroke: deep }),
        ]

      /* The panes are the bodies in front, but not the stone if there is another. The rest is behind them, or lies on them. */
      const bodies = drawing.filter((shape) => shape.as === "body" && !shape.cut)
      const front = bodies.filter((shape) => !shape.low)
      const plain = front.filter((shape) => !shape.stone)
      const panes = [plain, front, bodies].find((list) => list.length)!
      const last = drawing.indexOf(panes[panes.length - 1])
      const isPane = (shape: IconShape) => panes.includes(shape)
      const isDetail = (shape: IconShape) =>
        !isPane(shape) && (shape.cut ? isPane(under(shape)!) : shape.over && drawing.indexOf(shape) > last)
      const isBehind = (shape: IconShape) => !isPane(shape) && !isDetail(shape)

      /* A mask of the panes alone, which the parts behind them never cut. */
      const paneMask = (name: string, show: (shape: IconShape) => React.ReactNode, first?: React.ReactNode) => (
        <mask key={`${name}-mask`} id={`${id}-${name}`} maskUnits="userSpaceOnUse" {...AREA}>
          <g stroke="white">{first}{panes.map(show)}</g>
        </mask>
      )
      const within = (name: string, ...inner: React.ReactNode[]) => (
        <g key={`${name}-${keys++}`} mask={`url(#${id}-${name})`}>
          {inner}
        </g>
      )
      const blurred = (filter: string, opacity: number, inner: React.ReactNode, transform?: string) => (
        <g key={keys++} filter={`url(#${id}-${filter})`} opacity={opacity} transform={transform}>
          {inner}
        </g>
      )

      return [
        light,
        /* A soft shadow under the panes, and none inside them. It is a real shadow, so it is black in dark mode too. */
        paneMask("around", (shape) => full(shape, "black"), <rect key="all" {...AREA} fill="white" stroke="none" />),
        within("around", blurred("soft", 0.16, panes.map((shape) => full(shape, "black")), "translate(0 0.9)")),
        <mask key="behind-mask" id={`${id}-behind`} maskUnits="userSpaceOnUse" {...AREA}>
          <g stroke="white">
            {drawing.filter(isBehind).map((shape) => full(shape, shape.cut ? "black" : "white"))}
            {panes.map((shape) => path({ shape, colour: "black", filled: true, width: line + (shape.over ? 0.7 : 0) }))}
          </g>
        </mask>,
        colour("behind", { stroke: deep }),
        /* The pane, with a thin lit line where the light catches the inside of its edge. */
        paneMask("clear", (shape) => [
          path({ shape, colour: "white", filled: true }),
          path({ shape, colour: "black", width: line * 1.7 }),
          path({ shape, colour: "white" }),
        ]),
        colour("clear", { stroke: `url(#${id}-tint)` }),
        paneMask("pane", (shape) => full(shape)),
        mask("shade", (shape) => isPane(shape) && shade(shape)),
        within(
          "pane",
          blurred("soft", 0.3, colour("shade")),
          /* What is behind a pane shows through it, out of focus. */
          blurred("frost", 0.5, drawing.filter((shape) => !isPane(shape)).map((shape) => full(shape, "currentColor"))),
          panes.map((shape) => path({ shape, colour: `url(#${id}-rim)` })),
        ),
        sheet("detail", (shape) => isDetail(shape) && full(shape), { stroke: deep }),
      ]
    }

    case "accent":
      /* The outline, with its stone in the one colour. */
      if (overlaps || drawing.some((shape) => shape.joined)) {
        const sheets = [
          sheet("stone", (shape) => shape.stone && path({ shape, colour: "white" }), { stroke: ACCENT }),
          sheet("line", (shape) => !shape.stone && path({ shape, colour: "white" })),
        ]
        /* The colour that is joined on top is painted last, so its line is whole. */
        return drawing.some((shape) => shape.stone && (shape.joined || shape.over)) ? sheets.reverse() : sheets
      }
      return [merged(drawing.filter((shape) => !shape.stone)), merged(drawing.filter((shape) => shape.stone), ACCENT)]

    default:
      return outline()
  }
}

export { paintIcon }
