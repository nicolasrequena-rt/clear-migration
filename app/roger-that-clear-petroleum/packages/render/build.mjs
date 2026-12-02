import { build } from "esbuild";

// Empaqueta la CLI (con los paquetes del monorepo adentro) para correrla con Node sin transpilar a mano.
await build({
  entryPoints: ["src/cli.ts"],
  outfile: "dist/cli.mjs",
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  external: ["playwright-core", "esbuild"],
  logLevel: "warning",
});
