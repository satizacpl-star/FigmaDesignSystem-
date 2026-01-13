import { rm, mkdir } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve(process.cwd(), "dist");
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
