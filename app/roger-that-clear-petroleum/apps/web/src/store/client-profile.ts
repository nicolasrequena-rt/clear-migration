"use client";

import { create } from "zustand";
import type { ClientAsset, ClientAssetKind, ClientAssetPatch, ClientProfile, ClientProfilePatch } from "@rt/schema";
import type { ClientRec } from "@/store/studio";

/** URL de un archivo del cliente. `w` pide una miniatura (imágenes). */
export const assetUrl = (clientId: string, assetId: string, w?: number): string => `/api/clients/${encodeURIComponent(clientId)}/assets/${assetId}/file${w ? `?w=${w}` : ""}`;

type Entry = { status: "loading" | "ready" | "error"; profile?: ClientProfile; error?: string };

export interface UploadFields {
  kind: ClientAssetKind;
  file: File;
  name?: string;
  code?: string;
  description?: string;
  variant?: "A" | "B";
  role?: "intro" | "final" | "loop" | "otro";
}

interface State {
  profiles: Record<string, Entry>;
  load: (c: ClientRec, force?: boolean) => Promise<void>;
  saveSettings: (c: ClientRec, patch: ClientProfilePatch) => Promise<{ ok: boolean; error?: string }>;
  upload: (c: ClientRec, u: UploadFields) => Promise<{ ok: boolean; asset?: ClientAsset; error?: string }>;
  updateAsset: (c: ClientRec, assetId: string, patch: ClientAssetPatch) => Promise<{ ok: boolean; error?: string }>;
  removeAsset: (c: ClientRec, assetId: string) => Promise<{ ok: boolean; error?: string }>;
}

/** El color del cliente viaja en la consulta para que el servidor cree el perfil con él la primera vez. */
const base = (c: ClientRec): string => `/api/clients/${encodeURIComponent(c.id)}`;
const qs = (c: ClientRec): string => `?primary=${encodeURIComponent(c.accent)}${c.deep ? `&secondary=${encodeURIComponent(c.deep)}` : ""}`;

async function call<T>(url: string, init?: RequestInit): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
  try {
    const r = await fetch(url, init);
    const data = (await r.json()) as T & { message?: string };
    return r.ok ? { ok: true, data } : { ok: false, error: data.message ?? "No se pudo completar la acción." };
  } catch {
    return { ok: false, error: "No hay conexión con el servidor." };
  }
}

/**
 * Perfiles de cliente (Ajustes del cliente). La verdad está en el servidor (`apps/web/.data/clients/`); acá hay una copia para que
 * el resto de la app (shot list, voz, música) lea sin esperar. No se persiste en el navegador.
 */
export const useClientProfile = create<State>()((set, get) => ({
  profiles: {},

  load: async (c, force = false) => {
    const cur = get().profiles[c.id];
    if (!force && (cur?.status === "ready" || cur?.status === "loading")) return;
    set((s) => ({ profiles: { ...s.profiles, [c.id]: { ...s.profiles[c.id], status: "loading" } } }));
    const r = await call<ClientProfile>(`${base(c)}${qs(c)}`, { cache: "no-store" });
    set((s) => ({ profiles: { ...s.profiles, [c.id]: r.ok ? { status: "ready", profile: r.data } : { status: "error", error: r.error } } }));
  },

  saveSettings: async (c, patch) => {
    const r = await call<ClientProfile>(`${base(c)}${qs(c)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
    if (r.ok) set((s) => ({ profiles: { ...s.profiles, [c.id]: { status: "ready", profile: r.data } } }));
    return r.ok ? { ok: true } : { ok: false, error: r.error };
  },

  upload: async (c, u) => {
    const form = new FormData();
    form.set("file", u.file);
    form.set("kind", u.kind);
    for (const k of ["name", "code", "description", "variant", "role"] as const) if (u[k]) form.set(k, u[k]!);
    const r = await call<{ profile: ClientProfile; asset: ClientAsset }>(`${base(c)}/assets${qs(c)}`, { method: "POST", body: form });
    if (r.ok) set((s) => ({ profiles: { ...s.profiles, [c.id]: { status: "ready", profile: r.data.profile } } }));
    return r.ok ? { ok: true, asset: r.data.asset } : { ok: false, error: r.error };
  },

  updateAsset: async (c, assetId, patch) => {
    const r = await call<ClientProfile>(`${base(c)}/assets/${assetId}${qs(c)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
    if (r.ok) set((s) => ({ profiles: { ...s.profiles, [c.id]: { status: "ready", profile: r.data } } }));
    return r.ok ? { ok: true } : { ok: false, error: r.error };
  },

  removeAsset: async (c, assetId) => {
    const r = await call<ClientProfile>(`${base(c)}/assets/${assetId}${qs(c)}`, { method: "DELETE" });
    if (r.ok) set((s) => ({ profiles: { ...s.profiles, [c.id]: { status: "ready", profile: r.data } } }));
    return r.ok ? { ok: true } : { ok: false, error: r.error };
  },
}));

/** El perfil ya cargado de un cliente (o undefined mientras no llegó). */
export const profileOf = (profiles: Record<string, Entry>, clientId: string): ClientProfile | undefined => profiles[clientId]?.profile;
