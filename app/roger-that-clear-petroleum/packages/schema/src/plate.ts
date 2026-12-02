import { z } from "zod";

/**
 * Plate: imagen de un lugar que se adjunta a cada first frame para que el entorno sea idéntico de toma a toma (spec §7.3).
 * Inventario → reutilizar → variante → nueva. Se aprueban junto con G2 y viven en la biblioteca del cliente.
 */
export const PlateAction = z.enum(["reutilizar", "variante", "nueva"]);
export type PlateAction = z.infer<typeof PlateAction>;

export const Plate = z.object({
  /** «P9», «P23B»: es lo que figura en `take.plate`. */
  id: z.string().regex(/^P\d{1,3}[A-Za-z]{0,2}$/),
  /** «Cabina de descanso, noche». */
  name: z.string().min(1),
  action: PlateAction,
  /** Prompt en inglés con la fórmula de plate (vista, lugar, 5–9 elementos, luz, espacio libre, frase de estilo y de cierre). */
  prompt: z.string(),
  /** Archivo de la plate (relativo a la carpeta de medios), si ya existe. */
  media: z.string().optional(),
  /** Si viene de la biblioteca del cliente (Ajustes del cliente): id del archivo. La imagen se pide por `/api/clients/:cliente/assets/:id/file`. */
  assetId: z.string().optional(),
  approved: z.boolean().default(false),
});
export type Plate = z.infer<typeof Plate>;
