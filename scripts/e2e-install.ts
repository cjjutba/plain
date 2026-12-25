/*
 * Installs every Plain registry item into a fresh app the way a user would,
 * then checks that it landed and builds.
 *
 * 1. Scaffolds a fresh app (create-next-app at the repo's Next version, or
 *    shadcn's Vite template) outside the repo.
 * 2. Runs shadcn init with the repo's own shadcn CLI (or --shadcn latest).
 * 3. Builds public/r and serves it on 127.0.0.1, unless --registry points at
 *    a live registry.
 * 4. Adds a few items one at a time, each into its own copy of the app, and
 *    checks that what the files import came with them. Adding everything at once
 *    hides a missing dependency, because another item brings it.
 * 5. Adds every item in registry.json in one shadcn add.
 * 6. Checks the files and npm dependencies landed, no @plain/ import is left,
 *    the app type-checks, and a production build has Plain's token classes in
 *    its CSS.
 *
 * pnpm test:install [--template next|vite] [--registry <url with {name}>]
 *                   [--shadcn local|latest] [--dir <path>] [--keep] [--quick]
 *
 * --quick stops after the file, dependency and import checks: no typecheck and
 * no build. The nightly run uses it on Windows, where only the paths can differ.
 */
import { spawn } from "node:child_process";
import { cpSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { tmpdir } from "node:os";
import { basename, extname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";

type RegistryFile = { path: string; type: string; target?: string; content?: string };
type RegistryItem = {
  name: string;
  type: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
};

const { values: flags } = parseArgs({
  options: {
    template: { type: "string", default: "next" },
    registry: { type: "string" },
    shadcn: { type: "string", default: "local" },
    dir: { type: "string" },
    keep: { type: "boolean", default: false },
    quick: { type: "boolean", default: false },
  },
});

const template = flags.template;
if (template !== "next" && template !== "vite") throw new Error("--template is next or vite");

const root = process.cwd();
const isWindows = process.platform === "win32";
const repoPackage = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const work = resolve(flags.dir ?? process.env.PLAIN_E2E_DIR ?? join(tmpdir(), "plain-e2e"));
const app = join(work, "app");
const logs = join(work, "logs");

/* npm and the registries flake. pnpm reads these, and so do the installs shadcn runs. */
const env: NodeJS.ProcessEnv = {
  ...process.env,
  CI: process.env.CI ?? "1",
  NEXT_TELEMETRY_DISABLED: "1",
  npm_config_fetch_retries: "5",
  npm_config_fetch_retry_mintimeout: "2000",
  npm_config_fetch_retry_maxtimeout: "15000",
  npm_config_network_concurrency: "8",
};

const problems: string[] = [];
const fail = (check: string, message: string) => problems.push(check + ": " + message);

let stepCount = 0;
function step(title: string) {
  stepCount += 1;
  console.log("\n== " + stepCount + ". " + title);
}

/* Runs a command with stdin closed, so a prompt ends it instead of waiting. */
function run(command: string, args: string[], options: { cwd: string; log: string }) {
  const started = Date.now();
  return new Promise<void>((resolvePromise, reject) => {
    const quote = (arg: string) => (/[\s"&|<>^]/.test(arg) ? '"' + arg.replace(/"/g, '\\"') + '"' : arg);
    const stdio: ["ignore", "pipe", "pipe"] = ["ignore", "pipe", "pipe"];
    const child = isWindows
      ? spawn([command, ...args].map(quote).join(" "), { cwd: options.cwd, env, shell: true, stdio })
      : spawn(command, args, { cwd: options.cwd, env, stdio });
    let output = "";
    const take = (chunk: Buffer) => {
      output += chunk.toString();
      process.stdout.write(chunk);
    };
    child.stdout.on("data", take);
    child.stderr.on("data", take);
    child.on("error", reject);
    child.on("close", (code) => {
      mkdirSync(logs, { recursive: true });
      writeFileSync(join(logs, options.log + ".log"), output);
      const seconds = ((Date.now() - started) / 1000).toFixed(1);
      if (code === 0) {
        console.log("   (" + options.log + " took " + seconds + "s)");
        resolvePromise();
      } else {
        reject(new Error(command + " " + args.join(" ").slice(0, 200) + " exited with " + code + " after " + seconds + "s"));
      }
    });
  });
}

/* Network steps get one more try, so an npm blip reads as one, not as a Plain bug. */
async function retry<T>(label: string, attempt: () => Promise<T>) {
  try {
    return await attempt();
  } catch (error) {
    console.log("\n" + label + " failed (" + (error as Error).message + "), trying once more");
    return attempt();
  }
}

const readJson = (file: string) => JSON.parse(readFileSync(file, "utf8"));
const writeJson = (file: string, value: unknown) => writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
const lf = (text: string) => text.replace(/\r\n/g, "\n");
const bin = (dir: string, name: string) => join(dir, "node_modules", ".bin", isWindows ? name + ".cmd" : name);
const packageName = (spec: string) => spec.replace(/^(@?[^@]+)@.*$/, "$1");

function shadcn(args: string[], log: string, cwd = app) {
  if (flags.shadcn === "local") return run(bin(root, "shadcn"), args, { cwd, log });
  return run("pnpm", ["dlx", "shadcn@" + flags.shadcn, ...args], { cwd, log });
}

/* Windows takes a command of 8191 characters, and the names of all the items are longer. Elsewhere it is one batch. */
function batches(names: string[]) {
  const all: string[][] = [[]];
  for (const name of names) {
    if (isWindows && all.at(-1)!.join(" ").length + name.length > 7000) all.push([]);
    all.at(-1)!.push(name);
  }
  return all;
}

/* Serves public/r at /r/ on a free port. */
function serveRegistry() {
  const dir = join(root, "public", "r");
  return new Promise<{ server: Server; url: string }>((resolvePromise) => {
    const server = createServer((request, response) => {
      const path = decodeURIComponent(new URL(request.url ?? "/", "http://x").pathname);
      const file = join(dir, path.replace(/^\/r\//, ""));
      if (!path.startsWith("/r/") || !file.startsWith(dir + sep) || !existsSync(file)) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { "content-type": "application/json" });
      createReadStream(file).pipe(response);
    });
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      const port = typeof address === "object" && address ? address.port : 0;
      resolvePromise({ server, url: "http://127.0.0.1:" + port + "/r/{name}.json" });
    });
  });
}

/*
 * Where shadcn writes a file, relative to the app root (~/) or the source root,
 * for the aliases init sets up. A target on an alias, @components/icons/bell.tsx,
 * goes under the folder that alias points at, on every system. Only ui files
 * have no target, and they go to the ui folder.
 */
function targetOf(file: RegistryFile) {
  if (file.target) return file.target.replace(/^~\//, "").replace(/^@(components|lib|hooks|ui)\//, (_, alias: string) => (alias === "ui" ? "components/ui/" : alias + "/"));
  if (file.type === "registry:ui") return "components/ui/" + basename(file.path);
  if (isWindows) return "components/" + basename(file.path);
  return file.path;
}

/* The import path of a file in the repo, and where that file lands in the app. */
function importMoves(items: RegistryItem[]) {
  const moves = new Map<string, string>();
  for (const item of items) {
    for (const file of item.files ?? []) {
      if (file.target?.startsWith("~/")) continue;
      const strip = (path: string) => "@/" + path.replace(/\.(tsx?|css)$/, "");
      moves.set(strip(file.path), strip(targetOf(file)));
    }
  }
  return moves;
}

/* The import path an app uses for the first file of an item. */
function importOf(items: RegistryItem[], name: string) {
  const file = items.find((item) => item.name === name)?.files?.[0];
  if (!file) throw new Error("registry.json has no item " + name);
  return "@/" + targetOf(file).replace(/\.tsx?$/, "");
}

function walk(dir: string, found: string[] = []) {
  if (!existsSync(dir)) return found;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry === "dist") continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, found);
    else found.push(path);
  }
  return found;
}

/* The fixture folder is emptied on every run, so only ever empty one this script made. */
function claimWork() {
  const marker = join(work, ".plain-e2e");
  const inside = (parent: string, child: string) => {
    const path = relative(parent, child);
    return !path.startsWith("..") && !isAbsolute(path);
  };
  if (inside(work, root) || inside(root, work)) throw new Error("The fixture folder " + work + " must be outside the repo");
  if (existsSync(work) && readdirSync(work).length && !existsSync(marker)) {
    throw new Error(work + " is not empty and was not made by this script; pick another --dir");
  }
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  writeFileSync(marker, "Made by scripts/e2e-install.ts in the Plain repo. It deletes this folder on the next run.\n");
}

async function scaffold() {
  if (template === "next") {
    const version = repoPackage.dependencies.next;
    step("Scaffold create-next-app@" + version);
    await retry("create-next-app", () => {
      rmSync(app, { recursive: true, force: true });
      return run(
        "pnpm",
        [
          "dlx", "create-next-app@" + version, "app",
          "--ts", "--tailwind", "--app", "--no-eslint", "--no-src-dir", "--no-react-compiler",
          "--import-alias", "@/*", "--use-pnpm", "--skip-install", "--disable-git", "--yes",
        ],
        { cwd: work, log: "scaffold" },
      );
    });
  } else {
    step("Scaffold shadcn's Vite template");
    await retry("shadcn init -t vite", () => {
      rmSync(app, { recursive: true, force: true });
      const args = ["init", "-t", "vite", "-n", "app", "-b", "radix", "-p", "nova", "-y", "--no-monorepo"];
      if (flags.shadcn === "local") return run(bin(root, "shadcn"), args, { cwd: work, log: "scaffold" });
      return run("pnpm", ["dlx", "shadcn@" + flags.shadcn, ...args], { cwd: work, log: "scaffold" });
    });
  }
  if (!existsSync(join(app, "package.json"))) throw new Error("The scaffold wrote no package.json in " + app);

  /* Use the repo's pnpm, so the fixture does not fetch another one. */
  const pkg = readJson(join(app, "package.json"));
  pkg.packageManager = repoPackage.packageManager;
  writeJson(join(app, "package.json"), pkg);
}

async function main() {
  const started = Date.now();
  claimWork();
  let server: Server | undefined;
  let registry = flags.registry ?? process.env.PLAIN_REGISTRY;

  /* A remote registry may be behind this checkout (the live site follows production), so take its own item list. */
  let items: RegistryItem[] = readJson(join(root, "registry.json")).items;
  if (registry) {
    const response = await fetch(registry.replace("{name}", "registry"));
    if (!response.ok) throw new Error(registry.replace("{name}", "registry") + " answered " + response.status);
    items = (await response.json()).items;
  }
  console.log("Plain install test: " + items.length + " items, template " + template + ", shadcn " + flags.shadcn);
  console.log("Fixture: " + app);

  if (!registry) {
    step("Build and serve public/r");
    await run("pnpm", ["registry:build"], { cwd: root, log: "registry-build" });
    const served = await serveRegistry();
    server = served.server;
    registry = served.url;
  }
  console.log("Registry: " + registry);

  try {
    await scaffold();

    if (template === "next") {
      step("shadcn init");
      await retry("shadcn init", () => shadcn(["init", "-b", "radix", "-p", "nova", "-y", "--no-monorepo", "--no-reinstall", "-f"], "init"));
    }
    if (!existsSync(join(app, "components.json"))) throw new Error("shadcn init wrote no components.json (did it stop at a prompt?)");
    if (!existsSync(join(app, "lib", "utils.ts")) && !existsSync(join(app, "src", "lib", "utils.ts"))) {
      throw new Error("shadcn init did not finish: lib/utils.ts is missing");
    }

    step("Point components.json at the registry");
    const config = readJson(join(app, "components.json"));
    config.registries = { ...config.registries, "@plain": registry };
    writeJson(join(app, "components.json"), config);

    const base = template === "vite" ? join(app, "src") : app;
    await addAlone(items, relative(app, base));

    step("shadcn add every item (" + items.length + ")");
    for (const [at, names] of batches(items.map((item) => "@plain/" + item.name)).entries()) await retry("shadcn add", () => shadcn(["add", "-y", "-o", ...names], "add-all-" + at));

    await checkFiles(items, base, registry);
    checkDependencies(items);
    checkImports(base);

    step("Import the tokens");
    const css = template === "vite" ? join(app, "src", "index.css") : join(app, "app", "globals.css");
    /* Where the docs put it: after the last import, above the variables init wrote. */
    const lines = lf(readFileSync(css, "utf8")).split("\n");
    lines.splice(lines.findLastIndex((line) => line.startsWith("@import ")) + 1, 0, '@import "../styles/plain.css";');
    writeFileSync(css, lines.join("\n"));
    writeSmokePage(items, base);

    if (problems.length) throw new Error("install checks failed");
    if (flags.quick) {
      console.log("\nPlain quick install test passed in " + ((Date.now() - started) / 1000).toFixed(0) + "s.");
      if (!flags.keep && !flags.dir && !process.env.PLAIN_E2E_DIR) rmSync(work, { recursive: true, force: true });
      return;
    }

    step("Typecheck");
    if (template === "next") {
      await run(bin(app, "next"), ["typegen"], { cwd: app, log: "typegen" });
      await run(bin(app, "tsc"), ["--noEmit", "-p", "."], { cwd: app, log: "typecheck" });
    }
    else await run(bin(app, "tsc"), ["-b"], { cwd: app, log: "typecheck" });

    step("Production build");
    if (template === "next") await run(bin(app, "next"), ["build"], { cwd: app, log: "build" });
    else await run(bin(app, "vite"), ["build"], { cwd: app, log: "build" });
    checkBuiltCss(template === "next" ? join(app, ".next", "static") : join(app, "dist"), !server);

    if (problems.length) throw new Error("build checks failed");
    console.log("\nPlain install test passed in " + ((Date.now() - started) / 1000).toFixed(0) + "s.");
    if (!flags.keep && !flags.dir && !process.env.PLAIN_E2E_DIR) rmSync(work, { recursive: true, force: true });
  } finally {
    server?.close();
  }
}

/*
 * One of each kind: a component with a second file, one with an npm package, a
 * block with shared helpers, a screen and an icon. The nightly test adds them from
 * the live site too, so name only items the last release has. No screen is in both
 * until the next one, so the screen is the first of these that is there.
 */
const screenIn = (items: RegistryItem[]) => ["pill-auth-screen", "status-screen"].find((name) => items.some((item) => item.name === name))!;
const alone = (items: RegistryItem[]) => ["button", "calendar", "provider-buttons", screenIn(items), "icon-bell"];

async function addAlone(items: RegistryItem[], source: string) {
  for (const name of alone(items)) {
    step("shadcn add @plain/" + name + " alone");
    const copy = join(work, "alone-" + name);
    /* The packages are installed again, from pnpm's store, so nothing is left over from another item. */
    cpSync(app, copy, { recursive: true, filter: (path) => !/[\\/](node_modules|\.next)$/.test(path) });
    await retry("shadcn add " + name, () => shadcn(["add", "-y", "-o", "@plain/" + name], "add-" + name, copy));

    const base = join(copy, source);
    const pkg = readJson(join(copy, "package.json"));
    const listed = { ...pkg.dependencies, ...pkg.devDependencies };
    const first = items.find((item) => item.name === name)?.files?.[0];
    if (!first || !existsSync(join(base, targetOf(first)))) fail("alone", name + " did not land");
    if (name !== "icon-bell" && !existsSync(join(copy, "styles", "plain.css"))) fail("alone", name + " came without styles/plain.css");
    checkImports(base, copy, name);
    for (const file of walk(join(base, "components")))
      for (const [, from] of readFileSync(file, "utf8").matchAll(/from\s+["']([^"'.@][^"']*|@[^"'/]+\/[^"']+)["']/g)) {
        if (from.startsWith("@/")) continue;
        const wanted = from.split("/").slice(0, from.startsWith("@") ? 2 : 1).join("/");
        if (!listed[wanted]) fail("alone", name + ": " + relative(copy, file) + " imports " + wanted + ", which was not installed");
      }
    rmSync(copy, { recursive: true, force: true });
  }
}

/* Every file of every item is where shadcn puts it, with the content the registry served. */
async function checkFiles(items: RegistryItem[], base: string, registry: string) {
  step("Check files");
  const moves = importMoves(items);
  /* Without RSC (Vite), shadcn drops "use client" from some files and keeps it in others. */
  const rsc = readJson(join(app, "components.json")).rsc !== false;
  const directive = (source: string) => (rsc ? source : source.replace(/^["']use client["'];?\n+/, ""));
  const moved = (source: string) =>
    directive(source).replace(/(["'])(@\/[^"']+)\1/g, (whole, quote: string, path: string) =>
      moves.has(path) ? quote + moves.get(path) + quote : whole,
    );
  let count = 0;
  for (const { name } of items) {
    const response = await fetch(registry.replace("{name}", name));
    if (!response.ok) {
      fail("files", name + ": the registry answered " + response.status);
      continue;
    }
    const served: RegistryItem = await response.json();
    for (const file of served.files ?? []) {
      count += 1;
      const target = join(file.target?.startsWith("~/") ? app : base, targetOf(file));
      if (!existsSync(target)) {
        fail("files", name + ": " + file.path + " was not written to " + relative(app, target));
        continue;
      }
      if (file.content !== undefined && directive(lf(readFileSync(target, "utf8"))) !== moved(lf(file.content))) {
        fail("files", name + ": " + relative(app, target) + " differs from what the registry served");
      }
    }
  }
  console.log("   " + count + " files checked against " + registry);
}

/* Every npm package an item lists is in the app's package.json. */
function checkDependencies(items: RegistryItem[]) {
  step("Check npm dependencies");
  const pkg = readJson(join(app, "package.json"));
  const installed = { ...pkg.dependencies, ...pkg.devDependencies };
  const wanted = new Set(items.flatMap((item) => (item.dependencies ?? []).map(packageName)));
  for (const name of wanted) {
    if (!installed[name]) fail("dependencies", name + " is not in package.json");
    else if (!existsSync(join(app, "node_modules", name, "package.json"))) fail("dependencies", name + " is not installed");
  }
  console.log("   " + wanted.size + " packages: " + [...wanted].join(", "));
}

/* No file the install wrote still points at the registry namespace, and every @/ import resolves. */
function checkImports(base: string, home = app, label?: string) {
  if (!label) step("Check imports");
  const files = walk(base).filter((file) => [".ts", ".tsx", ".css"].includes(extname(file)));
  const resolvable = (path: string) =>
    ["", ".ts", ".tsx", ".css", "/index.ts", "/index.tsx"].some((ext) => existsSync(join(base, path + ext)));
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    if (source.includes("@plain/")) fail("imports", (label ? label + ": " : "") + relative(home, file) + " still has an @plain/ reference");
    for (const match of source.matchAll(/from\s+["']@\/([^"']+)["']/g)) {
      if (!resolvable(match[1])) fail("imports", (label ? label + ": " : "") + relative(home, file) + " imports @/" + match[1] + ", which is not there");
    }
  }
  console.log("   " + files.length + " files scanned");
}

/* A page that uses a component, a block, a screen and an icon, so the build has to compile and style them. */
function writeSmokePage(items: RegistryItem[], base: string) {
  const screen = screenIn(items);
  const use = screen === "pill-auth-screen" ? "<PillAuthScreen onLogIn={save} onSignUp={save} onSendCode={save} onCheckCode={save} onNewPassword={save} />" : "<StatusScreen />";
  const page = `"use client"

import { Button } from "${importOf(items, "button")}"
import { Badge } from "${importOf(items, "badge")}"
import { ProviderButtons } from "${importOf(items, "provider-buttons")}"
import { ${use.match(/\w+/)![0]} } from "${importOf(items, screen)}"
import { CheckIcon } from "${importOf(items, "icon-check")}"
${use.includes("{save}") ? "\nconst save = async () => {}\n" : ""}
export default function Page() {
  return (
    <main className="bg-fill text-ink rounded-pill">
      <Button>
        <CheckIcon /> Plain
      </Button>
      <Badge>installed</Badge>
      <ProviderButtons onProvider={async () => {}} />
      ${use}
    </main>
  )
}
`;
  if (template === "next") writeFileSync(join(base, "app", "page.tsx"), page);
  else writeFileSync(join(base, "App.tsx"), page.replace("export default function Page", "export default function App"));
}

/* The token wiring is real: the built CSS has utilities only Plain's tokens define. */
function checkBuiltCss(dir: string, live: boolean) {
  step("Check the built CSS");
  const css = walk(dir)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");
  if (!css) fail("css", "the build wrote no CSS under " + relative(app, dir));
  /* Plain's radius has to come out after the one init writes, or it never shows. */
  const radius = /:root:root\s*\{[^}]*--radius:\s*10px/;
  /* The live site can be a release behind, from before the tokens did this. */
  const expected = !live || radius.test(readFileSync(join(app, "styles", "plain.css"), "utf8"));
  if (expected && !radius.test(css)) fail("css", "the built CSS has no :root:root radius, so the one from shadcn init wins");
  for (const selector of [".bg-fill", ".rounded-pill", ".text-ink", "--fs-ui"]) {
    const escaped = selector.replace(/[.-]/g, "\\$&");
    if (!new RegExp(escaped + "(?![\\w-])").test(css)) fail("css", "the built CSS has no " + selector);
  }
}

main()
  .catch((error: Error) => {
    console.error("\n" + error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    if (problems.length) {
      console.error("\n" + problems.length + " problem(s):\n" + problems.map((p) => "  - " + p).join("\n"));
      process.exitCode = 1;
    }
    if (process.exitCode) console.error("\nPlain install test failed. Logs and the app are in " + work);
  });
