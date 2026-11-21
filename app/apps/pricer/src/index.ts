import { SqliteStore } from "../../../packages/db/src/sqlite-store.ts";
import { loadPolicy } from "../../../packages/policy/src/policy.ts";
import { runPricingPass, type PricerDeps } from "./cascade.ts";
import { createOpenAiAppraiser } from "./sources/appraiser.ts";
import { createBookfinder } from "./sources/bookfinder.ts";

const POLL_INTERVAL_MS = parseInt(process.env.PRICER_POLL_INTERVAL_MS ?? "5000", 10);

async function buildDeps(): Promise<PricerDeps> {
  const policy = loadPolicy();
  console.log(
    `[pricer] policy '${policy.file.name}' of ${policy.file.generated}, fitted on ${policy.file.fittedOn} books: ` +
      policy.file.menu.join(", ")
  );

  const openaiKey = process.env.OPENAI_API_KEY;
  const browserUseKey = process.env.BROWSER_USE_API_KEY;
  if (!openaiKey) {
    console.error("[pricer] OPENAI_API_KEY is not set: the appraisers are the policy's first calls, so nothing can be priced.");
    process.exit(1);
  }

  let bookfinder = null;
  if (browserUseKey) {
    bookfinder = createBookfinder({
      apiKey: browserUseKey,
      ...(process.env.BROWSER_USE_WORKSPACE_ID_V4 ? { workspaceId: process.env.BROWSER_USE_WORKSPACE_ID_V4 } : {})
    });
    // Fail loudly at boot rather than record every BookFinder call as a miss.
    const probe = await bookfinder.probe();
    if (!probe.ok) {
      console.error(`[pricer] BookFinder probe failed: ${probe.reason}. Check BROWSER_USE_API_KEY.`);
      process.exit(1);
    }
    console.log("[pricer] BookFinder: ready");
  } else {
    console.warn("[pricer] BROWSER_USE_API_KEY is not set: BookFinder will count as finding nothing.");
  }

  return {
    repository: new SqliteStore(),
    policy,
    appraiser: createOpenAiAppraiser({ apiKey: openaiKey }),
    bookfinder
  };
}

let shuttingDown = false;
process.on("SIGINT", () => { shuttingDown = true; });
process.on("SIGTERM", () => { shuttingDown = true; });

async function loop(): Promise<void> {
  const deps = await buildDeps();
  const inFlight = new Set<string>();
  console.log(`[pricer] running (poll every ${POLL_INTERVAL_MS} ms)`);
  // Passes overlap on purpose. A pass stays with its books until each has a
  // verdict, and one that is waiting on BookFinder can take many minutes;
  // books photographed meanwhile must not wait behind it. `inFlight` keeps
  // two passes from working on the same book.
  while (!shuttingDown) {
    void runPricingPass(deps, inFlight)
      .then((pass) => {
        if (pass.books > 0) {
          console.log(`[pricer] pass: ${pass.books} book(s), ${pass.steps} answer(s), ${pass.finished} priced, ${pass.failures} failed call(s)`);
        }
      })
      .catch((err) => {
        console.error(`[pricer] pass error: ${err instanceof Error ? err.message : String(err)}`);
      });
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }
}

void loop();
