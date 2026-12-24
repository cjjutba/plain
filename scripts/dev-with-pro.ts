/*
 * Starts this site and Plain Pro together, so the Pro pages show the real
 * screens in place of pictures. Ctrl C stops both.
 *
 *   pnpm dev:pro
 *
 * Plain Pro is looked for in ../plain-pro. Set PLAIN_PRO_DIR for another folder.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { connect } from "node:net";
import { join } from "node:path";

import { proFolder } from "@/lib/pro-folder";

const SITE = 3000;
const PRO = 3001;

const taken = (port: number) =>
  new Promise<boolean>((done) => {
    const socket = connect({ port, host: "localhost" });
    socket.once("connect", () => (socket.destroy(), done(true)));
    socket.once("error", () => done(false));
  });

function stop(message: string): never {
  console.error(message);
  process.exit(1);
}

async function start() {
  const pro = proFolder();
  if (!existsSync(join(pro, "package.json"))) stop(`There is no Plain Pro in ${pro}.\nClone it next to this folder, or run: PLAIN_PRO_DIR=<its folder> pnpm dev:pro`);
  for (const folder of [process.cwd(), pro]) if (!existsSync(join(folder, "node_modules"))) stop(`Install the packages first: cd ${folder} && pnpm install`);
  for (const port of [SITE, PRO]) if (await taken(port)) stop(`Something already runs on port ${port}. Stop it, then try again.`);

  const running: ChildProcess[] = [];
  const end = () => running.forEach((child) => child.exitCode === null && child.kill("SIGTERM"));
  const next = (folder: string, port: number, env: Record<string, string> = {}) => {
    const child = spawn(process.execPath, [join(folder, "node_modules/next/dist/bin/next"), "dev", "-p", String(port)], { cwd: folder, stdio: "inherit", env: { ...process.env, ...env } });
    /* One without the other is not what was asked for. */
    child.once("exit", (code) => {
      end();
      process.exitCode ||= code ?? 0;
    });
    running.push(child);
  };
  process.once("SIGINT", end);
  process.once("SIGTERM", end);

  console.log(`Plain is on http://localhost:${SITE} and Plain Pro on http://localhost:${PRO}. Ctrl C stops both.\n`);
  next(pro, PRO);
  next(process.cwd(), SITE, { NEXT_PUBLIC_PRO_URL: `http://localhost:${PRO}` });
}

void start();
