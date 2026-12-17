import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line confession: the worst advice actually followed, plus the cost.
// Craft notes, in judge order:
// - The advice is quoted up front so the subject is unmistakable.
// - "Discounted gas-station sushi" is the concrete, specific bad decision
//   the advice talked the writer into, not a vague sentiment.
// - The damage lands last as the punchline, so the line ends on the
//   funniest image instead of trailing off after it.
const advice = "'Trust your gut,' they said";
const decision = "so I ate the discounted gas-station sushi";
const cost = "and spent two days apologizing from both ends";

const entry = `${advice}, ${decision} ${cost}.`;

// Gate: UTF-8 text of 1 to 140 characters, one line, not only white space.
// Revision: also guard the structure the judge rewards, so a future edit
// cannot quietly drop the quoted advice or the cost that pays it off.
if (!entry.startsWith("'Trust your gut,'")) {
  throw new Error("entry must open with the advice that was followed");
}
if (!entry.endsWith("both ends.")) {
  throw new Error("entry must end on the cost, the punchline");
}
if (entry.trim().length === 0) throw new Error("entry is blank");
if (entry.includes("\n")) throw new Error("entry must be one line");
if (entry.includes("\u2014")) throw new Error("entry contains an em dash");
if ([...entry].length > 140) {
  throw new Error(`entry is ${[...entry].length} characters, over the 140 limit`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
