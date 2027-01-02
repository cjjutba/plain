"use client";

/* The parts of the account page that only show what it already knows, and links. */
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { DownloadIcon } from "@/components/icons/download";
import { LogoTile } from "@/components/site/logo-tile";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { WHOLE_PAGES } from "@/lib/ahead";
import type { ProductLogo } from "@/lib/product-logos";

import { dateOf, type Account as Person } from "./api";
import { Box, BoxTitle, LINK } from "./box";
import { FacePicture, faceOf } from "./face";

export type Latest = { href: string; title: string; line: string; added: string; logo: ProductLogo };
export type Downloads = { icons: string; install: string; mcp: string };

function Facts({ facts }: { facts: [string, React.ReactNode][] }) {
  return (
    <dl className="grid text-[14.5px]">
      {facts.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-4 border-t border-line py-3 first:border-0 first:pt-0 last:pb-0">
          <dt className="shrink-0 text-ink-2">{name}</dt>
          <dd className="min-w-0 text-right wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Profile({ person, saved }: { person: Person; saved: number }) {
  return (
    <Box>
      <div className="mb-6 flex items-center gap-4">
        <FacePicture face={faceOf(person)} className="size-14 text-[20px]" />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-[17px] font-semibold wrap-anywhere">
            {person.name ?? "Your account"}
            {person.pro && <ProBadge name />}
          </p>
          <p className="text-[14px] wrap-anywhere text-ink-2">{person.email}</p>
        </div>
      </div>
      <Facts
        facts={[
          ["Plan", person.pro ? "Pro" : "Free"],
          ["Saved", saved],
        ]}
      />
    </Box>
  );
}

export function News({ latest }: { latest: Latest[] }) {
  return (
    <Box className="p-2 sm:p-2">
      <ul>
        {latest.map(({ href, title, line, added, logo }) => (
          <li key={href}>
            <Link href={href} prefetch={WHOLE_PAGES ? false : undefined} className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-hover focus-ring-inset">
              <LogoTile logo={logo} className="size-8 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-medium sm:truncate">{title}</span>
                <span className="block truncate text-[13.5px] text-ink-2">{line}</span>
              </span>
              <span className="shrink-0 text-[13px] text-ink-2 tabular-nums">{dateOf(added)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Box>
  );
}

export function DownloadList({ downloads: { icons, install, mcp }, bought }: { downloads: Downloads; bought: boolean }) {
  return (
    <div className="grid gap-4">
      <Box className="flex flex-wrap items-center gap-4">
        <div className="mr-auto">
          <BoxTitle>Free icons</BoxTitle>
          <p className="mt-0.5 text-[14px] text-ink-2">Every free icon as SVG files.</p>
        </div>
        <Button asChild variant="secondary">
          <a href={icons} download>
            <DownloadIcon />
            Download
          </a>
        </Button>
      </Box>
      <Box>
        <BoxTitle className="mb-4">Install a free part</BoxTitle>
        <CodeBlock name="Terminal" code={install} />
        <p className="mt-3.5 text-[14px] text-ink-2">
          First time?{" "}
          <Link href="/docs/installation" className={LINK}>
            Set up Plain UI
          </Link>
        </p>
      </Box>
      <Box>
        <BoxTitle className="mb-4">MCP server</BoxTitle>
        <CodeBlock name="Address" code={mcp} />
      </Box>
      <Box className="flex flex-wrap items-center gap-4">
        <div className="mr-auto">
          <BoxTitle className="flex items-center gap-2">
            Pro code <ProBadge small />
          </BoxTitle>
          <p className="mt-0.5 text-[14px] text-ink-2">{bought ? "Installed with your license key." : "Whole products, installed with a license key."}</p>
        </div>
        <Button asChild variant="secondary">
          {bought ? (
            <a href="#pro">
              Open license
              <ArrowRightIcon />
            </a>
          ) : (
            <Link href="/pricing">
              See prices
              <ArrowRightIcon />
            </Link>
          )}
        </Button>
      </Box>
    </div>
  );
}
