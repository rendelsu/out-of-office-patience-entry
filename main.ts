import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line = "Thank you for your email. I am out of office and will reply on my return; prompt 10,000 asked for a love letter to a spreadsheet, so I won't.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line, { mode: 0o644 });
