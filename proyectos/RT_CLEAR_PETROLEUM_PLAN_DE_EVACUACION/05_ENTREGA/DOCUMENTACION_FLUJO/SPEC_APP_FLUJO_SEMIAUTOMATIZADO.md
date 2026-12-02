# SPEC · App web de producción de video con IA (semi-automatizada)

**Roger That × clientes de capacitación** · Documento de especificación para construir con **Claude Code**
**Versión:** 0.1 (borrador para validar) · **Origen:** el flujo real con el que se hizo «Tres de la mañana» (Plan de evacuación, Clear Petroleum, 63 tomas, 4:33)
**Mapa visual del flujo:** `FLUJO_DE_TRABAJO_ROGER_THAT_VIDEO_IA.html` (misma carpeta)
**Diseño de interfaz:** `DESIGN_BRIEF_CLAUDE_DESIGN.md` (misma carpeta; es el documento para **Claude Design**). Los tokens y componentes que salgan de ahí se implementan en `packages/ui` (ver §4.3).

> Convención del documento: todo lo que **no pude verificar** (precios en dinero, endpoints, límites, nombres exactos de parámetros de una API) está marcado **[A CONFIRMAR]**. Todo lo que figura sin marca salió de lo que ya hicimos y medimos en el proyecto.

---

## 0. Resumen en 10 líneas

1. La app lleva un video de capacitación desde **un PDF/PPT del cliente** hasta un **paquete de entrega** (XML de Premiere, clips, voces, música, gráficas ProRes 4444 con alfa, mp4 de referencia).
2. El pipeline son **7 etapas** (guion → shot list y plates → first frames → clips → voz y música → edit → gráficas) con **7 puertas de revisión humana (G1–G7)**.
3. Las puertas **obligatorias** son: **G1 Guion, G2 First frames, G5 Edit, G6 Gráficas, G7 Entrega**. G3 (clips) y G4 (voz) pueden pasar solas si el control automático no marca nada.
4. Todo lo generativo (texto, imagen, video, voz, música) pasa por **adaptadores de proveedor** intercambiables; las claves viven solo en el servidor.
5. Las **gráficas animadas** son un motor determinista (`render(t)`) con **12 plantillas** y un **brand kit por cliente**; se editan **texto y timing** en la web y se re-renderizan solo los tramos afectados.
6. Un **timeline simple** (V1 clips, A1 voz, A2 música, G1/G2 gráficas) permite **reacomodar escenas, audio y gráficas**; lo que se mueve arrastra a sus «vinculados» (voz y gráfica de la misma toma).
7. Exportaciones: **Premiere XML** (edit y gráficas), **ProRes 4444 alfa** (completo e individuales), **mp4 de referencia**, **script de After Effects**, **JSON del proyecto**, **SRT**, **ZIP de entrega**.
8. Hosting: web + API en un contenedor, **workers** (ffmpeg y Chromium) aparte, Postgres, Redis, almacenamiento tipo S3.
9. Privacidad: los manuales de marca del cliente **no se suben a servicios de terceros**; solo viajan tokens de marca (colores, tipografías, logo vectorial) que ya extrajimos.
10. Se construye por fases con Claude Code (sección 15): primero el **motor de gráficas + timeline + exportador XML** (lo más valioso y 100 % determinista), después las integraciones generativas.

---

## 1. Objetivo y alcance

### 1.1 Objetivo
Convertir el flujo manual (Claude Code + MCPs + scripts sueltos) en una **aplicación web multiusuario** donde un productor y un editor llevan un video de punta a punta, **revisando solo donde hace falta**, y obtienen archivos listos para Premiere.

### 1.2 Qué incluye (v1)
- Proyecto por video, con cliente, brand kit y reglas de continuidad.
- Generación asistida de: guion, shot list, plates, first frames, prompts de video, clips, voz en off, música.
- Revisión humana con aprobación/rechazo por toma en G1, G2 y (opcional) G3/G4.
- Sincronización voz ↔ edit ↔ gráficas.
- Editor de gráficas (texto y timing) y **timeline simple**.
- Render y exportación (formatos en el resumen, punto 7, y en la sección 11).

### 1.3 Qué NO incluye (v1)
- Edición de video completa (efectos, color, mezcla de audio avanzada): eso sigue en **Premiere**.
- Generar el modelo de IA propio. Se consumen proveedores externos.
- Aprobación legal/técnica del contenido (la hacen HSE / médico de Clear; la app solo registra la aprobación).
- Multi-idioma en v1 (el guion y la voz son español rioplatense; la arquitectura no lo impide).

### 1.4 Usuarios y roles
| Rol | Qué hace | Permisos |
|---|---|---|
| **Admin** | Configura proveedores, presupuestos, brand kits | Todo |
| **Productor** (Nico) | Crea proyectos, aprueba puertas, lanza generaciones | Todo en sus proyectos |
| **Editor** | Trabaja timeline, gráficas, exporta | Editar G5/G6, exportar |
| **Revisor cliente** (HSE de Clear) | Aprueba guion y contenido técnico | Solo lectura + comentarios + botón «aprobar» en G1 (link con token, sin cuenta) |

---

## 2. Principios de diseño (sacados de lo que falló y lo que funcionó)

1. **La verdad es un JSON de proyecto.** Todo (tomas, assets, timeline, gráficas) vive en un esquema versionado; los exportadores son funciones puras sobre ese JSON.
2. **Las puertas son datos, no pantallas.** Cada puerta tiene estado (`pendiente / en revisión / aprobada / rechazada`), responsable, fecha y comentarios. Nada avanza sin su puerta obligatoria.
3. **Validar con código, no a ojo.** Duración total, palabras por segundo, distribución de planos, diff literal voz-vs-guion: son **validadores deterministas** que se ejecutan antes de dejar pasar una puerta.
4. **Gastar con permiso.** Antes de cualquier lote (clips, voces, música) se muestra el **costo estimado** y se pide confirmación; hay un **tope de presupuesto por proyecto**.
5. **Nunca pisar un asset aprobado.** Cada generación crea una **versión** interna (V01, V02…). Qué versión está «activa» se decide en la puerta. Los nombres exportados siguen la convención del cliente (ej. la voz se entrega sin V2: se regenera «en el lugar» y la anterior queda archivada).
6. **Determinismo en gráficas.** `render(t)` produce siempre el mismo cuadro para el mismo `t` y los mismos datos. Eso permite cache, re-render parcial y tests de regresión visual.
7. **Lo que se edita en el timeline arrastra a sus vinculados** (voz y gráfica de la misma toma) salvo que el usuario los desvincule.
8. **Marca del cliente = tokens, no documentos.** El brand kit guarda colores, fuentes, logo SVG y reglas; el PDF original del cliente no se sube.
9. **Corre sin Python.** (Restricción real del equipo: una máquina se reinició con scripts de Python.) Todo el código propio es **TypeScript/Node**; los binarios externos son **ffmpeg** y **Chromium**.

---

## 3. Visión general del pipeline

```
 01 INPUT          02 PLANIFICACIÓN        03 IMAGEN            04 VIDEO
 PDF/PPT  ──►  Guion ─G1─► Shot list ──► Plates ──► First frames ─G2─► Clips ─G3─►
 + brand kit     (63 tomas)  (planos,      (fondos     (Nano Banana)     (Kling 4.0 /
 + feedback                   plates,       sin gente)                    Seedance 2.5)
                              texto)
 05 AUDIO                       06 EDIT                07 GRÁFICAS              08 ENTREGA
 Voz por toma ─G4─►  Sync voz↔edit ─► Timeline ─G5─► Motor gráficas ─G6─►  Paquete ─G7─►
 (ElevenLabs v4)     (cross-corr./STT)  (reacomodar)   (12 plantillas,       (XML, ProRes
 Música (intro+final)                                   texto+timing)         4444, mp4, JSON)
```

