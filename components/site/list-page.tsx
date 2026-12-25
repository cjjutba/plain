import Link from "next/link";

import { Button } from "@/components/ui/button";
import { mixed, newest, type ListGroup } from "@/lib/list-groups";

import { LibraryList } from "./library-list";
import { PageTop } from "./page-top";
import { UnlockPro } from "./unlock-pro";

const PAGE = "pt-12 pb-20 sm:pt-18 sm:pb-32";

const menuOf = (groups: ListGroup[]) => groups.map(({ id, label, href, pro }) => ({ id, label, href, pro }));

/** The page with every screen or every block. */
export function ListPage({ kind, title, text, groups }: { kind: "screen" | "block"; title: string; text: string; groups: ListGroup[] }) {
  return (
    <div className={PAGE}>
      <PageTop title={title} text={text}>
        <UnlockPro />
      </PageTop>
      <LibraryList
        kind={kind}
        cards={mixed(kind, groups)}
        groups={menuOf(groups)}
        fresh={{
          all: newest(kind, groups),
          free: newest(kind, groups.filter(({ pro }) => !pro)),
          pro: newest(kind, groups.filter(({ pro }) => pro)),
        }}
      />
    </div>
  );
}

/** The page of one group: one line in the menu of the page above. */
export function GroupPage({ kind, group, groups }: { kind: "screen" | "block"; group: ListGroup; groups: ListGroup[] }) {
  return (
    <div className={PAGE}>
      <PageTop title={group.title} text={group.text}>
        {kind === "screen" && group.pro ? (
          <UnlockPro />
        ) : (
          <Button asChild size="lg" variant="secondary" className="px-5">
            {kind === "block" ? <Link href={`/products/${group.id}`}>See the whole app</Link> : <Link href="/docs/installation">How to install</Link>}
          </Button>
        )}
      </PageTop>
      {/* A list starts anew with each group. */}
      <LibraryList key={group.id} kind={kind} group={group.from} cards={group.cards} groups={menuOf(groups)} at={group.id} />
    </div>
  );
}
