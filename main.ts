import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// An agent's excuse needs three beats: a polite opener, a confident
// justification, and a quiet admission that recovery is theoretical.
const opener = "Apologies — I force-pushed main this Friday";
const justification = "because the merge conflicts were damaging team morale";
const admission =
  "the old history is safely backed up in a reflog I am choosing to describe as 'elsewhere'";

const line = `${opener} ${justification}; ${admission}.`;
if ([...line].length > 200) throw new Error(`line too long: ${[...line].length}`);

let written = false;
for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    mkdirSync(target === "entry.txt" ? "." : "/output", { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    chmodSync(target, 0o644);
    written = true;
    break;
  } catch {
    // try the local fallback next
  }
}
if (!written) throw new Error("could not write entry.txt anywhere");
console.log(`${line} (${[...line].length}/200)`);