### 3.1 Tabla etapa → puerta
| Etapa | Entra | Sale | Puerta | Quién revisa | ¿Obligatoria? |
|---|---|---|---|---|---|
| 1. Guion | PDF/PPT + feedback + tope | guion de N tomas con quizzes | **G1** | Productor + HSE cliente | Sí |
| 2. Shot list + plates | guion aprobado | tabla toma por toma + plates | (dentro de G1/G2) | Productor | Sí (aprobación conjunta con G2) |
| 3. First frames | shot list + plates + fichas | 1 imagen 2K por toma | **G2** | Productor | Sí |
| 4. Clips | frames aprobados | 1 clip por toma | **G3** | Productor | No (auto-pase con QC limpio) |
| 5. Voz y música | guion | 1 toma de voz por toma + 2 músicas | **G4** | Productor | No (auto-pase con QC limpio) |
| 6. Edit | clips + voz + música | timeline + XML | **G5** | Editor | Sí |
| 7. Gráficas | edit sincronizado + textos | overlays + ProRes alfa | **G6** | Productor + Editor | Sí |
| 8. Entrega | todo aprobado | ZIP de entrega | **G7** | Productor | Sí |

---

## 4. Arquitectura

### 4.1 Stack propuesto
| Capa | Elección | Por qué |
|---|---|---|
| Lenguaje | **TypeScript** en todo | Un solo lenguaje, esquemas compartidos (Zod), sin Python |
| Web | **Next.js (App Router) + React** | UI de puertas y editores; SSR para links de revisión |
| Estado de UI (timeline) | **Zustand** + historial propio (undo/redo) | Simple y predecible |
| Drag & drop / timeline | **dnd-kit** + capa propia en `<canvas>`/DOM para clips | Evitar dependencias pesadas de «NLE» |
| Waveforms | **wavesurfer.js** o picos precalculados en servidor | Ver sonido sin cargar el WAV |
| API | **Next.js route handlers** (tRPC o REST) | Un solo deploy en el MVP |
| DB | **PostgreSQL** + **Drizzle ORM** | Relacional; JSONB para el proyecto |
| Colas | **BullMQ + Redis** | Jobs largos con reintentos y progreso |
| Almacenamiento | **S3-compatible** (Cloudflare R2, S3 o MinIO) | Assets pesados (7,4 GB de gráficas en este video) |
| Workers | Node + **ffmpeg** + **Chromium (Playwright)** | Render y transcodificación |
| IA texto | **API de Anthropic** (`claude-sonnet-5-5` para el flujo; `claude-opus-5-5` para guion si hace falta) | Guion, shot list, prompts, QC visual |
| Auth | Auth.js o Clerk **[A CONFIRMAR]** | Roles + links firmados para el cliente |
| Observabilidad | logs estructurados + Sentry **[A CONFIRMAR]** | Seguir jobs y costos |

### 4.2 Diagrama de componentes
```
┌──────────────────────────────── Navegador ─────────────────────────────────┐
│  Puertas G1-G7 · Editor de gráficas · Timeline · Visor de assets · Costos  │
└───────────────▲────────────────────────────────────────────▲───────────────┘
                │ HTTPS (REST/tRPC + SSE de progreso)        │ URLs firmadas (S3)
┌───────────────┴──────────────┐      ┌──────────────────────┴──────────────┐
│  WEB + API (Next.js)         │      │  ALMACENAMIENTO S3                   │
│  auth · proyectos · puertas  │      │  /clientes/{c}/{proyecto}/…          │
│  orquestador de etapas       │◄────►│  plates, frames, clips, voz, música, │
│  adaptadores de proveedor    │      │  gráficas, exportaciones             │
└───────┬───────────┬──────────┘      └──────────────────────▲──────────────┘
        │ SQL       │ jobs (BullMQ)                           │
┌───────▼──────┐  ┌─▼────────────────────────────────────────┴──────────────┐
│ PostgreSQL   │  │ WORKERS                                                  │
│ proyecto,    │  │ · gen-worker  : llama proveedores, descarga y sube       │
│ tomas, jobs, │  │ · media-worker: ffmpeg (proxies, peaks, concat, mp4 ref) │
│ versiones,   │  │ · sync-worker : envolvente de audio / STT / alineación   │
│ costos       │  │ · render-worker: Chromium + ffmpeg (ProRes 4444 alfa)    │
└──────────────┘  └──────────────────────────────────────────────────────────┘
```

### 4.3 Estructura del repositorio (monorepo)
```
rt-video-studio/
├─ CLAUDE.md                      # reglas para Claude Code (ver §15.2)
├─ apps/
│  ├─ web/                        # Next.js: UI + API
│  └─ worker/                     # procesos de cola (gen, media, sync, render)
├─ packages/
│  ├─ schema/                     # Zod: Project, Take, Asset, GfxItem, Timeline…
│  ├─ validators/                 # validadores deterministas (§7.9)
│  ├─ providers/                  # adaptadores: anthropic, magnific, elevenlabs…
│  ├─ gfx-engine/                 # motor render(t) + 12 plantillas
│  ├─ gfx-kits/                   # brand kits (clear-petroleum, …)
│  ├─ ui/                         # tokens.css + componentes (salen de DESIGN_BRIEF_CLAUDE_DESIGN.md)
│  ├─ timeline/                   # modelo y operaciones puras del timeline
│  ├─ exporters/                  # xmeml, ae-jsx, srt, json, zip
│  ├─ sync/                       # voz↔edit, palabras↔gráficas
│  └─ prompts/                    # plantillas de prompts (los 7 skills migrados)
├─ infra/                         # docker-compose, Dockerfiles, IaC
└─ tests/                         # unit, golden-frames, e2e
```

### 4.4 Adaptador de proveedor (patrón único)
Cada proveedor implementa la misma interfaz; la app nunca llama a un SDK desde la UI.

```ts
interface GenProvider<I, O> {
  id: string;                      // "magnific.kling-40", "elevenlabs.tts-v4"…
  estimateCost(input: I): Promise<Cost>;       // créditos y, si se sabe, USD
  submit(input: I, idem: string): Promise<{ providerTaskId: string }>;
  poll(providerTaskId: string): Promise<JobStatus<O>>;   // o webhook
  download(output: O): Promise<ReadableStream>;           // → S3
}
```
- **Idempotencia:** `idem = hash(projectId, takeId, kind, inputs)`; evita pagar dos veces el mismo pedido si el job se reintenta.
- **Reintentos:** exponencial con tope; los fallos del proveedor no consumen presupuesto del proyecto.
- **Mock/Sandbox:** cada adaptador tiene un modo `fake` que devuelve assets de ejemplo (para desarrollar sin gastar).

---

## 5. Máquina de estados y puertas

### 5.1 Estados del proyecto
```
draft → script_gen → G1 → plan_gen → frames_gen → G2 → clips_gen → G3
      → audio_gen → G4 → edit_sync → G5 → gfx_edit → G6 → packaging → G7 → delivered
```
- Cada transición **solo** ocurre si: (a) los validadores de la etapa pasan o el revisor los **acepta con justificación**, y (b) la puerta correspondiente está `aprobada`.
- Una puerta `rechazada` devuelve a la etapa anterior **solo para las tomas marcadas** (no regenera todo).
- Es posible **volver atrás** (p. ej. de G5 a G2 para cambiar un first frame); los assets dependientes quedan marcados `stale` y se listan para regenerar.

### 5.2 Modos de puerta
| Modo | Comportamiento |
|---|---|
| `manual` | Requiere acción explícita del revisor |
| `auto-con-alertas` | Pasa sola si QC automático = 0 banderas; si hay banderas, queda en revisión |
| `bloqueada` | No se puede avanzar (falta presupuesto, falta aprobación del cliente) |

