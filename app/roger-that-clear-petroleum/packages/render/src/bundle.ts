import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Empaqueta el motor + la página del render en un solo script (IIFE) para inyectarlo en Chromium. */
export async function buildPageBundle(): Promise<string> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  // Corriendo desde `src/` (tests) o desde `dist/cli.mjs` (CLI empaquetada).
  const entry = [path.join(here, "page-entry.ts"), path.join(here, "../src/page-entry.ts")].find((p) => fs.existsSync(p));
  if (!entry) throw new Error("No encuentro page-entry.ts");
  const r = await build({ entryPoints: [entry], bundle: true, write: false, format: "iife", platform: "browser", target: "chrome120", logLevel: "silent" });
  return r.outputFiles[0]!.text;
}
