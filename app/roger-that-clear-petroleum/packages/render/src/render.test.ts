import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { buildPlanEvacuacion, CLEAR_PETROLEUM_KIT } from "@rt/gfx-kits";
import { activeAt, emptyFrames, fullName, individualName, placementsFromPlan, planJobs, slugName, FPS } from "./jobs";
import { proresArgs } from "./ffmpeg";
import { findChrome, openRenderer, runJob, type Renderer } from "./renderer";

const plan = buildPlanEvacuacion();
const placements = placementsFromPlan(plan);
const naming = { client: "CLEAR_PETROLEUM", project: "PLAN_DE_EVACUACION" };

describe("planificación del render (pura)", () => {
  it("el archivo completo cubre todo el edit: 9.121 cuadros = 6:20 a 24 fps (spec §11.1)", () => {
    const [full] = planJobs(placements, { ...naming, editLength: plan.editLength, individual: false });
    expect(full!.kind).toBe("full");
    expect(full!.endFrame - full!.startFrame).toBe(9121);
    expect(full!.file).toBe("RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_GRAFICAS_COMPLETO_ALPHA_PRORES4444_V01.mov");
  });

  it("un individual por momento, con los nombres de entrega del Apéndice C", () => {
    const jobs = planJobs(placements, { ...naming, editLength: plan.editLength, full: false });
    expect(jobs).toHaveLength(56);
    const t18 = jobs.find((j) => j.file.includes("_T18_"))!;
    expect(t18.file).toBe("RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_GFX_T18_RESPALDO-LEGAL_PRORES4444.mov");
    expect(t18.layers).toEqual(["T18"]);
  });

  it("solo las tomas pedidas y solo el rango pedido", () => {
    const jobs = planJobs(placements, { ...naming, editLength: plan.editLength, only: [18, 26], range: [2000, 2100] });
    // completo (T18+T26) e individual de T18; el de T26 cae fuera del rango y no se genera.
    expect(jobs.map((j) => j.layers.join())).toEqual(["T18,T26", "T18"]);
    for (const j of jobs) {
      expect(j.startFrame).toBeGreaterThanOrEqual(2000);
      expect(j.endFrame).toBeLessThanOrEqual(2100);
    }
  });

  it("nombres: sin acentos, en mayúsculas y con guiones", () => {
    expect(slugName("Ley · Decreto · ISO")).toBe("LEY-DECRETO-ISO");
    expect(slugName("¿Qué es? Conocé el plan")).toBe("QUE-ES-CONOCE-EL-PLAN");
    expect(fullName({ ...naming, version: "V03" })).toContain("_V03.mov");
    expect(individualName(placements.find((p) => p.take === 1)!, naming)).toContain("_GFX_T01_");
  });

  it("momentos activos por cuadro: ventana [inicio − .05 s, fin] y `t` local", () => {
    const p = placements.find((x) => x.take === 18)!;
    expect(activeAt(placements, ["T18"], p.start - 0.06)).toEqual([]);
    expect(activeAt(placements, ["T18"], p.start - 0.04)).toHaveLength(1);
    expect(activeAt(placements, ["T18"], p.start + 1)[0]!.t).toBeCloseTo(1, 9);
    expect(activeAt(placements, ["T18"], p.end + 0.01)).toEqual([]);
  });

  it("hay cuadros vacíos que se escriben transparentes sin dibujar (el original: 1.272 en el completo)", () => {
    const [full] = planJobs(placements, { ...naming, editLength: plan.editLength, individual: false });
    const e = emptyFrames(full!, placements);
    expect(e).toBeGreaterThan(500);
    expect(e).toBeLessThan(full!.endFrame);
  });

  it("ffmpeg: ProRes 4444 con alfa, yuva444p10le, vendor apl0 y Rec.709", () => {
    const a = proresArgs({ fps: FPS, out: "x.mov" }).join(" ");
    expect(a).toContain("-c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0");
    expect(a).toContain("-colorspace bt709");
    expect(a).toContain("-framerate 24");
  });
});

// ---- integración: Chromium + ffmpeg reales (se saltea si no están instalados) ----

const ffmpeg = process.env.FFMPEG_PATH ?? "ffmpeg";
const hasFfmpeg = spawnSync(ffmpeg, ["-version"]).status === 0;
const chrome = findChrome();
const integration = hasFfmpeg && chrome ? describe : describe.skip;