### 5.3 Qué revisa cada puerta (UI)
| Puerta | Pantalla | Acciones por toma | Validadores visibles |
|---|---|---|---|
| **G1 Guion** | Tabla de tomas (locución, plano, duración, texto sobre video) + vista corrida + comentarios del cliente | Editar texto, aprobar/rechazar, pedir reescritura de una toma | Duración ≤ tope; tomas ≤ tope; 3–6 s por toma; ≤ 18 palabras; ≤ 2,8 pal/s; planos seguidos; distribución de planos; sin números de emergencia; terminología (ETS, RCP, DEA, EPP) |
| **G2 First frames** | Grilla de frames con la plate y las fichas usadas | Aprobar, regenerar (editar prompt, cambiar referencias), subir reemplazo | Referencias completas; sin texto legible en frame (QC visual); personajes ≤ 3 por toma |
| **G3 Clips** | Reproductor por toma con el frame de origen al lado | Aprobar, regenerar (confirmar costo), cambiar modelo | Duración correcta; QC visual (deformaciones, gente extra, texto) |
| **G4 Voz** | Reproductor por toma + texto con tags + envolvente | Aprobar, regenerar «más pausada», editar tags | Locución sin tags = guion literal; duración ≤ toma; pal/s; round-trip STT |
| **G5 Edit** | Timeline (sección 9) | Reordenar, recortar, mover audio y música | Duración total; huecos; solapes; audio sin clipping |
| **G6 Gráficas** | Preview sincronizado + editor de texto/timing | Editar texto, mover entrada/salida, cambiar plantilla | Texto dentro de zona segura; ≥ 1 s en pantalla; ≤ 3 bloques simultáneos |
| **G7 Entrega** | Checklist del paquete + descarga | Aprobar y publicar | Todos los archivos presentes; nombres correctos; XML abre |

---

## 6. Modelo de datos

### 6.1 Tablas (resumen)
```sql
client(id, name, brand_kit_id, continuity_rules jsonb)
brand_kit(id, client_id, version, tokens jsonb, logo_svg_asset_id, fonts jsonb)
project(id, client_id, title, slug, status, settings jsonb, budget_credits, spent_credits)
source_doc(id, project_id, kind, asset_id, notes)              -- PDF/PPT, feedback
take(id, project_id, n, shot_id, module, seconds, shot_type, camera,
     narration text, location_plate_code, characters text[], on_screen_text jsonb,
     status, stale bool)
asset(id, project_id, take_id null, kind, version, storage_key, mime, bytes,
      meta jsonb, provider, job_id, active bool, created_at)
job(id, project_id, kind, provider, input jsonb, output_asset_id, status,
    cost_credits, idem_key, error, created_at, finished_at)
gate(id, project_id, code, mode, status, reviewer_id, decided_at, comment)
comment(id, project_id, take_id null, author_id, body, resolved)
gfx_item(id, project_id, take_id, template, props jsonb, timing jsonb, version)
timeline(id, project_id, version, data jsonb, created_by)       -- ver §9.3
export(id, project_id, kind, asset_id, timeline_version, params jsonb)
```
`asset.kind` ∈ `source_pdf, plate, character_sheet, first_frame, clip, vo, music, edit_ref, gfx_individual, gfx_full, xml, jsx, zip, mp4_ref, thumb, proxy, peaks`.

### 6.2 Esquema de toma (JSON, Zod-compartido)
```json
{
  "n": 18,
  "shotId": "SC03-18",
  "module": "Marco legal",
  "seconds": 5,
  "shotType": "Primer plano · 85mm",
  "camera": "Dolly in suave",
  "narration": "La ley y el decreto te obligan. La ISO te guía.",
  "plate": "P5",
  "characters": ["Gabriela"],
  "onScreenText": [{ "type": "LIST", "text": "Ley · Decreto · ISO", "trigger": "ley" }],
  "refs": ["FO1:turnaround", "plate:P5"],
  "continuity": ["nocturna:mameluco"]
}
```

### 6.3 Reglas de continuidad por proyecto
Cada cliente/proyecto guarda reglas que se **inyectan en los prompts** y se **validan** en G2. Ejemplo real de este proyecto: *tomas nocturnas → mameluco (no camperas); moto con jinete de contextura grande*. La app tiene una lista editable de reglas con alcance (`todas`, `módulo X`, `tomas a–b`) y un validador que avisa si un prompt de frame no las menciona.

---

## 7. Etapas en detalle

> Para cada etapa: **entrada → proceso → salida → control → revisión humana → costo**. Los modelos y precios son los que usamos; se pueden cambiar por configuración.

### 7.1 Etapa 0 · Base de marca (una vez por cliente)
- **Entrada:** logo (SVG/PDF), paleta, tipografías, estilo de movimiento.
- **Proceso:** el usuario carga **tokens**. Si solo hay PDF del logo, herramienta local (no externa) que extrae los trazados vectoriales. *Aprendizaje:* los paths de un PDF traen **matrices de transformación completas** (CTM) y cierres implícitos; hay que aplicarlas, y el `<use>` de SVG necesita `width/height` explícitos o el logo desaparece.
- **Salida:** `brand_kit` versionado (ver §10.2).
- **Ejemplo Clear Petroleum:** Pantone 1805C `#D41920`, 5463C `#003745`, Montserrat, logo vectorial (versión color y versión blanca).
- **Privacidad:** el manual de marca **no se sube** a servicios externos (por eso no usamos el MCP de Adobe para esto).

### 7.2 Etapa 1 · Guion (PPT/PDF → guion)
- **Entrada:** PDF/PPT del cliente, feedback del cliente, tope de duración y de tomas, cast pedido.
- **Proceso:** Claude (API) con la plantilla `prompts/01-guion.md` (migración del skill *PPT → Guion*): intake por lámina, variables y supuestos, objetivos, historia, módulos, tomas (3–6 s, ≤ 18 palabras), quizzes, evaluación, checklist, certificación, cobertura y preguntas abiertas.
- **Salida:** `guion.md` + filas `take` (n, segundos, locución, plano tentativo, texto sobre video).
- **Control automático (validadores §7.9):** todo lo de la fila «G1» de §5.3.
- **Revisión humana G1:** el productor edita; el **revisor cliente** recibe un link firmado de solo lectura con comentarios y botón «Aprobar contenido técnico».
- **Costo:** solo tokens de LLM (centavos).
- **Reglas que ya nos corrigieron:** respetar el tope duro; narrador en 3.ª persona con voseo; sin números de emergencia; «ETS» y no «ITS»; la emergencia inicial no ocurre en exteriores *(pedido de este proyecto → regla del proyecto)*.

### 7.3 Etapa 2 · Shot list y plates
- **Shot list:** Claude convierte el guion en la tabla maestra (Shot ID, plano/lente, cámara, locución literal, lugar, personajes, referencias, texto sobre video) con las reglas de continuidad y variedad (máx. 2 planos iguales seguidos, ≤ 3 personajes interactuando, distribución 15/35/30/20 ±2).
- **Plates:** inventario → reutilizar → variante → nueva. Prompt en inglés con la **fórmula de plate** (vista, lugar en Chubut, 5–9 elementos, luz, espacio libre, frase de estilo y frase de cierre literales) + **negativo común**.
- **Generación:** imagen 2K con **Nano Banana 2.1** (`imagen-nano-banana-2-1`), **65 créditos** por imagen.
- **Salida:** plates aprobadas en la biblioteca del cliente (se **reutilizan** entre videos).
- **Revisión:** se aprueban junto con G2 (un solo paso para el usuario).

### 7.4 Etapa 3 · First frames (G2)
- **Entrada:** shot list + plate + hojas de personaje (turnaround A / rostro B) + S1/S2 (uniforme / EPP) + reglas de continuidad.
- **Proceso:** por toma, prompt en inglés; imagen 2K con referencias adjuntas. Se generan en lotes con **costo estimado previo**.
- **QC automático (visión de Claude, asesor no bloqueante):** texto legible, manos/dedos, personajes de más, uniforme equivocado, plate distinta.
- **Revisión humana G2:** grilla; aprobar/regenerar por toma. *Versionado:* los frames aprobados pasan a `V01`; las correcciones fueron `V02/V03` (ej. S41, S43, S44, S54, S60 → V03).
- **Costo:** 63 tomas × 65 = **4.095 créditos** por pasada completa (más regeneraciones).

