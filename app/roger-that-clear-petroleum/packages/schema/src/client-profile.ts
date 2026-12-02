import { z } from "zod";

/**
 * Perfil de un cliente (Ajustes del cliente): lo que se carga una vez y se reutiliza en todos sus videos. Marca (colores, logo y
 * manual), hojas de personaje, plates de locación, la voz de ElevenLabs y las pistas de música. Los archivos viven en el
 * servidor; acá solo van los datos y la referencia a cada archivo.
 *
 * **El manual de marca nunca sale del servidor**: no se le manda a ningún modelo ni servicio externo (spec §7.1).
 */

export const CLIENT_ASSET_KINDS = ["manual", "logo", "character", "plate", "music"] as const;
export const ClientAssetKind = z.enum(CLIENT_ASSET_KINDS);
export type ClientAssetKind = z.infer<typeof ClientAssetKind>;

const Hex = z.string().regex(/^#[0-9a-fA-F]{6}$/);

export const ClientAsset = z.object({
  id: z.string().regex(/^[0-9a-f]{12}$/),
  kind: ClientAssetKind,
  /** «Yamila», «Cabina de descanso, noche», «Intro tensa». */
  name: z.string().min(1).max(120),
  /** Plates: id corto («P9»). Es el que usa el shot list y `take.plate`. */
  code: z
    .string()
    .regex(/^P\d{1,3}[A-Za-z]{0,2}$/)
    .optional(),
  /** Personajes: ancla literal del prompt. Plates: prompt de la plate. Música: nota. */
  description: z.string().max(4000).optional(),
  /** Personajes: hoja A (turnaround de cuerpo) o B (rostro). */
  variant: z.enum(["A", "B"]).optional(),
  /** Música: para qué sirve en el video. */
  role: z.enum(["intro", "final", "loop", "otro"]).optional(),
  /** Duración en segundos (música), si se pudo medir. */
  durationSec: z.number().positive().optional(),
  file: z.object({
    /** `upload`: guardado en el servidor. `media`: archivo que ya está en la carpeta de medios (no se copia). */
    source: z.enum(["upload", "media"]),
    /** `upload`: nombre del archivo guardado. `media`: ruta relativa a la carpeta de medios. */
    path: z.string().min(1),
    mime: z.string(),
    size: z.number().int().nonnegative(),
    /** Nombre original, para mostrar y para la descarga. */
    originalName: z.string(),
  }),
  addedAt: z.string(),
});
export type ClientAsset = z.infer<typeof ClientAsset>;

export const ClientBrand = z.object({
  /** Color principal (acento de toda la interfaz del cliente). */
  primary: Hex,
  /** Color profundo (avatar, fondos del brand kit). */
  secondary: Hex.optional(),
  /** Tipografía de títulos de las gráficas. */
  fontDisplay: z.string().max(80).optional(),
});
export type ClientBrand = z.infer<typeof ClientBrand>;

export const ClientVoice = z.object({
  /** ID de la voz en ElevenLabs (clonada o de la biblioteca). */
  id: z.string().max(80).nullable(),
  /** Nombre para mostrar. */
  name: z.string().max(120).nullable(),
  /** Modelo de ElevenLabs. **[A CONFIRMAR]** el nombre del modelo en la API pública. */
  model: z.string().max(60),
});
export type ClientVoice = z.infer<typeof ClientVoice>;

export const ClientProfile = z.object({
  clientId: z.string().regex(/^[a-z0-9][a-z0-9-]{0,59}$/),
  version: z.literal(1),
  brand: ClientBrand,
  voice: ClientVoice,
  assets: z.array(ClientAsset),
  updatedAt: z.string(),
});
export type ClientProfile = z.infer<typeof ClientProfile>;

/** Cambios que acepta `PATCH /api/clients/:id`. */
export const ClientProfilePatch = z.object({
  brand: ClientBrand.partial().optional(),
  voice: ClientVoice.partial().optional(),
});
export type ClientProfilePatch = z.infer<typeof ClientProfilePatch>;

/** Metadatos editables de un asset. */
export const ClientAssetPatch = ClientAsset.pick({ name: true, code: true, description: true, variant: true, role: true, durationSec: true }).partial();
export type ClientAssetPatch = z.infer<typeof ClientAssetPatch>;

/** Qué acepta cada tipo de archivo y hasta cuánto. */
export const ASSET_RULES: Record<ClientAssetKind, { label: string; exts: string[]; maxMB: number }> = {
  manual: { label: "Manual de marca", exts: [".pdf"], maxMB: 60 },
  logo: { label: "Logo", exts: [".svg", ".png"], maxMB: 8 },
  character: { label: "Hoja de personaje", exts: [".png", ".jpg", ".jpeg", ".webp"], maxMB: 25 },
  plate: { label: "Plate de locación", exts: [".png", ".jpg", ".jpeg", ".webp"], maxMB: 25 },
  music: { label: "Pista de música", exts: [".mp3", ".wav"], maxMB: 120 },
};

export const MIME_BY_EXT: Record<string, string> = {
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
};

/** Valor inicial de un cliente nuevo. */
export function emptyClientProfile(clientId: string, primary: string, secondary?: string, now = new Date().toISOString()): ClientProfile {
  return { clientId, version: 1, brand: { primary, ...(secondary ? { secondary } : {}) }, voice: { id: null, name: null, model: "eleven_v4" }, assets: [], updatedAt: now };
}
