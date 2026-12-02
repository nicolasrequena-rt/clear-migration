"use client";

import type Anthropic from "@anthropic-ai/sdk";
import { create } from "zustand";
import type { ActionSummary, AssistantAction } from "@rt/core";
import type { Project } from "@rt/schema";
import type { ChatResponse } from "@/app/api/chat/route";

export type ProposalStatus = "pending" | "applied" | "dismissed" | "error";

export interface ProposalView {
  id: string;
  name: string;
  action: AssistantAction;
  summary: ActionSummary;
  status: ProposalStatus;
  note?: string;
}

export interface ChatItem {
  id: string;
  role: "user" | "assistant" | "error";
  text: string;
  attachment?: string;
  proposals?: ProposalView[];
}

interface Thread {
  history: Anthropic.MessageParam[];
  items: ChatItem[];
  /** Herramientas del último mensaje del asistente que esperan resultado. */
  lastUseIds: string[];
  pendingResults: Record<string, { content: string; is_error?: boolean }>;
  busy: boolean;
  /** Error de configuración (sin clave): se muestra como aviso fijo. */
  setupError?: string;
  usage: { input: number; output: number };
}

const empty = (): Thread => ({ history: [], items: [], lastUseIds: [], pendingResults: {}, busy: false, usage: { input: 0, output: 0 } });

export interface SendInput {
  gate: string;
  text: string;
  model: string;
  overrides: Record<string, string>;
  project: Project;
  clientName: string;
  rules: string[];
  /** PDF a adjuntar a este mensaje. */
  pdf?: { name: string; base64: string };
}

interface ChatState {
  threads: Record<string, Thread>;
  send: (key: string, input: SendInput) => Promise<void>;
  setProposal: (key: string, itemId: string, proposalId: string, patch: Partial<Pick<ProposalView, "status" | "note">>) => void;
  clear: (key: string) => void;
}

let seq = 0;
const uid = () => `m${++seq}_${Math.random().toString(36).slice(2, 7)}`;

const patchThread = (s: ChatState, key: string, fn: (t: Thread) => Thread): Partial<ChatState> => ({ threads: { ...s.threads, [key]: fn(s.threads[key] ?? empty()) } });

/** Un hilo de chat por proyecto y puerta (en memoria: se pierde al recargar). */
export const useChat = create<ChatState>()((set, get) => ({
  threads: {},

  setProposal: (key, itemId, proposalId, patch) =>
    set((s) => patchThread(s, key, (t) => ({ ...t, items: t.items.map((it) => (it.id === itemId ? { ...it, proposals: it.proposals?.map((p) => (p.id === proposalId ? { ...p, ...patch } : p)) } : it)) }))),

  clear: (key) => set((s) => patchThread(s, key, () => empty())),

  send: async (key, input) => {
    const before = get().threads[key] ?? empty();
    if (before.busy) return;

    // Resultados de las herramientas del turno anterior: lo aplicado, lo descartado y las lecturas.
    const lastItem = [...before.items].reverse().find((i) => i.role === "assistant");
    const state = new Map((lastItem?.proposals ?? []).map((p) => [p.id, p]));
    const results: Anthropic.ToolResultBlockParam[] = before.lastUseIds.map((id) => {
      const p = state.get(id);
      const pre = before.pendingResults[id];
      if (pre) return { type: "tool_result", tool_use_id: id, content: pre.content, is_error: pre.is_error };
      if (!p) return { type: "tool_result", tool_use_id: id, content: "Sin resultado." };
      const text = p.status === "applied" ? "Aplicado por la persona." : p.status === "dismissed" ? "La persona descartó esta propuesta." : p.status === "error" ? `No se pudo aplicar: ${p.note ?? "error"}` : "La persona todavía no la revisó y siguió con otro pedido.";
      return { type: "tool_result", tool_use_id: id, content: text, is_error: p.status === "error" };
    });

    const content: Anthropic.ContentBlockParam[] = [...results];
    if (input.pdf) content.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: input.pdf.base64 }, title: input.pdf.name });
    content.push({ type: "text", text: input.text });
    const userMsg: Anthropic.MessageParam = { role: "user", content };

    const userItem: ChatItem = { id: uid(), role: "user", text: input.text, attachment: input.pdf?.name };
    set((s) => patchThread(s, key, (t) => ({ ...t, busy: true, setupError: undefined, items: [...t.items, userItem] })));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gate: input.gate, model: input.model, overrides: input.overrides, messages: [...before.history, userMsg], clientName: input.clientName, rules: input.rules, project: input.project }),
      });
      const data = (await res.json()) as ChatResponse & { error?: string; message?: string };
      if (!res.ok) {
        const setup = data.error === "NO_API_KEY";
        set((s) =>
          patchThread(s, key, (t) => ({
            ...t,
            busy: false,
            setupError: setup ? data.message : undefined,
            items: setup ? t.items.filter((i) => i.id !== userItem.id) : [...t.items, { id: uid(), role: "error", text: data.message ?? "No pude hablar con el asistente." }],
          })),
        );
        return;
      }
      const lastAssistant = [...data.appended].reverse().find((m) => m.role === "assistant");
      const useIds = Array.isArray(lastAssistant?.content) ? lastAssistant!.content.filter((b): b is Anthropic.ToolUseBlockParam => b.type === "tool_use").map((b) => b.id) : [];
      const item: ChatItem = {
        id: uid(),
        role: "assistant",
        text: data.text,
        proposals: data.proposals.map((p) => ({ id: p.id, name: p.name, action: p.action, summary: p.summary, status: "pending" as const })),
      };
      set((s) =>
        patchThread(s, key, (t) => ({
          ...t,
          busy: false,
          history: [...before.history, userMsg, ...data.appended],
          items: [...t.items, item],
          lastUseIds: useIds,
          pendingResults: data.pendingResults,
          usage: { input: t.usage.input + data.usage.input, output: t.usage.output + data.usage.output },
        })),
      );
    } catch (e) {
      set((s) => patchThread(s, key, (t) => ({ ...t, busy: false, items: [...t.items, { id: uid(), role: "error", text: e instanceof Error ? e.message : "No pude hablar con el asistente." }] })));
    }
  },
}));