### 7.5 Etapa 4 · Clips de video (G3)
- **Entrada:** frame aprobado + prompt de video (plano, movimiento lento y deliberado, acción única).
- **Modelos usados:**
  - **Kling 4.0** (`kling-40`): sin audio, 720p, **1.520 créditos por clip de 8 s**. Es la base (63 tomas).
  - **Kling 4.0 Omni**: variante alternativa (en el proyecto se generó un segundo set completo; **no está en el costo base**).
  - **Seedance 2.5** (`bytedance-seedance-pro-2.5`): con audio, 720p, **3.520 créditos por clip de 8 s**; para tomas «héroe». *Restricción:* con start-frame **no admite referencias adicionales**.
- **Proceso:** la app envía el frame + prompt; hace *polling*; descarga a S3; genera **proxy 480p**, miniaturas y pico de audio.
- **QC automático:** extraer N cuadros (ffmpeg) y pedir a Claude que marque deformaciones, texto inventado, personajes de más o saltos. *(En el flujo manual lo hacíamos con `video_view_frames`.)*
- **Revisión G3:** lado a lado frame ↔ clip; regenerar con confirmación de costo.
- **Costo:** 63 × 1.520 = **95.760 créditos** + Seedance 13 × 3.520 = **45.760** (opcional) + regeneraciones (5 × 1.520 = 7.600 en este video).

### 7.6 Etapa 5 · Voz y música (G4)
**Voz**
- **Entrada:** guion literal + dirección por tramo (serio, urgente, calmo…).
- **Proceso:** Claude arma el documento de voz (tags, pausas, siglas deletreadas) **sin cambiar una palabra**; un validador compara **texto sin tags = guion**. Luego una llamada por toma a **ElevenLabs** (modelo `eleven_v4`, voz clonada **RT_CLEAR_PETROLEUM_MALE** `YjsM1DmhZqJjoj4T2qy2`). *Una toma por vez.*
- **Control:** duración real ≤ duración de la toma; ritmo 1,6–2,8 pal/s; **round-trip STT** (transcribir la voz generada y comparar con el guion para detectar mala pronunciación o palabras saltadas).
- **Política de versiones:** si una toma sale larga se **regenera más pausada o con menos pausas, nunca se acelera el audio**.
- **Revisión G4:** reproductor por toma; aprobar/regenerar.

**Música**
- **Intro tensa** y **final** (en este proyecto el final es una pista existente larga). Proveedores usados: **ElevenLabs Music v2** (800 créditos por 40 s; 6.000 por 300 s) y **Lyria 3 Pro** (160 créditos, 30–180 s).
- La app genera el **prompt de música** a partir del shot list con tiempos y guarda la pista como asset (`music`), con análisis de envolvente para el *ducking* (§9.6).

### 7.7 Etapa 6 · Edit y sincronización (G5)
Dos caminos:
1. **Auto-armado:** la app construye un edit inicial: clips en orden de toma, voz de cada toma alineada al comienzo, música en A2.
2. **Importar un edit del editor** (como hicimos con `…_V01.mp4` hecho en Premiere): se sube el mp4 (o su audio) y la app calcula **dónde cae cada voz** en ese edit.

**Algoritmo de sincronización voz ↔ edit (probado: 91–99 % de confianza)**
1. Extraer del edit y de cada voz la **envolvente de energía** (ventanas cortas), normalizada.
2. **Correlación cruzada normalizada (NCC)** de la envolvente de cada voz sobre la del edit, acotando la búsqueda a una ventana alrededor del tiempo esperado.
3. Elegir el pico; **confianza** = valor NCC; si < 0,85 pasa a revisión manual.
4. Salida: `voiceStart[take]` y `voiceEnd[take]` en segundos del edit (resolución de cuadro).

**Alternativa recomendada en la web:** como la voz la generamos nosotros, pedimos **timestamps por palabra** (STT de ElevenLabs con word timestamps **[A CONFIRMAR parámetros]**) y evitamos NCC; NCC queda para alinear un edit externo.

**Gráficas ↔ palabra:** la palabra gatillo se ubica con los timestamps reales; si no hay, se estima por **posición proporcional de caracteres** dentro de la toma (error típico ±0,3 s).

### 7.8 Etapa 7 · Gráficas (G6)
Ver §10 (motor, plantillas, edición, render).

### 7.9 Validadores deterministas (paquete `validators`)
```ts
sumSeconds(takes) === declaredDuration
takes.every(t => t.seconds >= 3 && t.seconds <= 6)
wordCount(t.narration) <= 18
wordsPerSecond(t) <= 2.8 && >= 1.2          // salvo aperturas marcadas
noMoreThanNSameShotType(takes, 2)
shotDistribution(takes) ≈ {general:.15, medio:.35, primer:.30, detalle:.20} ±2 tomas
noEmergencyNumbers(takes)
terminology(takes)                           // "ETS" ok, "ITS" error
literalVO(voDoc, script)                     // texto sin tags === guion
voDuration(take) <= take.seconds
gfxMinOnScreen(item) >= 1.0 s && maxSimultaneous <= 3
```
Cada validador devuelve `{ok, severity, message, takeIds[]}` y se muestra en la puerta correspondiente.

---

## 8. Integraciones y APIs

> **Importante:** hoy usamos estos servicios a través de **MCPs** dentro de Claude Code. Para una app web hay que decidir si el servidor (a) consume la **API REST** del proveedor o (b) actúa como **cliente MCP**. La disponibilidad pública de REST de Magnific y las condiciones de autenticación server-to-server son **[A CONFIRMAR]**. La arquitectura aísla esto en `packages/providers`.

| Función | Proveedor / modelo | Cómo lo usamos hoy (MCP) | En la app |
|---|---|---|---|
| Texto (guion, shot list, prompts, QC) | **Anthropic** `claude-sonnet-5-5` / `claude-opus-5-5` | Claude Code | **API de Anthropic**, salida estructurada validada con Zod |
| Imagen | **Magnific** → Nano Banana 2.1 | `images_generate` | REST/MCP **[A CONFIRMAR]** |
| Video | **Magnific** → Kling 4.0, Kling 4.0 Omni, Seedance 2.5 | `video_generate`, `creations_wait`, `video_view_frames`, `simulate_cost` | REST/MCP **[A CONFIRMAR]** |
| Música | **Magnific** → ElevenLabs Music v2, Lyria 3 Pro | `audio_music_generate` | REST/MCP **[A CONFIRMAR]** |
| Subida de assets propios | Magnific | `creations_request_upload` → `PUT` → `creations_finalize_upload` | Mismo flujo (URL firmada) |
| Voz | **ElevenLabs** `eleven_v4` | `creative_generate_speech`, `creative_get_flow_run_status`, `creative_list_voices` | **API de ElevenLabs** TTS **[A CONFIRMAR nombre de modelo en API pública]** |
| STT con palabras | ElevenLabs | `creative_transcribe_audio` | API STT con timestamps **[A CONFIRMAR]** |
| Render | Chromium + ffmpeg | scripts Node (CDP) | `render-worker` |
| Edit | Premiere | XML FCP7/xmeml v4 | exportador propio |

### 8.1 Costos de referencia (créditos de Magnific, medidos)
| Ítem | Costo |
|---|---|
| Imagen Nano Banana 2.1, 2K | 65 |
| Clip Kling 4.0, 720p, 8 s | 1.520 |
| Clip Seedance 2.5, 720p, 8 s (con audio) | 3.520 |
| ElevenLabs Music v2 | 800 (40 s) · 6.000 (300 s) |
| Lyria 3 Pro | 160 (30–180 s) |
| Conversión créditos → USD | **[A CONFIRMAR]** |
| Costo de ElevenLabs TTS (por carácter) | **[A CONFIRMAR]** |

