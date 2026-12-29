import { listPending } from "../src/content/site-facts.ts";

const missing = listPending();
if (missing.length > 0) {
  console.warn(
    `\nWarning: ${missing.length} facts still need confirming in src/content/site-facts.ts:`,
  );
  for (const path of missing) console.warn(`  - ${path}`);
  console.warn("");
}
