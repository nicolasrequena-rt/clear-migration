/**
 * Archivo de origen (PDF/PPT del cliente) que se eligió al crear un proyecto.
 * Vive solo en memoria de la pestaña: el chat de G1 lo adjunta para generar el guion. (El almacenamiento S3 llega en la fase F0.)
 */
const files = new Map<string, File>();

export const rememberSource = (slug: string, file: File): void => void files.set(slug, file);
export const sourceFor = (slug: string): File | undefined => files.get(slug);
export const forgetSource = (slug: string): void => void files.delete(slug);

/** Lee un archivo como base64 (sin el prefijo `data:`). */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(r.error);
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.readAsDataURL(file);
  });
}
