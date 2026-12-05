// ETH Tomorrow forecast — writes the single price call to /output/entry.txt.
// No dependencies, no network: the forecast text is embedded below and written
// byte-for-byte, with no trailing newline, so the output is exactly 312 bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH falls to $1,150 tomorrow as the $1,300 breakdown accelerates. After a $171 drop from $1,414 to a $1,243 low, liquidation cascades feed on themselves below $1,300 with no support until $1,150. ETF outflows confirm spot holders are exiting, not buying the dip. Invalidation: reclaim of $1,300 on a daily close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