integration("render real (Chromium headless + ffmpeg)", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rt-render-"));
  let r: Renderer | null = null;
  const t18 = placements.find((p) => p.take === 18)!;
  const sha = (b: Buffer) => crypto.createHash("sha256").update(b).digest("hex");

  afterAll(async () => {
    await r?.close();
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it("el mismo cuadro da exactamente los mismos bytes (render determinista)", async () => {
    r = await openRenderer({ kit: CLEAR_PETROLEUM_KIT, placements, width: 480 });
    const T = t18.start + 4;
    const a = await r.frame(["T18"], T);
    await r.frame(["T18"], t18.start + 1); // pasa por otro instante
    const b = await r.frame(["T18"], T);
    expect(sha(a)).toBe(sha(b));
    expect(a.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a"); // PNG
  }, 120_000);

  it("usa la tipografía de la marca (Montserrat instalada) y un cuadro vacío es transparente", async () => {
    expect(r!.fontOk, "Instalá Montserrat para renderizar").toBe(true);
    const blank = await r!.frame(null, 0.5);
    expect(blank.length).toBeLessThan(2000);
  }, 60_000);

  it("escribe un .mov ProRes 4444 con alfa del tamaño pedido", async () => {
    const f0 = Math.round((t18.start + 3.5) * FPS);
    const [job] = planJobs(placements, { ...naming, editLength: plan.editLength, only: [18], full: false, range: [f0, f0 + 12] });
    const res = await runJob(r!, job!, placements, { outDir: tmp, ffmpeg });
    expect(res.frames).toBe(12);
    const file = path.join(tmp, job!.file);
    expect(fs.statSync(file).size).toBeGreaterThan(10_000);

    // ffmpeg informa códec, perfil y tamaño en su cabecera.
    const info = spawnSync(ffmpeg, ["-hide_banner", "-i", file], { encoding: "utf8" }).stderr;
    expect(info).toMatch(/Video: prores .*4444/);
    expect(info).toMatch(/yuva444p/);
    expect(info).toMatch(/480x270/);
    expect(info).toMatch(/24 fps/);

    // El canal alfa existe de verdad: hay píxeles transparentes (fondo) y opacos (la tarjeta).
    const raw = spawnSync(ffmpeg, ["-v", "error", "-i", file, "-vf", "select='eq(n,6)',format=rgba", "-frames:v", "1", "-f", "rawvideo", "-"], { maxBuffer: 1e8 }).stdout;
    expect(raw.length).toBe(480 * 270 * 4);
    let min = 255;
    let max = 0;
    for (let i = 3; i < raw.length; i += 4) {
      min = Math.min(min, raw[i]!);
      max = Math.max(max, raw[i]!);
    }
    expect(min).toBe(0);
    expect(max).toBeGreaterThan(200);
  }, 120_000);
});

describe("tramos para renderizar en paralelo", () => {
  it("splitJob cubre el rango sin huecos ni solapes", async () => {
    const { splitJob } = await import("./jobs");
    const [full] = planJobs(placements, { ...naming, editLength: plan.editLength, individual: false });
    for (const n of [1, 2, 3, 4, 7]) {
      const parts = splitJob(full!, n);
      expect(parts).toHaveLength(n);
      expect(parts[0]!.startFrame).toBe(full!.startFrame);
      expect(parts.at(-1)!.endFrame).toBe(full!.endFrame);
      parts.slice(1).forEach((p, i) => expect(p.startFrame).toBe(parts[i]!.endFrame));
      if (n > 1) expect(parts.every((p) => p.partOf === full!.file)).toBe(true);
    }
  });
});

integration("render en paralelo = render en serie", () => {
  it("2 workers + concat dan exactamente los mismos cuadros que 1 worker", async () => {
    const { renderAll } = await import("./parallel");
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rt-par-"));
    try {
      const t = placements.find((p) => p.take === 18)!;
      const f0 = Math.round((t.start + 2) * FPS);
      const jobs = planJobs(placements, { ...naming, editLength: plan.editLength, individual: false, range: [f0, f0 + 40] });
      const run = async (workers: number, sub: string) => {
        await renderAll({ jobs, kit: CLEAR_PETROLEUM_KIT, placements, width: 480, workers, outDir: path.join(dir, sub), ffmpeg });
        const file = path.join(dir, sub, jobs[0]!.file);
        const raw = spawnSync(ffmpeg, ["-v", "error", "-i", file, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1e9 }).stdout;
        return { frames: raw.length / (480 * 270 * 4), hash: crypto.createHash("sha256").update(raw).digest("hex") };
      };
      const serial = await run(1, "a");
      const parallel = await run(2, "b");
      expect(serial.frames).toBe(40);
      expect(parallel.frames).toBe(40);
      expect(parallel.hash).toBe(serial.hash);
      expect(fs.readdirSync(path.join(dir, "b")).filter((f) => f.includes("parte"))).toEqual([]); // se borran los tramos
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }, 180_000);
});
