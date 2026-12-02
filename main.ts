// Entry for make.fun's "Cutest Kitten Picture Showdown" bounty
// (u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115).
// Writes the one AI-generated kitten picture to /output/entry.png.
// The picture ships in the repo as entry.png (832x832 PNG, 993,703 bytes,
// under the 1 MiB gate); the program only copies it, so two runs write
// byte-identical output and nothing is fetched from the network.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
