import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { DataGrid, type GridColumn } from "@/components/ui/data-grid";

type Post = { id: string; title: string; author: string };

test("the button in a cell is told whether the value still waits to be saved, as the cell is", () => {
  const onPress = vi.fn();
  const columns: GridColumn<Post>[] = [
    { id: "title", type: "text", action: { label: "Open the title", onPress } },
    { id: "author", type: "text", action: { label: "Open the author", onPress } },
  ];
  render(<DataGrid aria-label="Posts" columns={columns} rows={[{ id: "1", title: "Old", author: "u1" }]} rowId={(post) => post.id} changes={{ 1: { title: "New" } }} />);
  fireEvent.click(screen.getByRole("button", { name: "Open the title" }));
  expect(onPress).toHaveBeenLastCalledWith(expect.objectContaining({ value: "New", original: "Old", pending: true }));
  fireEvent.click(screen.getByRole("button", { name: "Open the author" }));
  expect(onPress).toHaveBeenLastCalledWith(expect.objectContaining({ value: "u1", original: "u1", pending: false }));
});
