/**
 * Run Second Look as one service: the worker, the pricer, the API, which
 * also serves the built client, and the Google Sheet mirror (idle unless
 * configured). One port (PORT, default 8787) is the whole
 * app; put a TLS-terminating proxy in front of it (see deploy/).
 *
 *     corepack pnpm build && corepack pnpm start
 *
 * A service that exits is started again after a pause. Stop everything with
 * Ctrl-C or SIGTERM.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SERVICES = ["worker", "api", "pricer", "sheets"] as const;
const RESTART_MS = 3000;

if (!existsSync(resolve(ROOT, "apps/client/dist/index.html"))) {
  console.error('[start] The client is not built. Run "corepack pnpm build" first.');
  process.exit(1);
}
if (!process.env.ACCESS_CODE?.trim()) {
  console.warn("[start] ACCESS_CODE is not set: anyone who can reach this address can use the app and its API keys.");
}

const children = new Map<string, ChildProcess>();
let stopping = false;

function launch(name: (typeof SERVICES)[number]): void {
  const child = spawn(process.execPath, ["--experimental-strip-types", "--no-warnings", `apps/${name}/src/index.ts`], {
    cwd: ROOT,
    env: { ...process.env, SERVE_CLIENT: "1" },
    stdio: "inherit"
  });
  children.set(name, child);
  child.on("exit", (code, signal) => {
    children.delete(name);
    if (stopping) {
      if (children.size === 0) process.exit(0);
      return;
    }
    console.error(`[start] ${name} exited (${signal ?? code}); starting it again in ${RESTART_MS / 1000} s`);
    setTimeout(() => { if (!stopping) launch(name); }, RESTART_MS);
  });
}

function stop(): void {
  if (stopping) return;
  stopping = true;
  for (const child of children.values()) child.kill("SIGTERM");
  // A service stuck in a long call is not waited for.
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on("SIGINT", stop);
process.on("SIGTERM", stop);

for (const name of SERVICES) launch(name);
