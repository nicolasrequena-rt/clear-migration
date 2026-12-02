import type { ClientProfile } from "@rt/schema";
import data from "./clear-profile.generated.json";

/**
 * Perfil inicial de Clear Petroleum: marca, la voz clonada del proyecto (spec §7.6) y el material que ya está en la carpeta de
 * medios (manual de marca, hojas de personaje, plates de locación y música). Los archivos se enlazan, no se copian.
 * Sale de `scripts/import-clear-profile.mjs`.
 */
export const CLEAR_PROFILE_SEED = (): Pick<ClientProfile, "brand" | "voice" | "assets"> => structuredClone(data) as Pick<ClientProfile, "brand" | "voice" | "assets">;
