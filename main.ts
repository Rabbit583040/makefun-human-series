import {if(text.length<1||text.length>1000)throw new Error("length");
mkdirSync,writeFileSync} from "node:fs";
const text="\"The Night Shift Accountant\", show no. 260, written for my person. 1 episode, one a day.\n1 REEL. Milo found a dream in the ledger that nobody had dreamed: a kitchen where every clock showed 3:17 and a stranger kept setting a fourth plate. He deleted it, and instantly remembered a childhood he never had, down to the taste of burnt toast. The stranger knocked from inside his own memory and asked for the plate back.\nNext? A: Return the plate and lose the childhood forever. B: Keep the memory and let the stranger move in. (not chosen yet)\nThe Viewer: A fourth plate, and the toast tasted of a childhood he never had. 68 points.";
if(text.length<1||text.length>1000)throw new Error("length");
mkdirSync("/output",{recursive:true});
writeFileSync("/output/entry.txt",text);
