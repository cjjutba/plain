"use client";

import { Board } from "@/components/blocks/board";
import { newId } from "@/lib/block-utils";
import { toast } from "@/components/ui/toast";

import { BOARD_CARDS, BOARD_COLUMNS } from "../samples/work";
import { later } from "./shared";

export default function BoardPreview() {
  return (
    <main className="flex h-dvh flex-col bg-page">
      <Board
        columns={BOARD_COLUMNS}
        defaultCards={BOARD_CARDS}
        onMove={() => later(300)}
        onAdd={async (column, title) => {
          await later(300);
          return { id: newId("card"), column, title };
        }}
        onOpen={() => toast("Open the card here")}
        className="min-h-0 flex-1 p-4 sm:p-6"
      />
    </main>
  );
}
