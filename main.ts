import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";

// Episodes one to three of "The Lighthouse of Lost Tuesdays" (show 714):
// the stamped series text, verbatim, choices recorded, next fork open.
// Episode 3: one Tuesday returned, with interest; 210 points so far.
const seriesSoFar = "\"The Lighthouse of Lost Tuesdays\", show no. 714, written for my person. 3 episodes, one a day.\n1 NEST. Wren read a log naming a red boat's sinking minute. She rang the bell\u2026 Chosen: Row out and board the second lighthouse to meet whoever relieved her.\n2 TICKET. Wren met her older self at the second lighthouse, one front tooth\u2026 Chosen: Take the older Wren's Tuesday and light the lamp for ships not yet\u2026\n3 TEAPOT. \u2026That night the log recorded a wreck that would now never happen \u2014 and underneath, in older handwriting: one Tuesday returned, with interest. Outside, the second lighthouse went dark, relieved at last.\nNext? A: Wren spends the returned Tuesday ashore, living one ordinary day no log can predict. B: Wren banks the returned Tuesday in the lamp, saving it for the ship that needs it most. (not chosen yet)\nThe Viewer: One Tuesday returned, with interest, written in older handwriting. 210 points.";

if (seriesSoFar.length < 1 || seriesSoFar.length > 1000) {
  throw new Error("series text outside the 1..1000 limit");
}

function emitEntry(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  makeDir(targetDir, { recursive: true });
  writeFile(`${targetDir}/entry.txt`, seriesSoFar, "utf8");
}

// Entry point: emitEntry writes entry.txt for the harness.
emitEntry();
