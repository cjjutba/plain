import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { type Member, TeamMembers } from "@/components/blocks/team-members";

const ANA: Member = { id: "a", name: "Ana Cruz", email: "ana@example.com", role: "owner" };
const BEN: Member = { id: "b", name: "Ben Lim", email: "ben@example.com", role: "member" };
const CY: Member = { id: "c", email: "cy@example.com", role: "viewer" };

async function choose(user: ReturnType<typeof userEvent.setup>, who: string, item: string) {
  await user.click(screen.getByRole("button", { name: `Actions for ${who}` }));
  await user.click(await screen.findByRole("menuitem", { name: item }));
}

test("with no data there is nobody, and late people show up", () => {
  const { rerender } = render(<TeamMembers />);
  expect(screen.queryByRole("list")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
  expect(document.body.textContent).toBe("MembersNobody is here yet.");
  rerender(<TeamMembers defaultMembers={[ANA, BEN]} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("someone who may only look gets a plain list", () => {
  render(<TeamMembers defaultMembers={[ANA, CY]} />);
  expect(screen.queryByRole("button", { name: /Invite|Actions/ })).toBeNull();
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.getByText("Owner")).toBeTruthy();
});

test("a person who was not removed stays, and the dialog says so", async () => {
  const user = userEvent.setup();
  const onRemove = vi.fn().mockRejectedValueOnce(new Error("500")).mockResolvedValueOnce({ error: "Ask an owner." }).mockResolvedValue(undefined);
  render(<TeamMembers defaultMembers={[ANA, BEN, CY]} onRemove={onRemove} />);
  await choose(user, "Ben Lim", "Remove member");
  const dialog = await screen.findByRole("alertdialog");
  await user.click(within(dialog).getByRole("button", { name: "Remove" }));
  expect((await within(dialog).findByRole("alert")).textContent).toContain("still has access");
  expect(screen.getByText("ben@example.com")).toBeTruthy();
  await user.click(within(dialog).getByRole("button", { name: "Remove" }));
  await within(dialog).findByText("Ask an owner.");
  await user.click(within(dialog).getByRole("button", { name: "Remove" }));
  await waitFor(() => expect(screen.queryByText("ben@example.com")).toBeNull());
  /* The row and its button are gone, so the next one has the focus. */
  await waitFor(() => expect(document.activeElement?.getAttribute("aria-label")).toBe("Actions for cy@example.com"));
});

test("a role that was not saved goes back", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={[ANA, BEN]} onRoleChange={async () => ({ error: "Only an owner can do that." })} />);
  await user.click(screen.getByRole("combobox", { name: "Role of Ben Lim" }));
  await user.click(await screen.findByRole("option", { name: "Admin" }));
  expect((await screen.findByRole("alert")).textContent).toBe("Only an owner can do that.");
  expect(screen.getByRole("combobox", { name: "Role of Ben Lim" }).textContent).toBe("Member");
});

test("an invite waits for the server and takes its id", async () => {
  const user = userEvent.setup();
  const onInvite = vi.fn().mockResolvedValueOnce({ error: "No seats left." }).mockResolvedValueOnce({ id: "srv-9" });
  const onResend = vi.fn().mockResolvedValue(undefined);
  render(<TeamMembers defaultMembers={[ANA]} onInvite={onInvite} onResend={onResend} />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  await user.type(screen.getByLabelText("Email"), "dee@example.com");
  await user.click(screen.getByRole("button", { name: "Send invite" }));
  await screen.findByText("No seats left.");
  expect(screen.queryByText("dee@example.com")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Send invite" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await choose(user, "dee@example.com", "Send the invite again");
  expect(onResend).toHaveBeenCalledWith("srv-9");
  expect((await screen.findByRole("status")).textContent).toBe("Invite sent again.");
});

test("the app can keep the list", async () => {
  const user = userEvent.setup();
  function App() {
    const [members, setMembers] = useState([ANA, BEN]);
    return <TeamMembers members={members} onChange={setMembers} onRemove={async () => {}} />;
  }
  render(<App />);
  await choose(user, "Ben Lim", "Remove member");
  await user.click(await screen.findByRole("button", { name: "Remove" }));
  await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(1));
});

test("an older role that was not saved says nothing under a newer one that was", async () => {
  const user = userEvent.setup();
  let fail!: (why: Error) => void;
  const onRoleChange = vi.fn().mockReturnValueOnce(new Promise((_, no) => (fail = no))).mockResolvedValue(undefined);
  render(<TeamMembers defaultMembers={[ANA, BEN]} onRoleChange={onRoleChange} />);
  const pick = async (role: string) => {
    screen.getByRole("combobox", { name: "Role of Ben Lim" }).focus();
    await user.keyboard("{Enter}");
    await user.click(await screen.findByRole("option", { name: role }));
  };
  await pick("Admin");
  await pick("Viewer");
  fail(new Error("500"));
  await waitFor(() => expect(onRoleChange).toHaveBeenLastCalledWith("b", "viewer"));
  await waitFor(() => expect(screen.getByRole("combobox", { name: "Role of Ben Lim" }).textContent).toBe("Viewer"));
  expect(screen.queryByRole("alert")).toBeNull();
});

test("someone your app adds while the invite is sent is listed once", async () => {
  const user = userEvent.setup();
  function App() {
    const [members, setMembers] = useState([ANA]);
    return (
      <TeamMembers
        members={members}
        onInvite={async ({ email, role }) => {
          await new Promise((done) => setTimeout(done, 10));
          setMembers((all) => [...all, { id: "srv", email, role }]);
          await new Promise((done) => setTimeout(done, 10));
        }}
      />
    );
  }
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Invite" }));
  await user.type(await screen.findByLabelText("Email"), "new@example.com");
  await user.click(screen.getByRole("button", { name: "Send invite" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(screen.getAllByText("new@example.com")).toHaveLength(1);
});

test("a callback may answer anything, as an ordinary handler does", async () => {
  const user = userEvent.setup();
  const onRemove = vi.fn((id: string) => id.length);
  render(<TeamMembers defaultMembers={[ANA, BEN]} onRemove={onRemove} onRoleChange={async () => new Response()} onResend={() => 1} />);
  await choose(user, "Ben Lim", "Remove member");
  await user.click(await screen.findByRole("button", { name: "Remove" }));
  await waitFor(() => expect(screen.queryByText("Ben Lim")).toBeNull());
});

test("an invite that was sent again says so, whatever the save answers", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={[ANA, CY]} onResend={async () => "queued"} />);
  await choose(user, "cy@example.com", "Send the invite again");
  expect(await screen.findByText("Invite sent again.")).toBeTruthy();
  expect(document.body.textContent).not.toContain("queued");
});

test("an error that is not a text is a failure too", async () => {
  const user = userEvent.setup();
  render(<TeamMembers defaultMembers={[ANA, BEN]} onRemove={async () => ({ data: null, error: { message: "row level security" } })} />);
  await choose(user, "Ben Lim", "Remove member");
  const dialog = await screen.findByRole("alertdialog");
  await user.click(within(dialog).getByRole("button", { name: "Remove" }));
  expect((await within(dialog).findByRole("alert")).textContent).toContain("still has access");
});
