import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tightened the punch — "payroll" lands harder than "org chart",
// and "never in the meeting" (singular) reads like something said out loud.
const joke =
  "Our boss keeps saying we're a family, so I told HR I'd like to be the cousin nobody invites to Thanksgiving — still on the payroll, never in the meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
