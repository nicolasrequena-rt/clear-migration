"use client";

import Link from "next/link";
import { useEffect } from "react";
import { formatTimecode } from "@rt/schema";
import { Button, Modal, Status, useToast } from "@rt/ui";
import { clientMediaRef } from "@/lib/media-path";
import { assetUrl, useClientProfile } from "@/store/client-profile";
import { useActiveClient, useStudio } from "@/store/studio";

const ROLE: Record<string, string> = { intro: "Intro", final: "Final", loop: "Loop", otro: "Otro" };
const mmss = (s?: number): string => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "sin medir");

/**
 * Música del cliente en el edit: se elige una pista de su biblioteca (Ajustes del cliente), se escucha y se agrega a A2 en el
 * cabezal, con -14 dB y fundido de salida. Después se mueve o recorta como cualquier clip.
 */
export function MusicPickerModal({ open, onClose, head }: { open: boolean; onClose: () => void; head: number }) {
  const client = useActiveClient();
  const load = useClientProfile((s) => s.load);
  const entry = useClientProfile((s) => s.profiles[client.id]);
  const addMusic = useStudio((s) => s.addMusic);
  const toast = useToast();
  const tracks = (entry?.profile?.assets ?? []).filter((a) => a.kind === "music");

  useEffect(() => {
    if (open) void load(client);
  }, [open, client, load]);

  return (
    <Modal open={open} onClose={onClose} corners width={720} eyebrow="G5 · Edit" title="Música del cliente" footer={<Button variant="g" onClick={onClose}>Cerrar</Button>}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16, maxHeight: "60vh", overflowY: "auto" }}>
        <p className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          // Se agrega a la pista de música (A2) en el cabezal: {formatTimecode(head)}. Podés deshacer con Ctrl+Z.
        </p>
        {entry?.status === "loading" ? <p className="st s-run">◐ Cargando la biblioteca…</p> : null}
        {entry?.status === "error" ? <Status kind="warn" label={`No se pudo cargar la biblioteca: ${entry.error}`} /> : null}
        {entry?.status === "ready" && tracks.length === 0 ? (
          <p className="note">
            // {client.name} todavía no tiene pistas. <Link href={`/c/${client.id}/settings`} style={{ color: "var(--client-text)" }}>Subilas en Ajustes del cliente</Link>.
          </p>
        ) : null}
        {tracks.map((t) => (
          <article key={t.id} className="panel" style={{ padding: "10px 14px", display: "grid", gridTemplateColumns: "minmax(140px,1fr) 70px 60px minmax(200px,2fr) auto", gap: 10, alignItems: "center" }}>
            <strong style={{ fontSize: 13 }}>{t.name}</strong>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{ROLE[t.role ?? "otro"]}</span>
            <span className="mono" style={{ fontSize: 12 }}>{mmss(t.durationSec)}</span>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <audio controls preload="none" src={assetUrl(client.id, t.id)} aria-label={`Escuchar ${t.name}`} style={{ width: "100%", height: 34 }} />
            <Button
              variant="p"
              size="s"
              onClick={() => {
                addMusic({ trackId: t.id, label: t.name, media: clientMediaRef(client.id, t.id), durationSec: t.durationSec, startFrame: head, gainDb: t.role === "final" ? -18 : -14 });
                toast.push("ok", `«${t.name}» agregada en ${formatTimecode(head)}`);
                onClose();
              }}
            >
              Agregar
            </Button>
          </article>
        ))}
      </div>
    </Modal>
  );
}
