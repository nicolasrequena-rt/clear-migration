import { ClientStoreError } from "@/lib/client-store";

/** Respuesta de error de las rutas de clientes: los errores de validación llevan su mensaje; el resto no filtra detalles. */
export function fail(e: unknown): Response {
  if (e instanceof ClientStoreError) return Response.json({ error: "REJECTED", message: e.message }, { status: e.status });
  return Response.json({ error: "SERVER_ERROR", message: "No se pudo guardar. Probá de nuevo." }, { status: 500 });
}
