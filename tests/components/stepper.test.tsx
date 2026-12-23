import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { Stepper, StepperItem } from "@/components/ui/stepper";

it("says a finished step in the words it is given", () => {
  render(
    <Stepper value={1} doneLabel="listo">
      <StepperItem title="Cuenta" />
      <StepperItem title="Equipo" />
    </Stepper>,
  );
  expect(screen.getAllByRole("listitem")[0].textContent).toContain("Cuenta (listo)");
});
