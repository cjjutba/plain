/*
 * Small drawings for the library: the same app from far to near. A product is a
 * set of pages, a screen is one of them, a block is a part of it, a component is
 * a piece of that, and an icon is the smallest. Lines in grey, one thing in the
 * accent, which moves a little when its tile is pointed at. Drawn on the server.
 */
const MOVE = "transition-[translate,rotate,scale,opacity] duration-(--motion-slow) ease-plain [transform-box:fill-box] motion-reduce:transition-none";
const PAPER = "fill-surface stroke-ink-3/55";
const TEXT = "fill-ink-3/45";

function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 92 64" aria-hidden className="block h-16 w-23 shrink-0 overflow-visible in-data-phone:h-11 in-data-phone:w-[63px]">
      {children}
    </svg>
  );
}

export const ProductsArt = () => (
  <Art>
    <rect x="25.5" y="9.5" width="42" height="34" rx="5" className={`${PAPER} ${MOVE} origin-bottom group-hover/tile:-translate-y-0.5 group-hover/tile:rotate-[8deg] group-focus-visible/tile:rotate-[8deg]`} />
    <rect x="20.5" y="14.5" width="52" height="38" rx="5" className={`${PAPER} ${MOVE} origin-bottom group-hover/tile:-translate-y-px group-hover/tile:rotate-[4deg] group-focus-visible/tile:rotate-[4deg]`} />
    <rect x="14.5" y="19.5" width="63" height="40" rx="5" className={PAPER} />
    <path d="M30.5 20v39" className="stroke-ink-3/45" />
    <circle cx="22.5" cy="27.5" r="2.5" className="fill-brand" />
    <path d="M19 35h7M19 40h7M19 45h5" strokeWidth="2" strokeLinecap="round" className="stroke-ink-3/45" />
    <rect x="36" y="25" width="16" height="3" rx="1.5" className={TEXT} />
    <rect x="36.5" y="33.5" width="16" height="19" rx="3" className="fill-none stroke-ink-3/45" />
    <rect x="56.5" y="33.5" width="16" height="19" rx="3" className="fill-none stroke-ink-3/45" />
  </Art>
);

export const ScreensArt = () => (
  <Art>
    <rect x="12.5" y="8.5" width="67" height="51" rx="6" className={PAPER} />
    <rect x="20" y="16" width="20" height="3.5" rx="1.75" className={TEXT} />
    <circle cx="70" cy="17.75" r="3" className={TEXT} />
    <path d="M20 51.5h52" className="stroke-ink-3/45" />
    {[
      [22, 12],
      [31, 18],
      [40, 9],
      [49, 22],
      [58, 15],
      [67, 19],
    ].map(([x, h], n) => (
      <rect key={x} x={x} y={51 - h} width="5" height={h} rx="1.5" className={n === 3 ? `fill-brand ${MOVE} origin-bottom group-hover/tile:scale-y-125 group-focus-visible/tile:scale-y-125` : TEXT} />
    ))}
  </Art>
);

export const BlocksArt = () => (
  <Art>
    <rect x="16.5" y="12.5" width="59" height="43" rx="7" className={PAPER} />
    {[22, 34, 46].map((y, n) => (
      <g key={y} className={n === 1 ? `${MOVE} group-hover/tile:translate-x-1 group-focus-visible/tile:translate-x-1` : undefined}>
        <circle cx="26" cy={y} r="3.5" className={n === 1 ? "fill-brand" : TEXT} />
        <rect x="34" y={y - 1.75} width={[24, 30, 18][n]} height="3.5" rx="1.75" className={TEXT} />
      </g>
    ))}
  </Art>
);

export const ComponentsArt = () => (
  <Art>
    <rect x="15.5" y="12.5" width="61" height="18" rx="9" className={PAPER} />
    <rect x="32" y="19.75" width="28" height="3.5" rx="1.75" className={TEXT} />
    <rect x="15" y="38" width="31" height="18" rx="9" className="fill-brand" />
    <circle cx="37" cy="47" r="6.5" className={`fill-brand-ink ${MOVE} group-hover/tile:-translate-x-[13px] group-focus-visible/tile:-translate-x-[13px]`} />
    <circle cx="67.5" cy="47" r="8.5" className={PAPER} />
    <path d="m64 47.2 2.4 2.4 4.6-5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="stroke-ink-3" />
  </Art>
);

export const IconsArt = () => (
  <Art>
    <g className={`${MOVE} origin-top group-hover/tile:rotate-[10deg] group-focus-visible/tile:rotate-[10deg]`}>
      <path d="M46 12.5a13 13 0 0 1 13 13v7.2c0 2.3.8 4.5 2.300 6.300l1.700 2.100c1 1.300.1 3.200-1.500 3.200h-31c-1.600 0-2.500-1.900-1.500-3.200l1.700-2.100a10 10 0 0 0 2.300-6.300v-7.200a13 13 0 0 1 13-13Z" strokeWidth="1.5" strokeLinejoin="round" className="fill-surface stroke-ink-3" />
      <path d="M41 49.500a5 5 0 0 0 10 0" fill="none" strokeWidth="1.5" strokeLinecap="round" className="stroke-ink-3" />
      <circle cx="57" cy="17" r="5.500" className="fill-brand" />
    </g>
  </Art>
);
