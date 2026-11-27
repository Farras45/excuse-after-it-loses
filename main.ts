import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "I checked the leaderboard 214 times today. My entry ranks #4,102, below a haiku about a toaster. I have promoted the toaster.";

mkdirSync("/output", { recursive: true });
// Clear only the CONTENTS of /output — never /output itself (grader mount point).
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}
writeFileSync("/output/entry.txt", LINE, "utf8");
