"use client";

import { useRef } from "react";

import { Icon, type IconHandle, type IconVariant } from "@/components/icons/icon";
import { Seg } from "@/components/site/look";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ICON_PIXELS, isIconStyle } from "@/lib/icons";

import type { Outline } from "./icon-outlines";
import { IconStyleSync, useIconStyle } from "./icon-style";
import { Stage, type StageAgent } from "./stage";

/** One style of the icon, and the code that shows it. */
export type IconStyleView = { id: IconVariant; label: string; usage: string; code: React.ReactNode };

/**
 * The preview of an icon page, in the frame of every other preview. The style
 * picked under the drawing goes for the sizes, the Code tab and what Copy takes.
 */
export function IconStage({ name, title, drawing, styles, agent }: { name: string; title: string; drawing: Outline; styles: IconStyleView[]; agent: Omit<StageAgent, "usage"> }) {
  const [style, setStyle] = useIconStyle();
  const view = styles.find((s) => s.id === style) ?? styles[0];
  const handle = useRef<IconHandle>(null);

  return (
    <>
      <IconStyleSync />
      <Stage
        name={name}
        flush
        code={view.code}
        agent={{ ...agent, usage: view.usage }}
        preview={
          <div className="flex min-w-0 flex-col">
            <button
              type="button"
              aria-label={`Play the ${title} icon`}
              onClick={() => handle.current?.play()}
              className="grid min-h-64 w-full flex-1 cursor-pointer place-items-center text-ink focus-ring-inset"
            >
              {/* A new style is a new drawing, so a motion that is running never carries over. */}
              <Icon key={view.id} ref={handle} {...drawing} variant={view.id} size={128} />
            </button>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line px-4 py-3.5">
              <ToggleGroup
                type="single"
                aria-label="Style"
                value={view.id}
                onValueChange={(v) => isIconStyle(v) && setStyle(v)}
                className="max-w-full overflow-x-auto [scrollbar-width:none]"
              >
                {styles.map((s) => (
                  <ToggleGroupItem key={s.id} value={s.id} className="shrink-0">
                    <Icon {...drawing} variant={s.id} play="none" />
                    {s.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <div className="flex items-center gap-5">
                <ul aria-label="Sizes" className="flex items-end gap-4">
                  {ICON_PIXELS.map((px) => (
                    <li key={px} className="grid justify-items-center gap-1.5">
                      <Icon {...drawing} variant={view.id} size={px} play="none" />
                      <span className="font-mono text-[11.5px] text-ink-2">{px}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" size="sm" onClick={() => handle.current?.play()}>
                  Play
                </Button>
              </div>
            </div>
          </div>
        }
      />
    </>
  );
}

/** Something for each style, such as its file. It shows the one for the style that is picked, here or at the preview. */
export function IconStyleViews({ views }: { views: { id: IconVariant; label: string; view: React.ReactNode }[] }) {
  const [style, setStyle] = useIconStyle();
  return (
    <>
      <div className="max-w-full overflow-x-auto [scrollbar-width:none]">
        <Seg label="Style of the file" value={style} onChange={setStyle} options={views.map((v) => ({ value: v.id, label: v.label }))} />
      </div>
      {views.find((v) => v.id === style)?.view}
    </>
  );
}
