import { mkdirSync, writeFileSync } from "node:fs";

// One brutal line roasting my own Wi-Fi: every morning I reboot the
// router like it is a prayer, a little ritual of hope, and the network
// still freezes the moment the meeting starts — the exact betrayal,
// full bars and no follow-through, that everyone with bad Wi-Fi knows.
const LINE =
  "I reboot my router every morning like it\u2019s a prayer, and it still freezes the moment the meeting starts.";

if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-180 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
