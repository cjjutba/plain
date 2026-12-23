import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

describe("pagination", () => {
  it("renders a router link inside Previous and Next", () => {
    render(
      <>
        <PaginationPrevious asChild>
          <a href="/1">Back</a>
        </PaginationPrevious>
        <PaginationNext asChild>
          <a href="/3">Next</a>
        </PaginationNext>
      </>,
    );
    const back = screen.getByRole("link", { name: "Back" });
    expect(back.getAttribute("href")).toBe("/1");
    expect(back.querySelector("svg")).not.toBeNull();
    expect(back.querySelector("a")).toBeNull();
    expect(screen.getByRole("link", { name: "Next" }).getAttribute("href")).toBe("/3");
  });

  it("goes nowhere when disabled, by click or by Enter", async () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(<PaginationNext href="#next" disabled onClick={onClick} />);
    const link = screen.getByRole("link", { name: "Next" });
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.hasAttribute("href")).toBe(false);
    await userEvent.tab();
    expect(document.activeElement).toBe(link);
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("counts aria-disabled as disabled", () => {
    render(<PaginationPrevious href="#0" aria-disabled />);
    expect(screen.getByRole("link", { name: "Previous" }).hasAttribute("href")).toBe(false);
  });

  it("drops a disabled router link and keeps its words", () => {
    render(
      <>
        <PaginationPrevious asChild disabled>
          <a href="/0">Newer</a>
        </PaginationPrevious>
        <PaginationLink asChild disabled>
          <a href="/9">9</a>
        </PaginationLink>
      </>,
    );
    expect(screen.getByRole("link", { name: "Newer" }).hasAttribute("href")).toBe(false);
    expect(screen.getByRole("link", { name: "9" }).hasAttribute("href")).toBe(false);
    expect(document.querySelector("[href]")).toBeNull();
  });
});