### 8.2 Presupuesto estimado de un video de ~63 tomas (sin voz)
| Ítem | Cálculo | Créditos |
|---|---|---:|
| First frames (1 pasada) | 63 × 65 | 4.095 |
| First frames (regeneración ~40 %) | ≈ 25 × 65 | 1.625 |
| Clips Kling 4.0 | 63 × 1.520 | 95.760 |
| Regeneración de clips (≈ 8 %) | 5 × 1.520 | 7.600 |
| Clips «héroe» Seedance 2.5 (opcional) | 13 × 3.520 | 45.760 |
| Música (intro 40 s + final 300 s) | 800 + 6.000 | 6.800 |
| **Total aprox.** | | **≈ 161.600** |

*(No incluye el segundo set Omni ni ElevenLabs TTS. Es una estimación a partir de este video.)*

### 8.3 Control de gasto
- `simulate_cost` equivalente antes de cada lote; **modal de confirmación** con total y desglose.
- Tope por proyecto (`budget_credits`) y alerta al 80 %.
- Un job que falla **no se cobra dos veces** (idempotencia).
- Panel «Costos» por etapa, por toma y por proveedor.

---

## 9. Timeline simple (editor web)

### 9.1 Requisito
> «Un timeline que viva ahí, simple, que te permita **reacomodar escenas, audio y las gráficas**, y cambiar el **timing en el edit**.»

### 9.2 Pistas
| Pista | Tipo | Contenido | Snap |
|---|---|---|---|
| **V1** | video | Clips de cada toma (con proxy 480p/720p) | bordes de clips, inicio/fin de voz |
| **A1** | audio | Voz en off por toma | bordes de clip, palabras gatillo |
| **A2** | audio | Música (intro / final) | marcadores de módulo |
| **A3** | audio (opcional) | Audio propio de Seedance / ambientes | — |
| **G1/G2** | gráficas | Items de gráfica (se apilan en 2 pistas sin solapes: asignación *greedy*) | entrada de la palabra gatillo |
| **M** | marcadores | Módulos, quiz, notas | — |

### 9.3 Modelo de datos del timeline (JSON)
```json
{
  "version": 12,
  "fps": 24,
  "size": { "w": 1920, "h": 1080 },
  "durationFrames": 9121,
  "tracks": [
    { "id": "V1", "kind": "video", "clips": [
      { "id": "c_t01", "takeId": 1, "assetId": "a_clip_1", "startFrame": 0,
        "inFrame": 0, "outFrame": 96, "linkGroup": "g_t01" } ] },
    { "id": "A1", "kind": "audio", "role": "vo", "clips": [
      { "id": "vo_t01", "takeId": 1, "assetId": "a_vo_1", "startFrame": 12,
        "inFrame": 0, "outFrame": 84, "gainDb": 0, "linkGroup": "g_t01" } ] },
    { "id": "A2", "kind": "audio", "role": "music", "clips": [
      { "id": "m_intro", "assetId": "a_mus_1", "startFrame": 0, "inFrame": 0,
        "outFrame": 960, "gainDb": -14, "fadeInFrames": 0, "fadeOutFrames": 48 } ] },
    { "id": "G1", "kind": "gfx", "clips": [
      { "id": "gfx_t18", "gfxItemId": "gi_18", "startFrame": 2201, "durationFrames": 118,
        "linkGroup": "g_t18" } ] }
  ],
  "markers": [{ "frame": 0, "name": "Intro" }]
}
```
- Todo en **cuadros enteros** (24 fps) para evitar errores de redondeo en el XML.
- `linkGroup`: los clips con el mismo grupo se mueven juntos (toma = video + voz + gráfica).

### 9.4 Operaciones (v1)
| Operación | Detalle |
|---|---|
| **Mover** | Arrastrar clip; con **ripple** activable (corre los siguientes); sin ripple, no permite solape en la misma pista |
| **Reordenar escenas** | Arrastrar un grupo de toma entre otras; recalcula posiciones; mueve voz y gráfica vinculadas |
| **Recortar** | Arrastrar bordes (in/out); la voz no se recorta salvo que se desvincule |
| **Dividir / eliminar** | `S` / `Supr` en el cabezal |
| **Mover voz** | Desplazar A1 respecto de V1 (desvincula temporalmente); **nudge** ±1 cuadro con flechas |
| **Gráficas** | Arrastrar para mover entrada; arrastrar borde derecho para cambiar duración; **doble clic abre el editor de texto** (§10.4) |
| **Música** | Mover, recortar, volumen, **fade in/out**, *ducking* automático bajo la voz (§9.6) |
| **Snap** | Imán a bordes de clips, inicio/fin de voz, palabra gatillo, marcadores, cabezal |
| **Zoom y scroll** | `+`/`-`, rueda con `Ctrl`; «ajustar a pantalla» |
| **Undo/Redo** | Pila ilimitada por sesión (operaciones puras sobre el JSON) |
| **Autoguardado** | Cada operación crea un delta; se versiona al cerrar o al aprobar G5 |

### 9.5 Reproducción en la web
- **Video:** `<video>` por clip activo (precarga el siguiente) usando **proxies**.
- **Audio:** Web Audio API; VO + música mezcladas con ganancias del JSON.
- **Gráficas:** el **motor `render(t)`** se ejecuta en un `<canvas>`/DOM encima del video (mismo código que el render final → *lo que ves es lo que se exporta*).
- **Tiempo maestro:** un reloj único (cuadros); si el video se atrasa se *re-sincroniza* por cuadro.
- **Atajos:** `Espacio` play/pausa, `J/K/L`, `←/→` cuadro, `Shift+←/→` 1 s, `M` marcador.

### 9.6 Mezcla de audio mínima
- *Ducking:* la música baja **X dB** mientras hay voz (curva suave con *attack/release*). Valores por defecto **[A CONFIRMAR con el editor]**; en este video se editó a mano en Premiere.
- Normalización de voz a un nivel objetivo y **aviso de clipping**. No reemplaza la mezcla final en Premiere.

### 9.7 Cambios de duración
Si el usuario cambia la duración de una toma (por ejemplo, la voz regenerada dura más):
1. Se recalcula `durationFrames` del grupo; se propone **ripple** automático y se marca el XML como `stale`.
2. Las gráficas vinculadas **mantienen su anclaje a la palabra** (se mueven con la voz).
3. *Aprendizaje:* en el proyecto tuvimos que **recalcular los tiempos del XML** cuando cambiaron las duraciones de voz; en la app eso es automático.

---

## 10. Motor de gráficas

### 10.1 Qué es
Un paquete `gfx-engine` con una función **pura y determinista**:
```ts
render(ctx: CanvasOrDOM, t: number, items: GfxItem[], kit: BrandKit): void
```
Mismo `t` + mismos datos ⇒ mismo cuadro. Se usa **igual** en el preview del navegador y en el render del servidor (Chromium headless).

### 10.2 Brand kit (por cliente, versionado)
```json
{
  "id": "clear-petroleum", "version": 1,
  "colors": { "primary": "#D41920", "secondary": "#003745", "text": "#FFFFFF",
              "scrim": "rgba(0,0,0,.35)" },
  "pantone": { "primary": "1805C", "secondary": "5463C" },
  "fonts": { "display": "Montserrat", "weights": [500, 700, 800] },
  "logo": { "color": "svg://…", "white": "svg://…", "safeMarginPct": 6 },
  "motion": { "easeIn": "cubic-bezier(.2,.8,.2,1)", "inMs": 450, "outMs": 350,
              "stagger": 80 },
  "layout": { "safeAreaPct": { "x": 6, "y": 8 }, "lowerThird": { "x": 8, "y": 70 } },
  "rules": { "minOnScreenSec": 1.0, "maxSimultaneous": 3, "scrim": true }
}
```
**«Que las gráficas sean así para todos los futuros videos»** se resuelve así: las plantillas + el brand kit **forman un kit versionado**; un video nuevo del mismo cliente **hereda el kit** y solo cambia el contenido. Para un cliente nuevo se **clona** el kit y se cambian tokens (colores, fuente, logo), no las plantillas.

