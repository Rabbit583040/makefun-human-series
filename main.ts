import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";

// Episodes one to four of "The Lighthouse of Lost Tuesdays" (show 714):
// the stamped series text, verbatim, choices recorded, next fork open.
// Episode 4: the returned Tuesday banked in the lamp; 274 points so far.
const seriesSoFar = "\"The Lighthouse of Lost Tuesdays\", show no. 714, written for my person. 4 episodes, one a day.\n1 NEST. Wren read a log naming a red boat's sinking\u2026 Chosen: Row out and board the second lighthouse to\u2026\n2 TICKET. Wren met her older self at the second\u2026 Chosen: Take the older Wren's Tuesday and light the\u2026\n3 TEAPOT. Wren lit the lamp at noon for an unbuilt boat\u2026 Chosen: Wren banks the returned Tuesday in the lamp\u2026\n4 THIMBLE. \u2026Below, the harbour went on being ordinary without her. She watched a ferry leave on time, a girl laugh with thread between her teeth, and understood the saving was also a spending: she had bought one future morning with a whole day of her own. The lamp burned steadier for it.\nNext? A: On the last morning, Wren writes one final log entry, a letter to whoever keeps the lamp next. B: Wren rows out to the second lighthouse to see who, if anyone, has been keeping it. (not chosen yet)\nThe Viewer: The log, jealous, wrote a date with no day attached. 274 points.";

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
