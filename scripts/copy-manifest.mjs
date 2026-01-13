import { copyFile } from "node:fs/promises";
import path from "node:path";

const src = path.resolve(process.cwd(), "manifest.json");
const dest = path.resolve(process.cwd(), "dist", "manifest.json");
await copyFile(src, dest);
