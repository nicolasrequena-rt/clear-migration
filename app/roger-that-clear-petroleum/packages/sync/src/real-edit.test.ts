import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PLAN } from "@rt/gfx-kits";
import { decodeEnvelope } from "./node";
import { summarize, syncVoices } from "./voice-sync";

/**
 * Integración con el proyecto real (spec F4): ubica las 63 voces de ElevenLabs en el mp4 del edit V01 (6:20) y
 * compara con `PLAN.VST`, los inicios medidos por la sincronización original (confianza 91–99 %).
 * Se saltea si no hay ffmpeg o el Shared Drive no está montado.
 */
const ROOT = process.env.RT_MEDIA_ROOT ?? "H:/Shared drives/028_CLEAR_PETROLEUM";
const PROJECT = `${ROOT}/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION`;
const EDIT = `${PROJECT}/05_ENTREGA/GRAFICAS_RENDER/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_EDIT_V01_CON_GRAFICAS_REFERENCIA.mp4`;
const vo = (n: number) => `${PROJECT}/03_AI/02_VO/ELEVEN_V4/RT_CLEAR_PETROLEUM_PLAN_DE_EVACUACION_VO_S${String(n).padStart(2, "0")}_ELEVENV4_V01.mp3`;

const ffmpeg = process.env.FFMPEG_PATH ?? "ffmpeg";
const hasFfmpeg = spawnSync(ffmpeg, ["-version"]).status === 0;
const ready = hasFfmpeg && existsSync(EDIT) && existsSync(vo(1));
const suite = ready ? describe : describe.skip;

suite("sync con el edit V01 real", () => {
  it(
    "reproduce los inicios de voz del edit original",
    async () => {
      const edit = await decodeEnvelope(EDIT);
      const takes = Array.from({ length: 63 }, (_, i) => i + 1);
      const voices = [];
      for (const n of takes) voices.push({ take: n, envelope: await decodeEnvelope(vo(n)) });

      // Búsqueda en todo el edit, sin pista de dónde está cada voz.
      const res = syncVoices(edit, voices);
      const s = summarize(res);

      // El motor original mide VST a partir del inicio de la voz; tolerancia de 4 cuadros (0,17 s).
      const off = res.map((r) => (r.voiceStart / 24 - PLAN.VST[r.take - 1]!) * 24);
      const bad = res.filter((_, i) => Math.abs(off[i]!) > 4).map((r) => `T${r.take} ${off[r.take - 1]!.toFixed(1)}f conf ${r.confidence.toFixed(2)}`);
      console.log(`sync: ${s.ok}/${s.total} sin revisión · conf media ${s.mean.toFixed(3)} · mín ${s.min.toFixed(3)} · fuera de 4 cuadros: ${bad.join(", ") || "ninguna"}`);

      expect(bad).toEqual([]);
      expect(s.mean).toBeGreaterThan(0.85);
    },
    300_000,
  );
});