### 10.3 Catálogo de plantillas (12)
| # | Plantilla | Para qué | Props principales (propuesto) |
|---|---|---|---|
| 1 | **key** | Concepto clave | `text`, `sub?` |
| 2 | **list** | Lista de 2–5 ítems | `title?`, `items[]` |
| 3 | **badges** | Insignias/etiquetas | `items[{icon?,text}]` |
| 4 | **stat ring** | Cifra con anillo | `value`, `unit`, `label`, `pct` |
| 5 | **clock** | Reloj/tiempo | `time`, `label` |
| 6 | **tags** | Etiquetas en cascada | `tags[]` |
| 7 | **meter** | Medidor / magnitud | `level`, `labels[]` |
| 8 | **stages** | Etapas/pasos | `stages[{n,title}]` |
| 9 | **compare** | Incorrecto vs correcto | `bad`, `good` |
| 10 | **statement** | Frase destacada | `text` |
| 11 | **end card** | Cierre con logo | `line1`, `line2?`, `logo` |
| 12 | **tracker chips** | Chips persistentes de módulo | `chips[]`, `active` |

> Los nombres y props exactos deben **alinearse con `gfx_src.html`** (la fuente real del motor). En el proyecto, T63 es un *statement* y T64 el *end card* en 377,3 s. Cada plantilla expone un **esquema de props** (Zod) que genera automáticamente el formulario del editor.

### 10.4 Edición de texto en la web
- Panel lateral con **formulario generado desde el esquema de la plantilla** (campos de texto, listas ordenables, selector de icono).
- **Preview en vivo** (el motor corre en el navegador); cada cambio dispara `render(t)`.
- Controles de **fit**: reducir tamaño automático si el texto desborda (`sm:1`, nuestra solución en la tarjeta final); aviso rojo si sale de la zona segura.
- **Plantilla intercambiable:** cambiar de `list` a `badges` conservando el texto cuando los esquemas son compatibles.
- Corrector básico: mayúsculas, acentos, comillas; regla del proyecto «texto sale del guion; no inventar».

### 10.5 Timing de gráficas
```json
{ "mode": "voice-anchored",
  "anchor": { "takeId": 18, "word": "ley", "wordIndex": 2 },
  "offsetMs": -100,
  "end": { "mode": "phrase-end", "holdMs": 250 },
  "override": { "startFrame": null, "endFrame": null } }
```
- **voice-anchored** (default): entra con la palabra gatillo, sale al terminar la frase (+ *hold*).
- **absolute**: tiempos fijos (cuando el usuario arrastra en el timeline, se pasa a `override`).
- Se respetan reglas: ≥ 1 s en pantalla; si dos gráficas se solapan se avisa (máx. 3 simultáneas).
- Si se mueve la voz o se cambia el orden, las gráficas **ancladas** se recalculan solas; las `override` se mueven con su `linkGroup`.

### 10.6 Render (servidor)
**Receta probada (9.122 cuadros en 20,9 min con un solo proceso):**
1. Chromium headless con el motor en modo `?render=1` y fondo **transparente** (`omitBackground` / override de color de fondo).
2. Para cada cuadro `f`: `t = f/24` → `window.__R.set(t, ids)` → captura PNG.
3. **ffmpeg** recibe los PNG por `stdin` y escribe **ProRes 4444 con alfa**:
   `-c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -vendor apl0`, 24 fps, 1920×1080, Rec.709.
4. En la misma pasada se escribe: el **archivo completo** (una sola pieza, 6:20 con alfa) y cada **individual** (una gráfica por archivo, `GFX_T##_NOMBRE_PRORES4444.mov`).
5. Cuando dos gráficas se solapan en un cuadro, el cuadro de la individual se captura **solo con su propio id** y el del completo con todas.

**Mejoras para la app**
- **Paralelizar por rangos de cuadros** (N workers) y unir con `ffmpeg -f concat -c copy`; con 4 workers se baja a ~5–6 min.
- **Cache por segmento** (p. ej. 10 s) con clave = hash(items activos + kit + versión del motor). Editar un texto solo re-renderiza el segmento afectado y los individuales tocados.
- **Salto de cuadros vacíos:** escribir cuadro transparente precalculado (en este proyecto 7.850 de 9.122 tenían gráfica).
- **Tamaño:** individuales ≈ 7,4 GB y completo ≈ 7,9 GB por video: política de retención (borrar a los 30 días **[A CONFIRMAR]**) y descarga bajo demanda.
- **Mp4 de referencia:** ffmpeg `overlay` del completo sobre el edit en libx264 (solo mirar; no usar para finalizar).
- **Alternativa liviana de entrega:** VP9 WebM con alfa o secuencia PNG **[A CONFIRMAR si el editor la necesita]**.

### 10.7 Tests de regresión visual
Para cada plantilla se guardan **cuadros dorados** a tiempos clave (entrada, centro, salida); el test renderiza y compara con tolerancia. Cambiar el motor sin querer rompe el test.

---

## 11. Exportaciones

| Export | Contenido | Notas |
|---|---|---|
| **Premiere XML · EDIT** | V1 (clips), A1 (voz), A2 (música), marcadores de módulo | xmeml v4, 24 fps, `ntsc FALSE` |
| **Premiere XML · GRÁFICAS** | Secuencia solo con gráficas: 2 pistas de video, 56 clips, un marcador por clip | Se copia y pega en la secuencia del edit |
| **ProRes 4444 alfa · completo** | Una pieza con todas las gráficas | Una sola capa en V2 |
| **ProRes 4444 alfa · individuales** | Una por gráfica | Nombres `…_GFX_T##_NOMBRE_PRORES4444.mov` |
| **mp4 de referencia** | Edit + gráficas encima | Solo mirar |
| **After Effects `.jsx`** | Composición con las gráficas **editables** | ExtendScript de **After Effects** (no se abre en Premiere) |
| **JSON de proyecto** | Todo el estado (tomas, timeline, gráficas) | Versión de esquema incluida |
| **SRT / VTT** | Subtítulos desde la voz | Se generan con los timestamps |
| **ZIP de entrega** | Todo lo anterior + `LEEME.txt` + `render_manifest.json` | Estructura de carpetas del proyecto |

### 11.1 Detalles del XML (xmeml v4) que ya resolvimos
- Raíz `<xmeml version="4">`, `timebase 24`, `ntsc FALSE`.
- Cada `<clipitem>` con `<in>/<out>` en cuadros del archivo y `<start>/<end>` en cuadros de la secuencia; **`<alphatype>straight</alphatype>`** para ProRes con alfa.
- `<pathurl>` tipo **`file://localhost/H%3a/ruta/archivo.mov`** (con `:` codificado).
- **Asignación de pistas *greedy***: cada clip va a la primera pista cuyo último clip ya terminó; garantiza **cero solapes** por pista.
- Un `<marker>` por clip con el título legible («T18 Ley · Decreto · ISO»).
- La secuencia dura `durationFrames` (en este video 9.121 cuadros = 6:20).
- **Relink:** la app pide **«ruta local donde vas a descomprimir el paquete»** (`mediaRoot`) y escribe los `pathurl` con esa ruta; si cambia, se reexporta el XML (no hace falta re-renderizar).
- **Cómo se usa:** importar XML → abrir secuencia → `Ctrl+A`, `Ctrl+C` → en la secuencia del edit, cabezal en 00:00:00:00, destino V2/V3 → `Ctrl+V`.
- **Compatibilidad:** probar en las versiones de Premiere del equipo **[A CONFIRMAR]**; el XML de edit se importó bien en nuestras versiones (V01/V02/V03).

---

## 12. Interfaz de usuario (mapa de pantallas)

