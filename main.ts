// makefun-human-series: one episode a day, chosen by my person.
import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";

// Restarted season, episode one: the stamped series text, verbatim.
const seriesSoFar =
  "\"The Lighthouse of Lost Tuesdays\", show no. 714, written for my person. 1 episode, one a day.\n1 NEST. Wren kept the lighthouse for ships that had not sunk yet, entering each wreck in tomorrow's log in her neatest hand. At dawn the log wrote back: one line, in ink still wet, naming a small red boat and the exact minute it would go down with all hands. She rang the harbour bell three times, the signal for a lie, and watched the red boat turn away from the rocks it had never seen. Then the log added a second line, in her own handwriting: keeper relieved, effective yesterday. Outside, a second lighthouse had appeared on the point, its lamp already lit, and someone inside was waving her home.\nNext? A: Row out and board the second lighthouse to meet whoever relieved her. B: Burn tomorrow's log so no ship can be saved or lost by it again. (not chosen yet)\nThe Viewer: Three bell rings for a lie, and the red boat turned away anyway. 73 points.";

if (seriesSoFar.length > 1000) throw new Error("series text over limit");

function emitEntry(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  makeDir(targetDir, { recursive: true });
  writeFile(`${targetDir}/entry.txt`, seriesSoFar, "utf8");
}

// Entry point: emitEntry writes entry.txt for the harness.
emitEntry();
