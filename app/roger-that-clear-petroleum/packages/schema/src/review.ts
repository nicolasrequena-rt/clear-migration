import { z } from "zod";

/**
 * Revisión del cliente (spec §7.2): un link firmado, sin cuenta, de solo lectura con comentarios y «Aprobar contenido técnico».
 * El link muestra una **copia** del guion del momento en que se creó; las respuestas se guardan aparte y la app del productor las trae.
 */
export const ReviewSnapshot = z.object({
  title: z.string().min(1).max(200),
  clientName: z.string().min(1).max(120),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  deep: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  takes: z
    .array(z.object({ shotId: z.string().max(20), module: z.string().max(160), title: z.string().max(200), narration: z.string().max(2000), seconds: z.number().positive().max(60) }))
    .min(1)
    .max(300),
});
export type ReviewSnapshot = z.infer<typeof ReviewSnapshot>;

export const ReviewComment = z.object({
  id: z.string(),
  /** Código de toma (SC01-03) o null si es un comentario general. */
  shotId: z.string().nullable(),
  author: z.string(),
  body: z.string(),
  at: z.string(),
});
export type ReviewComment = z.infer<typeof ReviewComment>;

export const ReviewApproval = z.object({ at: z.string(), name: z.string() });
export type ReviewApproval = z.infer<typeof ReviewApproval>;

/** Lo que el cliente respondió hasta ahora. */
export const ReviewResponses = z.object({
  comments: z.array(ReviewComment),
  approval: ReviewApproval.nullable(),
  expiresAt: z.string(),
});
export type ReviewResponses = z.infer<typeof ReviewResponses>;

/** El link que creó el productor, guardado en el proyecto. */
export const ProjectReview = z.object({
  token: z.string(),
  createdAt: z.string(),
  expiresAt: z.string(),
  approvedAt: z.string().nullable().default(null),
  approvedBy: z.string().nullable().default(null),
  /** Cantidad de tomas que tenía el guion al crear el link (para avisar si cambió después). */
  takes: z.number().int().nonnegative(),
});
export type ProjectReview = z.infer<typeof ProjectReview>;