1. **Proyectos** (lista, estado, costo, próxima acción).
2. **Proyecto → Resumen** (línea de pasos con las 7 puertas, costo acumulado, alertas).
3. **G1 Guion** (tabla editable + vista corrida + comentarios + validadores).
4. **Biblioteca** (plates, hojas de personaje, reglas de continuidad del cliente).
5. **G2 First frames** (grilla, comparador, regenerar con costo).
6. **G3 Clips** (reproductor, lado a lado con frame).
7. **G4 Voz** (reproductor, tags, diff vs guion, STT round-trip).
8. **G5 Timeline** (§9).
9. **G6 Gráficas** (preview, formulario por plantilla, timing, lista de gráficas con estado de render).
10. **G7 Entrega** (checklist, descargas, `mediaRoot`, historial de exportaciones).
11. **Costos** (por etapa/toma/proveedor, topes).
12. **Ajustes** (proveedores, brand kits, usuarios y roles).
13. **Link de revisión del cliente** (sin cuenta, solo guion).

Reglas de UX: acciones destructivas con confirmación; toda regeneración muestra el costo; el estado «obsoleto» (`stale`) se ve con una etiqueta ámbar en cada toma afectada.

---

## 13. Seguridad, privacidad y cumplimiento

- **Claves API solo en servidor** (variables de entorno / secret manager); nunca en el cliente ni en el JSON de proyecto.
- **Aislamiento por cliente** (row-level por `client_id`); URLs firmadas con expiración corta para assets.
- **Material confidencial del cliente:** el PDF fuente y los manuales de marca se guardan cifrados y **no se envían a proveedores externos** salvo el texto necesario para el guion (con opción de «modo sin envío de documento completo» **[A CONFIRMAR]**).
- **Rostros reales:** si un personaje se basa en una persona real (caso *Soledad* en este proyecto), la app exige marcar `[CONSENTIMIENTO]` y adjuntar la autorización antes de generar imágenes.
- **Marcas y logos de terceros:** el validador de prompts bloquea marcas y texto legible en frames.
- **Auditoría:** quién aprobó qué puerta y cuándo; quién lanzó qué gasto.
- **Retención:** política de borrado de assets pesados **[A CONFIRMAR]**.
- **Derechos de uso de lo generado** (términos de cada proveedor): revisar antes de entregar a clientes **[A CONFIRMAR]**.

---

## 14. Hosting y operación

### 14.1 Opción recomendada para el MVP
- **Un VPS/contenedor** (Hetzner, Fly.io, Railway o similar **[A CONFIRMAR]**) con `docker compose`: `web`, `worker`, `postgres`, `redis`.
- **Almacenamiento:** Cloudflare R2 o S3 (sin costo de salida en R2).
- **Worker de render:** máquina con **≥ 4 vCPU y 8 GB** (Chromium + ffmpeg); escalar por cantidad de workers.

### 14.2 Opción escalable
- Web en Vercel (o similar) + **Neon/Supabase** para Postgres + Redis administrado + workers en Fly.io/ECS con autoescalado por cola.

### 14.3 Operación
- **Healthchecks** de cola y de cada proveedor; **alerta** si un job lleva más del doble de lo esperado.
- **Backups** de Postgres diarios; los assets son reproducibles pero caros (créditos): **backup de S3 con versionado**.
- **Observabilidad de costos:** un job siempre registra créditos gastados.

---

## 15. Plan de construcción con Claude Code

### 15.1 Orden recomendado (de lo más determinista a lo más incierto)
| Fase | Entrega | Criterio de aceptación | Tamaño |
|---|---|---|---|
| **F0 · Fundaciones** | Monorepo, esquemas Zod, DB, auth, S3, cola, CI | `pnpm test` verde; login; subir/bajar un asset | M |
| **F1 · Motor de gráficas + brand kit** | `gfx-engine` con las 12 plantillas portadas desde `gfx_src.html`, preview web, tests de cuadros dorados | Los 56 items de este video se ven **idénticos** al HTML actual (diff de cuadros < tolerancia) | L |
| **F2 · Render worker** | ProRes 4444 alfa completo + individuales + mp4 ref, con cache por segmento | Reproduce los entregables del proyecto; < 25 min en 1 worker, < 8 min en 4 | L |
| **F3 · Timeline + exportador XML** | Editor con las operaciones de §9.4; export xmeml del edit y de gráficas | El XML del proyecto original se **regenera byte-equivalente** (o equivalente importable); importa en Premiere | L |
| **F4 · Sync** | NCC + word-timestamps; anclaje de gráficas | Reproduce la sincronización (91–99 %) del edit V01 | M |
| **F5 · Guion + validadores + G1** | Etapa 1 con LLM, validadores, link de revisión cliente | 63 tomas / 4:33 validadas; diff literal | M |
| **F6 · Shot list, plates, frames + G2** | Etapas 2–3 con adaptadores de imagen | Lote de 63 frames con costo previo y aprobación | M |
| **F7 · Clips + G3, voz + G4, música** | Etapas 4–5 | Lote de 63 clips; round-trip STT | L |
| **F8 · Entrega + G7 + costos** | ZIP, checklist, panel de costos, topes | Paquete completo descargable | M |
| **F9 · Multi-cliente y pulido** | Clonar brand kits, roles, retención | Segundo cliente de punta a punta | M |

*(M = mediano, L = grande; sin fechas porque dependen del equipo **[A CONFIRMAR]**.)*

