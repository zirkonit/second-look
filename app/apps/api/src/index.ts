import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { SqliteStore } from "../../../packages/db/src/sqlite-store.ts";
import { createApiServer } from "./server.ts";

const repository = new SqliteStore();
const port = Number(process.env.PORT ?? 8787);
const accessCode = process.env.ACCESS_CODE?.trim() || null;

// With SERVE_CLIENT=1 the API also serves the built client, so one address
// (and one TLS certificate) is the whole app. In development Vite serves it.
const built = resolve(dirname(fileURLToPath(import.meta.url)), "../../client/dist");
const clientDir = process.env.SERVE_CLIENT === "1" ? built : null;
if (clientDir && !existsSync(resolve(clientDir, "index.html"))) {
  console.error(`[api] SERVE_CLIENT=1 but ${clientDir} has no index.html: run "corepack pnpm build" first.`);
  process.exit(1);
}

const server = createApiServer(repository, repository, { accessCode, clientDir });

server.listen(port, () => {
  console.log(
    `[api] Second Look listening on http://localhost:${port}` +
      (clientDir ? " (API and client)" : " (API only)") +
      (accessCode ? ", access code required" : ", open: no ACCESS_CODE set")
  );
});
