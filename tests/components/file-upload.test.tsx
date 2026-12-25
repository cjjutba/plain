import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FileUpload } from "@/components/ui/file-upload";

const pdf = new File(["x"], "cv.pdf", { type: "application/pdf" });
const png = new File(["x"], "face.png", { type: "image/png" });
const exe = new File(["x"], "setup.exe", { type: "application/x-msdownload" });

const picker = () => document.querySelector<HTMLInputElement>('input[type="file"]:not([hidden])')!;
const holder = () => document.querySelector<HTMLInputElement>('input[type="file"][hidden]')!;
const drop = (...files: File[]) =>
  fireEvent.drop(document.querySelector('[data-slot="file-upload-drop"]')!, { dataTransfer: { files } });
const listed = () => [...document.querySelectorAll('[data-slot="file-upload-list"] li')].map((row) => row.textContent);

/* jsdom has no DataTransfer and only takes its own FileList, so both are plain arrays here. */
const files = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "files")!;
beforeEach(() => {
  vi.stubGlobal(
    "DataTransfer",
    class {
      files: File[] = [];
      items = { add: (file: File) => this.files.push(file) };
    },
  );
  const held = new WeakMap<HTMLInputElement, unknown>();
  Object.defineProperty(HTMLInputElement.prototype, "files", {
    configurable: true,
    get(this: HTMLInputElement) {
      return held.get(this) ?? files.get!.call(this);
    },
    set(this: HTMLInputElement, next: unknown) {
      held.set(this, next);
    },
  });
});
afterEach(() => {
  Object.defineProperty(HTMLInputElement.prototype, "files", files);
  vi.stubGlobal("DataTransfer", undefined);
});

describe("FileUpload", () => {
  it("holds the listed files in the named input and stops blocking the form", async () => {
    render(
      <form>
        <FileUpload name="cv" required multiple />
      </form>,
    );
    const form = document.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);
    await userEvent.upload(picker(), pdf);
    drop(png);
    expect(holder().name).toBe("cv");
    expect(picker().name).toBe("");
    expect(holder().files).toEqual([pdf, png]);
    expect(form.checkValidity()).toBe(true);
    await userEvent.click(screen.getByRole("button", { name: "Remove cv.pdf" }));
    expect(holder().files).toEqual([png]);
  });

  it("goes back to where it started when the form resets", async () => {
    render(
      <form>
        <FileUpload name="cv" />
      </form>,
    );
    drop(pdf);
    await act(async () => {
      fireEvent.reset(document.querySelector("form")!);
      await new Promise((done) => setTimeout(done));
    });
    expect(listed()).toEqual([]);
    expect(holder().files).toEqual([]);
  });

  it("checks accept on a drop and gives each file its reason", () => {
    const onValueChange = vi.fn();
    const big = new File(["x".repeat(20)], "big.png", { type: "image/png" });
    render(<FileUpload accept="image/*,.pdf" maxSize={10} onValueChange={onValueChange} />);
    drop(exe, big, pdf, png);
    expect(onValueChange).toHaveBeenCalledWith([pdf]);
    const said = screen.getByRole("alert").textContent;
    expect(said).toContain("setup.exe is not one of the accepted file types.");
    expect(said).toContain("big.png is over the 10 B limit.");
    expect(said).toContain("face.png was left out. Only one file fits here.");
  });

  it("follows value, so an app can empty it", () => {
    const { rerender } = render(<FileUpload value={[pdf]} />);
    expect(listed()).toHaveLength(1);
    rerender(<FileUpload value={[]} />);
    expect(listed()).toEqual([]);
  });

  it("moves focus to the next file after a removal, then to the drop area", async () => {
    render(<FileUpload multiple defaultValue={[pdf, png]} />);
    await userEvent.click(screen.getByRole("button", { name: "Remove cv.pdf" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remove face.png" }));
    await userEvent.keyboard("{Enter}");
    expect(document.activeElement).toBe(picker());
  });

  it("cannot be changed while disabled", async () => {
    const onValueChange = vi.fn();
    render(<FileUpload disabled value={[pdf]} onValueChange={onValueChange} />);
    drop(png);
    await userEvent.click(screen.getByRole("button", { name: "Remove cv.pdf" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("writes sizes in a unit people use", () => {
    const sized = (name: string, size: number) => Object.defineProperty(new File([], name), "size", { value: size });
    render(<FileUpload multiple defaultValue={[sized("a", 1024 * 1024 - 1), sized("b", 5 * 1024 ** 3), sized("c", 1536 * 1024), sized("d", 1500), sized("e", 1.26 * 1024 ** 2)]} />);
    expect(listed()).toEqual(["a1 MB", "b5 GB", "c1.5 MB", "d1 KB", "e1.3 MB"]);
  });

  it("does not make a number formatter for each file", () => {
    const made = vi.spyOn(Intl, "NumberFormat");
    try {
      render(<FileUpload multiple defaultValue={Array.from({ length: 50 }, (_, n) => new File(["x"], `${n}.png`))} />);
      expect(listed()).toHaveLength(50);
      expect(made).not.toHaveBeenCalled();
    } finally {
      made.mockRestore();
    }
  });
});
