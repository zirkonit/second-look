import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const configDir = dirname(fileURLToPath(import.meta.url));
const workspaceRoot = resolve(configDir, "../..");

let gitHash = "dev";
try {
  gitHash = execSync("git rev-parse --short HEAD", { cwd: workspaceRoot, encoding: "utf-8" }).trim();
} catch {
  // No .git (e.g. server deploy) — fall back to BUILD_HASH file written by deploy.sh
  try {
    gitHash = readFileSync(resolve(workspaceRoot, "BUILD_HASH"), "utf-8").trim();
  } catch { /* keep "dev" */ }
}

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_HASH__: JSON.stringify(gitHash)
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    fs: {
      allow: [workspaceRoot]
    }
  },
  preview: {
    host: "0.0.0.0",
    port: 4173
  }
});