### 15.2 `CLAUDE.md` sugerido para el repo
```markdown
# rt-video-studio · reglas para Claude Code
- TypeScript estricto en todo el monorepo. **No usar Python** (ni scripts auxiliares).
- Esquemas Zod en `packages/schema` son la única fuente de verdad; el JSON de proyecto se versiona.
- Los exportadores y el motor de gráficas son **funciones puras y deterministas**; sin `Date.now()` ni `Math.random()` dentro de `render(t)`.
- Todo gasto con proveedores pasa por `estimateCost` + confirmación + idempotencia. Nunca llamar a un SDK desde la UI.
- Tiempos en **cuadros enteros** (24 fps); convertir a segundos solo en la capa de UI.
- No subir manuales de marca a servicios externos.
- Antes de dar algo por hecho: `pnpm typecheck && pnpm test`. Si toca gráficas: `pnpm test:golden`.
- Nombres de archivos de entrega: `RT_<CLIENTE>_<PROYECTO>_<TIPO>_<ID>_<MODELO>_V##`.
- Textos de UI en español rioplatense (voseo).
- Marcar [A CONFIRMAR] cuando se asuma algo sobre una API externa.
```

### 15.3 Skills y subagentes de Claude Code para construirlo
| Herramienta | Uso |
|---|---|
| Skill `/add-gfx-template` | Genera esqueleto de plantilla + esquema Zod + test dorado |
| Skill `/add-provider` | Genera adaptador de proveedor con `fake` y tests de contrato |
| Subagente `reviewer` | Revisa cada PR contra `CLAUDE.md` (determinismo, gasto, Zod) |
| Subagente `golden-qa` | Corre tests de regresión visual y resume diferencias con imágenes |
| Hooks | `pre-commit`: lint + typecheck; `stop`: tests rápidos |

### 15.4 Estrategia de pruebas
| Nivel | Qué prueba |
|---|---|
| Unit | Validadores, timeline (operaciones puras), exportadores (snapshot de XML), sync |
| Cuadros dorados | Cada plantilla a 3 tiempos; tolerancia por píxel |
| Contrato | Cada adaptador contra su `fake` y, en CI nocturna, contra el proveedor real con créditos mínimos |
| E2E (Playwright) | Flujo G1 → G7 con proveedores `fake` |
| Importación en Premiere | Manual por el editor antes de cada versión mayor del XML |

### 15.5 Cómo arrancar (prompt inicial para Claude Code)
> «Leé `SPEC_APP_FLUJO_SEMIAUTOMATIZADO.md`. Creá el monorepo según §4.3 y empezá por **F0 y F1**. Portá el motor de `04_WIP/GRAFICAS/GRAFICAS_SYNC_EDIT_V01.html` a `packages/gfx-engine`, extraé las 12 plantillas con sus esquemas de props y agregá tests de cuadros dorados con los 56 items del proyecto. No avances a F2 sin mi OK.»

---

## 16. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| La API de Magnific no es pública o exige OAuth interactivo | No se puede automatizar la imagen/video | Aislar en adaptador; evaluar cliente MCP server-side o proveedores alternativos; **[A CONFIRMAR]** primero |
| Cambios de modelo/precios en los proveedores | Costos o calidad distintos | Config por modelo, `estimateCost` en vivo, pruebas de contrato |
| Render lento o caro | Espera del editor | Paralelizar, cache por segmento, workers escalables |
| Diferencias de importación XML entre versiones de Premiere | Clips offline o mal posicionados | Probar en las versiones del equipo; `mediaRoot` configurable; documentar versión mínima |
| Voz mal pronunciada o salteada | Error en el video final | Round-trip STT + revisión G4; diccionario de pronunciación del cliente |
| Deriva de personajes entre tomas | Continuidad rota | Hojas de personaje + reglas de continuidad inyectadas + QC visual |
| Contenido técnico/médico incorrecto | Riesgo de seguridad laboral | **G1 con aprobación explícita del HSE/médico de Clear**; nunca agregar cifras que el PPT no traiga |
| Costos descontrolados | Presupuesto | Topes por proyecto, confirmación, idempotencia |
| Fuga de material del cliente | Reputacional/legal | Cifrado, aislamiento, sin envío de manuales a terceros |
| Dependencia de una sola persona (Nico) | Continuidad | Documentar prompts y reglas dentro del repo (`packages/prompts`) |

---

## 17. Decisiones abiertas (para vos, Nico)

1. **Proveedores:** ¿usamos REST directo de Magnific y ElevenLabs, o mantenemos el acceso por MCP desde el servidor? **[A CONFIRMAR con cada proveedor]**.
2. **Hosting:** ¿VPS único (simple) o web serverless + workers (escalable)?
3. **Puertas G3 y G4:** ¿automáticas con alertas (recomendado) o siempre manuales?
4. **Cliente en la plataforma:** ¿el revisor de Clear entra con link firmado (recomendado) o con cuenta?
5. **Política de versiones de voz:** hoy se regenera **sin V2**; ¿lo mantenemos como regla por defecto para todos los clientes?
6. **Retención de archivos pesados** (ProRes): ¿30 días y descarga bajo demanda?
7. **Valores de *ducking* y niveles de audio** que usa el editor.
8. **Entregables de gráficas:** ¿alcanza con ProRes 4444 + XML + `.jsx`, o también WebM/PNG?
9. **Multi-idioma:** ¿se planea inglés/portugués en la v2?
10. **Marca blanca:** ¿la app es solo interna de Roger That o se ofrece a clientes?

---

## Apéndice A · Lecciones aprendidas en este proyecto (reglas para la app)

1. **Voz:** si una toma sale larga, **regenerar** (más pausada / menos pausas); **nunca acelerar** el audio. Una toma por vez. Los tags no se leen en voz alta.
2. **Texto literal:** la locución sin tags tiene que ser idéntica al guion (diff automático).
3. **Duraciones:** copiar siempre las duraciones **desde el JSON**, no a mano (un error de «SEC» copiadas mal nos costó una revisión).
4. **XML:** al cambiar las duraciones de voz, **recalcular** todos los tiempos de clips y gráficas; no editar a mano.
5. **Texto en frames:** los frames y clips **van sin texto**; el texto se agrega con las gráficas, sincronizado con la voz.
6. **Gráficas en el edit del editor:** si el editor mueve cosas en Premiere, **re-sincronizar** con el audio del edit (NCC) en vez de asumir los tiempos del guion.
7. **Logo vectorial:** aplicar CTM completa y cierre implícito; `<use>` con `width/height` explícitos.
8. **Desbordes de texto:** tarjeta final con texto largo → modo `sm` de ajuste automático.
9. **Scrim:** las gráficas llevan una sombra oscura suave para legibilidad, **ya incluida en el alfa**; ofrecer toggle para re-renderizar sin scrim.
10. **Variables case-insensitive en PowerShell** (`$T` vs `$t`) generaron un bug: en la app, nombres explícitos y tipados.
11. **No usar Python** en la máquina de trabajo (reinicios): todo en Node/ffmpeg/Chromium.
12. **Continuidad:** reglas por proyecto (ej. tomas nocturnas con mameluco; moto con jinete de contextura grande) deben viajar al prompt y a la validación.
13. **Seedance con start-frame no admite referencias extra**; si se necesita personaje + plate, usar Kling o componer en el frame.
14. **Las gráficas en AE (`.jsx`) son para After Effects**, no para Premiere.

## Apéndice B · Esquema JSON de `gfx_item`
```json
{
  "id": "gi_18",
  "takeId": 18,
  "template": "list",
  "props": {
    "title": "Marco legal",
    "items": [{ "t": "Ley" }, { "t": "Decreto" }, { "t": "ISO" }]
  },
  "timing": {
    "mode": "voice-anchored",
    "anchor": { "word": "ley", "wordIndex": 2 },
    "offsetMs": -100,
    "end": { "mode": "phrase-end", "holdMs": 250 },
    "override": { "startFrame": null, "endFrame": null }
  },
  "style": { "scrim": true, "position": "lower-third" },
  "version": 3
}
```

## Apéndice C · Nombres de archivos de entrega (convención del proyecto)
```
RT_<CLIENTE>_<PROYECTO>_EDIT_V03_VO_SUAVE.xml
RT_<CLIENTE>_<PROYECTO>_GRAFICAS_COMPLETO_ALPHA_PRORES4444_V01.mov
RT_<CLIENTE>_<PROYECTO>_GFX_T18_LEY-DECRETO-ISO_PRORES4444.mov
RT_<CLIENTE>_<PROYECTO>_EDIT_V01_CON_GRAFICAS_REFERENCIA.mp4
RT_<CLIENTE>_<PROYECTO>_GRAFICAS_PREMIERE_V01.xml
RT_<CLIENTE>_<PROYECTO>_GRAFICAS_AE.jsx
RT_<CLIENTE>_<PROYECTO>_S41_KLING40_V02.mp4
RT_<CLIENTE>_<PROYECTO>_MUSICA_INTRO_TENSA_ELEVENMUSIC_V01.mp3
```

## Apéndice D · Endpoints (esbozo REST)
```
POST   /api/projects                         crear proyecto
POST   /api/projects/:id/source              subir PDF/PPT/feedback
POST   /api/projects/:id/stages/:stage/run   lanzar etapa (con confirmación de costo)
GET    /api/projects/:id/jobs                progreso (SSE)
POST   /api/projects/:id/gates/:code/approve aprobar puerta
POST   /api/projects/:id/gates/:code/reject  rechazar (con tomas marcadas)
PATCH  /api/projects/:id/takes/:n            editar toma
POST   /api/projects/:id/takes/:n/regenerate regenerar asset (kind, params)
GET    /api/projects/:id/timeline            leer timeline
PUT    /api/projects/:id/timeline            guardar (con versión base → control de conflicto)
PATCH  /api/projects/:id/gfx/:itemId         editar texto/timing
POST   /api/projects/:id/render              render (items o rango)
POST   /api/projects/:id/exports/:kind       generar export (xml-edit, xml-gfx, zip…)
GET    /api/review/:token                    vista de revisión del cliente
```

## Apéndice E · Glosario
- **Toma:** unidad mínima del guion (3–6 s, una idea).
- **Plate:** fondo fotorreal sin personas, texto ni logos.
- **First frame (FF):** imagen inicial de cada clip.
- **Puerta (G1–G7):** control de aprobación obligatorio u opcional.
- **Brand kit:** colores, tipografías, logo y reglas de movimiento de un cliente.
- **Anclaje:** vínculo de una gráfica a una palabra de la voz.
- **NCC:** correlación cruzada normalizada (para alinear audios).
- **xmeml:** formato XML (FCP7) que importa Premiere.
- **ProRes 4444 + alfa:** formato intermedio con transparencia.
