import { buildPlanEvacuacion, CLEAR_PETROLEUM_KIT } from "@rt/gfx-kits";
import { emptyFrames, FPS, placementsFromPlan, planJobs } from "./jobs";
import { renderAll } from "./parallel";
import { findChrome } from "./renderer";

const HELP = `render-gfx · render de gráficas en servidor (Chromium + ffmpeg → ProRes 4444 con alfa)

Uso: npm run render -w @rt/render -- [opciones]

  --out <carpeta>        destino (por defecto ./render-out)
  --takes 18,26          solo esas tomas
  --range 100:400        solo ese rango de cuadros del edit (24 fps)
  --no-full              sin el archivo completo
  --no-individual        sin los archivos individuales
  --workers 4            Chromium en paralelo (el completo se parte en tramos y se une al final)
  --scale 0.25           tamaño relativo a 1920×1080 (para previews rápidos)
  --plan                 solo muestra el plan de render, sin renderizar
  --ffmpeg <ruta>        ffmpeg (o variable FFMPEG_PATH)
  --chrome <ruta>        Chrome/Chromium (o variable CHROME_PATH)
`;

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
const flag = (name: string) => process.argv.includes(`--${name}`);

async function main() {
  if (flag("help") || flag("h")) return console.log(HELP);
  const plan = buildPlanEvacuacion();
  const placements = placementsFromPlan(plan);
  const range = arg("range")?.split(":").map(Number) as [number, number] | undefined;
  const jobs = planJobs(placements, {
    client: "CLEAR_PETROLEUM",
    project: "PLAN_DE_EVACUACION",
    editLength: plan.editLength,
    only: arg("takes")?.split(",").map(Number),
    range,
    full: !flag("no-full"),
    individual: !flag("no-individual"),
  });
  console.log(`${jobs.length} archivos · ${jobs.reduce((a, j) => a + (j.endFrame - j.startFrame), 0)} cuadros a ${FPS} fps`);
  if (flag("plan")) {
    for (const j of jobs) console.log(`  ${j.kind === "full" ? "COMPLETO" : "indiv.  "} ${j.file}  [${j.startFrame}–${j.endFrame})  vacíos: ${emptyFrames(j, placements)}`);
    return;
  }
  const scale = Number(arg("scale") ?? 1);
  const chrome = arg("chrome") ?? findChrome() ?? undefined;
  const workers = Number(arg("workers") ?? 1);
  const t0 = performance.now();
  const doneFrames = new Map<string, number>();
  const results = await renderAll({
    jobs,
    kit: CLEAR_PETROLEUM_KIT,
    placements,
    width: Math.round(1920 * scale),
    chrome,
    workers,
    outDir: arg("out") ?? "render-out",
    ffmpeg: arg("ffmpeg"),
    onProgress: (j, d) => {
      doneFrames.set(j.file, d);
      const all = [...doneFrames.values()].reduce((a, b) => a + b, 0);
      if (all % 24 === 0) process.stdout.write(`\r  ${all} cuadros…`);
    },
  });
  for (const res of results) console.log(`\r✓ ${res.file}  ${res.frames} cuadros (${res.emptyFrames} vacíos) en ${res.seconds.toFixed(1)} s   `);
  console.log(`Listo en ${((performance.now() - t0) / 1000).toFixed(1)} s con ${workers} ${workers === 1 ? "worker" : "workers"}.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
