import type { Metadata } from "next";

import { HISTORY } from "@/components/docs/changelog-history";
import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Code } from "@/components/site/frame";
import { REPO_URL } from "@/lib/install";
import { NOTE_TYPES, readNotes, readReleases, type Note, type Release } from "@/lib/releases";

export const metadata: Metadata = docMeta("/docs/changelog");

/** A note's text, with its `code` and [links](/docs). Long code wraps, so it fits a phone. */
function Text({ children }: { children: string }) {
  return children.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, n) => {
    if (part.startsWith("`")) return <Code key={n}>{part.slice(1, -1)}</Code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <A key={n} href={link[2]}>
        {link[1]}
      </A>
    ) : (
      part
    );
  });
}

function Notes({ notes }: { notes: Note[] }) {
  return Object.entries(NOTE_TYPES).map(([type, heading]) => {
    const group = notes.filter((note) => note.type === type);
    return (
      group.length > 0 && (
        <div key={type} className="grid gap-5 [&_code]:wrap-anywhere [&_code]:whitespace-normal">
          <p className="font-medium text-ink">{heading}</p>
          <List
            items={group.map(({ text, pr }) => (
              <>
                <Text>{text}</Text>
                {pr && (
                  <>
                    {" "}
                    <A href={`${REPO_URL}/pull/${pr}`}>#{pr}</A>
                  </>
                )}
              </>
            ))}
          />
        </div>
      )
    );
  });
}

function Items({ items }: { items: Release["items"] }) {
  const rows = [
    { label: "Added", names: items.added },
    { label: "Changed", names: items.changed },
    { label: "Removed", names: items.removed },
  ].filter((row) => row.names.length);
  if (!rows.length) return null;
  return (
    <div className="grid gap-5">
      <p className="font-medium text-ink">Registry items</p>
      {items.changed.length > 0 && <p>Add a changed item again to get its new version.</p>}
      <List items={rows.map(({ label, names }) => `${label}: ${names.join(", ")}.`)} />
    </div>
  );
}

const day = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Page() {
  /* Only staging has these. A release empties the folder, so the live site never shows them. */
  const waiting = readNotes().filter((note) => note.type !== "internal");

  return (
    <DocPage
      href="/docs/changelog"
      sections={[
        ...(waiting.length
          ? [
              {
                id: "unreleased",
                title: "Unreleased",
                body: (
                  <>
                    <p>Merged, and live with the next release.</p>
                    <Notes notes={waiting} />
                  </>
                ),
              },
            ]
          : []),
        ...readReleases().map(({ version, date, title, intro, notes, items }) => ({
          id: `v${version.replaceAll(".", "-")}`,
          title: `${version}, ${day(date)}`,
          body: (
            <>
              <p className="font-medium text-ink">{title}</p>
              {intro && (
                <p>
                  <Text>{intro}</Text>
                </p>
              )}
              <Notes notes={notes} />
              <Items items={items} />
            </>
          ),
        })),
        ...HISTORY,
      ]}
    />
  );
}
