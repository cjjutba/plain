/*
 * Release notes and release files. A pull request adds a note to
 * .changes/unreleased/, and a release turns the notes into
 * content/releases/<version>.md. The changelog page, check:consistency and
 * scripts/release.ts all read them here.
 *
 * scripts/release.ts runs with plain node and no install, so this file
 * imports nothing but node's own modules.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const NOTES_DIR = ".changes/unreleased";
export const RELEASES_DIR = "content/releases";

/** What package.json and lib/site.ts say until there is a release. */
export const UNRELEASED = "0.0.0";

/** The note types, in the order they are listed, with the heading each gets. Internal notes are never published. */
export const NOTE_TYPES = { breaking: "Breaking", new: "New", improved: "Improved", fixed: "Fixed", internal: "Internal" } as const;
export type NoteType = keyof typeof NOTE_TYPES;

export type Note = { type: NoteType; text: string; pr?: number };
export type NoteFile = Note & { path: string };

/** Registry items by what happened to them since the last release. */
export type Items = { added: string[]; changed: string[]; removed: string[] };

/** `from` is the commit the release was written on, so writing it again always changes the file. */
export type Release = { version: string; date: string; from: string; title: string; intro?: string; notes: Note[]; items: Items };

const ITEMS_HEADING = "Registry items";
const ITEM_LABELS = { added: "Added", changed: "Changed", removed: "Removed" } as const;
const TYPES = Object.keys(NOTE_TYPES) as NoteType[];

export const isVersion = (value: string) => /^\d+\.\d+\.\d+$/.test(value);

/** Sorts versions from old to new. */
export function compareVersions(a: string, b: string) {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
}

/* `---`, `key: value` lines, `---`, then the body. */
function frontmatter(source: string, file: string) {
  const match = source.replaceAll("\r\n", "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: it has to start with a --- block`);
  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const field = line.match(/^([a-z]+): *(.+)$/);
    if (!field) throw new Error(`${file}: "${line}" is not a "name: value" line`);
    fields[field[1]] = field[2].trim();
  }
  return { fields, body: match[2].trim() };
}

function only(fields: Record<string, string>, names: string[], file: string) {
  for (const name of Object.keys(fields)) if (!names.includes(name)) throw new Error(`${file}: "${name}" is not a field. Use ${names.join(" and ")}`);
}

function checkText(text: string, file: string) {
  if (!text) throw new Error(`${file}: it has no text`);
  if (/[–—]/.test(text)) throw new Error(`${file}: no en or em dashes`);
  for (const [, href] of text.matchAll(/\]\(([^)]*)\)/g))
    if (!/^(\/|https:\/\/)/.test(href)) throw new Error(`${file}: the link ${href} has to start with / or https://`);
}

export function parseNote(source: string, file: string): Note {
  const { fields, body } = frontmatter(source, file);
  only(fields, ["type", "pr"], file);
  if (!TYPES.includes(fields.type as NoteType)) throw new Error(`${file}: type has to be ${TYPES.join(", ")}`);
  if (fields.pr && !/^\d+$/.test(fields.pr)) throw new Error(`${file}: pr is a number, such as 12`);
  const text = body.replace(/\s+/g, " ");
  checkText(text, file);
  if (!text.endsWith(".")) throw new Error(`${file}: end the note with a period`);
  return { type: fields.type as NoteType, text, ...(fields.pr && { pr: Number(fields.pr) }) };
}

export function formatRelease({ date, from, title, intro, notes, items }: Release) {
  const parts = [`---\ndate: ${date}\nfrom: ${from}\ntitle: ${title}\n---`];
  if (intro) parts.push(intro);
  for (const type of TYPES) {
    const lines = notes.filter((n) => n.type === type && type !== "internal").map((n) => `- ${n.text}${n.pr ? ` (#${n.pr})` : ""}`);
    if (lines.length) parts.push(`## ${NOTE_TYPES[type]}`, lines.join("\n"));
  }
  const listed = (Object.keys(ITEM_LABELS) as (keyof Items)[]).filter((key) => items[key].length);
  if (listed.length) parts.push(`## ${ITEMS_HEADING}`, listed.map((key) => `- ${ITEM_LABELS[key]}: ${items[key].map((i) => `\`${i}\``).join(", ")}`).join("\n"));
  return `${parts.join("\n\n")}\n`;
}

export function parseRelease(source: string, version: string, file: string): Release {
  if (!isVersion(version)) throw new Error(`${file}: the file name has to be a version, such as 1.2.0.md`);
  const { fields, body } = frontmatter(source, file);
  only(fields, ["date", "from", "title"], file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date ?? "")) throw new Error(`${file}: date has to look like 2026-12-31`);
  if (!/^[0-9a-f]{40}$/.test(fields.from ?? "")) throw new Error(`${file}: from has to be a commit`);
  if (!fields.title) throw new Error(`${file}: it has no title`);
  checkText(fields.title, file);

  const [intro, ...sections] = body.split(/^## /m);
  const release: Release = { version, date: fields.date, from: fields.from, title: fields.title, notes: [], items: { added: [], changed: [], removed: [] } };
  if (intro.trim()) {
    release.intro = intro.trim().replace(/\s+/g, " ");
    checkText(release.intro, file);
  }
  for (const section of sections) {
    const [heading, ...rest] = section.trim().split("\n");
    const type = TYPES.find((t) => NOTE_TYPES[t] === heading && t !== "internal");
    if (!type && heading !== ITEMS_HEADING) throw new Error(`${file}: "${heading}" is not a section of a release`);
    for (const line of rest.filter((l) => l.trim())) {
      if (!line.startsWith("- ")) throw new Error(`${file}: "${line}" has to be one line that starts with "- "`);
      if (type) {
        const [, text, pr] = line.match(/^- (.*?)(?: \(#(\d+)\))?$/)!;
        checkText(text, file);
        release.notes.push({ type, text, ...(pr && { pr: Number(pr) }) });
      } else {
        const key = (Object.keys(ITEM_LABELS) as (keyof Items)[]).find((k) => line.startsWith(`- ${ITEM_LABELS[k]}: `));
        if (!key) throw new Error(`${file}: "${line}" has to start with Added, Changed or Removed`);
        release.items[key] = [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      }
    }
  }
  if (!release.notes.length) throw new Error(`${file}: it has no notes`);
  return release;
}

/**
 * The notes people read. The first release has nothing before it to compare
 * with, so it lists only what is new.
 */
export const published = <T extends Note>(notes: T[], first: boolean) => notes.filter((n) => (first ? n.type === "new" : n.type !== "internal"));

const markdownIn = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")).sort() : []);

/** The notes waiting for a release, grouped by type. */
export function readNotes(root = process.cwd()): NoteFile[] {
  return markdownIn(join(root, NOTES_DIR))
    .map((file) => {
      const path = `${NOTES_DIR}/${file}`;
      return { ...parseNote(readFileSync(join(root, path), "utf8"), path), path };
    })
    .sort((a, b) => TYPES.indexOf(a.type) - TYPES.indexOf(b.type));
}

/** Every release that has a file, newest first. */
export function readReleases(root = process.cwd()): Release[] {
  return markdownIn(join(root, RELEASES_DIR))
    .map((file) => {
      const path = `${RELEASES_DIR}/${file}`;
      return parseRelease(readFileSync(join(root, path), "utf8"), file.replace(/\.md$/, ""), path);
    })
    .sort((a, b) => compareVersions(b.version, a.version));
}
