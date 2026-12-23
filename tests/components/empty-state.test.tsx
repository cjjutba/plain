import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { EmptyState, EmptyStateTitle } from "@/components/ui/empty-state";

it("takes a heading of another level", () => {
  render(
    <EmptyState>
      <EmptyStateTitle asChild>
        <h2>No projects yet</h2>
      </EmptyStateTitle>
    </EmptyState>,
  );
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("No projects yet");
});
