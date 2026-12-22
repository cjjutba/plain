import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Slider } from "@/components/ui/slider";

describe("Slider", () => {
  it("names the one thumb, which is what a screen reader lands on", () => {
    render(
      <>
        <Slider defaultValue={[60]} aria-label="Volume" />
        <span id="opacity">Opacity</span>
        <Slider defaultValue={[40]} aria-labelledby="opacity" />
      </>,
    );
    expect(screen.getByRole("slider", { name: "Volume" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Opacity" })).toBeTruthy();
    expect(document.querySelectorAll('[data-slot="slider"][aria-label]')).toHaveLength(0);
  });

  it("names a range as a group and each thumb on its own", () => {
    render(<Slider defaultValue={[20, 80]} aria-label="Price" thumbLabels={["From", "To"]} />);
    expect(screen.getByRole("group", { name: "Price" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "From" }).getAttribute("aria-valuenow")).toBe("20");
    expect(screen.getByRole("slider", { name: "To" }).getAttribute("aria-valuenow")).toBe("80");
  });

  it("calls the thumbs Minimum and Maximum without names", () => {
    render(<Slider defaultValue={[20, 80]} aria-label="Price" />);
    expect(screen.getByRole("slider", { name: "Minimum" })).toBeTruthy();
    expect(screen.getByRole("slider", { name: "Maximum" })).toBeTruthy();
  });

  it("says a value in the words it is given", () => {
    render(<Slider defaultValue={[500]} max={1000} aria-label="Budget" getValueText={(value) => `$${value}`} />);
    expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe("$500");
  });
});
