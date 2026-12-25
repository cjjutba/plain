import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { ApricotTableScreen } from "@/components/screens/apricot-table-screen";
import { VioletAnalyticsScreen, type ReportFilter } from "@/components/screens/violet-analytics-screen";
import { TooltipProvider } from "@/components/ui/tooltip";

/* "12,50" and "12.50" are the same number. */

test.each(["12,50", "12.50", "$12,50"])("a table filter given %s leaves the rows above it", (value) => {
  render(
    <ApricotTableScreen
      tables={[
        {
          id: "t",
          name: "Pots",
          fields: [{ id: "name", name: "Name", type: "text" }, { id: "price", name: "Price", type: "currency" }],
          records: [12, 13].map((price) => ({ id: `r${price}`, values: { name: `Pot ${price}`, price } })),
          views: [{ id: "v", name: "All", kind: "grid", filters: [{ id: "f", field: "price", is: "more", value }] }],
        },
      ]}
    />,
    { wrapper: TooltipProvider },
  );
  expect(screen.queryByText("Pot 13")).not.toBeNull();
  expect(screen.queryByText("Pot 12")).toBeNull();
});

const step = { id: "s", event: "Paid" };
function total(filter: Omit<ReportFilter, "id" | "property">) {
  render(
    <VioletAnalyticsScreen
      now="2026-12-24T10:00:00"
      defaultPage={{ at: "report", id: "r" }}
      properties={[{ name: "price", label: "Price", type: "number" }]}
      users={[{ id: "u", name: "Ada" }]}
      events={[10, 12.5, 14, 2000].map((price) => ({ id: `e${price}`, name: "Paid", time: "2026-12-23T09:00:00", user: "u", props: { price } }))}
      defaultReports={[
        {
          id: "r",
          name: "Sales",
          kind: "insights",
          metrics: [{ id: "a", events: [step], measure: "total" }],
          funnel: { steps: [], within: 14, unit: "day" },
          retention: { first: step, then: step, unit: "day" },
          filters: [{ id: "f", property: "price", ...filter }],
          breakdown: [],
          range: { last: "7d" },
          unit: "day",
          chart: "metric",
        },
      ]}
    />,
    { wrapper: TooltipProvider },
  );
}

test.each<[ReportFilter["test"], string[], number]>([
  ["more", ["12,50"], 2],
  ["less", ["12,50"], 1],
  ["between", ["12,50", "14"], 2],
  ["between", ["10", "1.250,00"], 3],
  ["more", ["1,250"], 1],
])("an analytics filter %s %j counts %i", (test, values, counted) => {
  total({ test, values });
  fireEvent.blur(document.body);
  expect(document.querySelector("main")!.textContent).toMatch(new RegExp(`Total[^\\d]*${counted}(?!\\d)`));
});
