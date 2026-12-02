import { CLEAR_PROFILE_SEED } from "@rt/fixtures";
import { DEFAULT_MEDIA_ROOT } from "@/lib/media-path";
import type { ProfileDefaults } from "@/lib/client-store";

export const mediaRoot = (): string => process.env.RT_MEDIA_ROOT ?? DEFAULT_MEDIA_ROOT;

const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * Valores con los que se crea el perfil de un cliente la primera vez. Clear Petroleum arranca con su material de la carpeta
 * de medios; los demás con el color que tiene el cliente en la app (viaja en `?primary=` y `?secondary=`).
 */
export function defaultsFor(clientId: string, params: URLSearchParams): ProfileDefaults {
  if (clientId === "clear-petroleum") return { primary: "#D41920", secondary: "#003745", seed: CLEAR_PROFILE_SEED };
  const primary = params.get("primary");
  const secondary = params.get("secondary");
  return { primary: primary && HEX.test(primary) ? primary : "#6B7280", secondary: secondary && HEX.test(secondary) ? secondary : undefined };
}
