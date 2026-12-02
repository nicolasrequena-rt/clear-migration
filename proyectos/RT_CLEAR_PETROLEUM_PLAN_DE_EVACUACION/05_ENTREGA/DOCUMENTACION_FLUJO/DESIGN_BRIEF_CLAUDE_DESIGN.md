# DESIGN BRIEF · App web de producción de video con IA

**Para:** Claude Design (diseño de interfaz y sistema de diseño)
**De:** Roger That · **Versión:** 0.1 · **Complementa a:** `SPEC_APP_FLUJO_SEMIAUTOMATIZADO.md` (ese es el documento para **Claude Code**; este es el de **diseño**)
**Referencia visual base:** https://www.rogerthat.la/?lang=es (sitio de Roger That, observado el 23/11/2026)
**Mapa del flujo de referencia:** `FLUJO_DE_TRABAJO_ROGER_THAT_VIDEO_IA.html` (misma carpeta; sirve para entender los 8 carriles y las 7 puertas)

> **Cómo está marcado:** lo **[OBSERVADO]** salió del sitio real (medido en el navegador). Lo **[PROPUESTO]** es una decisión de diseño que el sitio no define y que Claude Design puede discutir. Lo **[A CONFIRMAR]** necesita respuesta de Nico o del equipo de Roger That.

---

## 0. Qué hay que diseñar (en 8 líneas)

1. Una **app web** de uso interno (editores y productores) con acceso limitado para el **revisor del cliente**, que lleva un video de capacitación desde un PDF hasta un paquete de entrega.
2. La app **se ve como Roger That**: oscura, de alto contraste, con **magenta eléctrico** como acento, titulares pesados y detalles en monoespaciada.
3. Es **herramienta de trabajo, no landing**: más densidad, menos aire, más claridad de estado. El brillo y los degradés quedan para momentos clave.
4. El corazón del producto: un **flujo de 7 puertas de revisión humana (G1–G7)**, una **grilla de revisión** (guion, frames, clips, voz), un **editor de gráficas** (texto y timing) y un **timeline simple**.
5. Tiene **cambios sutiles por cliente** (white-label ligero): logo, color de acento y la marca de las gráficas; el resto no cambia.
6. Debe verse bien en **escritorio** (edición) y funcionar en **celular** (revisar y aprobar).
7. Todo el texto de interfaz es **español rioplatense (voseo)**.
8. El resultado se entrega a **Claude Code** como **tokens CSS** + componentes, para que se implemente sin reinterpretar.

---

## 1. ADN visual de Roger That [OBSERVADO]

### 1.1 Sensación general
Fondo casi negro, paneles apenas más claros, bordes finos, texto casi blanco, **un solo color protagonista (magenta)** y un violeta de apoyo que aparece en degradés. Titulares **muy pesados** (Archivo 800/900) con tracking apretado. Los datos, etiquetas y números pequeños van en **JetBrains Mono** en mayúsculas con mucho espaciado. Las secciones respiran con halos de color (resplandor magenta/violeta) que sangran desde los bordes. Los componentes tipo «registro en vivo» y los marcos con **esquinas tipo visor** dan el aire de infraestructura operativa.

### 1.2 Paleta
| Token | Valor | Uso en el sitio |
|---|---|---|
| `--bg` | `#0B0B0D` | Fondo de página |
| `--panel` | `#141317` | Tarjetas, franjas, paneles |
| `--panel-2` | `#1A1920` | Segundo nivel (inicio del degradé de tarjetas) |
| `--line` | `#26242C` | Bordes y divisores (1 px) |
| `--ink` | `#F4F2F5` | Texto principal |
| `--muted` | `#918D9C` | Texto secundario, enlaces de navegación |
| `--mag` | `#FF12C6` | **Acento principal**: botón primario, eyebrows, números, foco |
| `--violet` | `#7A2BFF` | Acento secundario |
| `--grad` | `linear-gradient(100deg,#FF12C6 0%,#B01BFF 55%,#7A2BFF 100%)` | Números grandes, detalles de marca |
| (avatar) | `#201E27` | Fondo de iniciales/avatares |
| (aviso) | `#E0B84A` | «Vence en 28 d» (ámbar) |
| (texto sobre magenta) | `#0B0B0D` | El texto del botón primario es **oscuro**, no blanco |
| (nav translúcida) | `rgba(11,11,13,.72)` | Barra superior con desenfoque |
| (fondo de ícono) | `rgba(255,18,198,.10)` | Cuadrito detrás de íconos magenta |

El sitio **no tiene modo claro**. Hay un color de «halo» (radial magenta/violeta) detrás de héroes y paneles destacados.

### 1.3 Tipografía
| Rol | Familia | Peso | Tamaño medido | Detalles |
|---|---|---|---|---|
| Titular de página (H1) | **Archivo** | 800 | ~38 px móvil, crece en escritorio | Tracking ≈ −0,02 em, interlineado ≈ 1,03 |
| Titular de sección (H2) | **Archivo** | 800–900 | `clamp(30px, 3.6vw, 46px)` | Tracking ≈ −0,01 em |
| Subtítulo de tarjeta (H3) | **Archivo** | 700 | 20 px | Tracking −0,02 em |
| Cuerpo | **Inter** | 400 | 17 px | Color `--ink`; secundarios en `--muted` 15 px |
| Botón / navegación | **Inter** | 600 / 500 | 15 px (botón chico 14 px) | |
| **Eyebrow** | **JetBrains Mono** | 500 | 12 px | `letter-spacing:.22em; text-transform:uppercase; color:--mag` |
| Etiqueta de dato | **JetBrains Mono** | 400–500 | 9–12 px | Mayúsculas, tracking .1em, `--muted` |
| Nota «de consola» | **JetBrains Mono** | 400 | 12 px | Empieza con `//` («// Sin email · Sin instalar nada») |
| Números grandes | **Archivo** | 900 | 30 px+ | Con `--grad` o `--ink` alternados |

Fuentes cargadas en el sitio: Archivo 700/800/900, Inter 400/500/600, JetBrains Mono 400/500.

### 1.4 Forma, espacio y movimiento
- **Radios:** `--r: 16px` (tarjetas y paneles); **12 px** en botones y íconos-tile; ~11 px en avatares.
- **Ancho de contenido:** `--maxw: 1200px`; secciones con **96 px** de padding vertical; encabezado de sección máx. 720 px.
- **Bordes:** siempre 1 px en `--line`; la jerarquía se hace con **borde + fondo**, casi sin sombras.
- **Botón primario:** fondo `--mag`, texto `#0B0B0D`, 600, radio 12, padding 14×24 (chico 11×18). *Hover:* sube 2 px y proyecta un **resplandor magenta** `0 12px 40px -8px rgba(255,18,198,.5)`.
- **Botón fantasma:** transparente, borde `--line`, texto `--ink`. *Hover:* borde y texto pasan a magenta.
- **Transición base:** `.2s`.
- **Tarjeta «dolor»:** `--panel`, borde `--line`, radio 16, padding 32×28, ícono en tile de 46 px (radio 12, fondo magenta al 10 %).
- **Tarjeta «industria»:** degradé 160° de `--panel-2` a `--panel`, borde `--line`, radio 16, padding 26×22.
- **Franja de cifras:** fondo `--panel`, borde superior e inferior `--line`; número en Archivo 900 30 px, etiqueta en mono 11 px mayúsculas.
- **Header:** 71 px de alto, translúcido con desenfoque; logo a la izquierda; enlaces en `--muted`; selector de idioma, botón fantasma «Ingreso clientes» y botón primario.
- **Halos:** gradientes radiales magenta/violeta que sangran desde los bordes del héroe y de los paneles destacados (efecto «neón detrás del vidrio»).

### 1.5 Componentes propios del sitio que conviene heredar
| Componente | Cómo es | Se reutiliza en la app como… |
|---|---|---|
| **Registro en vivo** | Panel con cabecera mono («HABILITACIÓN — EN VIVO · SITIO: …»), filas con avatar de iniciales, nombre + subtítulo y **estado a la derecha** en mono (punto blanco = habilitado; cuadrado magenta = denegado; semicírculo ámbar = por vencer); pie con conteos | **Lista de tomas con estado** (guion, frames, clips, voz) y **registro de actividad** |
| **Tabs de proceso (01–06)** | Lista vertical de ítems con número mono; el activo tiene **borde magenta con brillo** y chevron; a la derecha, tarjeta de detalle con **esquinas tipo visor** y halo | **Stepper de las 7 puertas** y navegación entre etapas |
| **Marco con esquinas** | Tarjeta con 4 marcas en L en las esquinas, contador «01 / 06» en mono | **Visor** de frame/clip/gráfica seleccionada |
| **Franja de cifras** | 5 métricas con etiqueta mono | **Resumen del proyecto** (tomas, minutos, créditos, puertas aprobadas) |
| **Mockup de celular** | Teléfono con la app de aprendizaje, con tarjeta flotante de cifra | Vista previa móvil de la app de revisión (opcional) |
| **Nota `//`** | Línea mono gris | Ayudas contextuales y textos de estado |

### 1.6 Voz y tono [OBSERVADO]
Frases cortas, afirmativas y concretas: «La infraestructura del registro laboral.», «Sin certificado, no se entra a planta.», «Todo lo que operaciones necesita. Nada que no.». Voseo («Agendá», «Mirá», «Convertí»). Eyebrows en mayúsculas y mono. Sin adornos ni signos de exclamación.

---

## 2. Del sitio a la app: qué cambia [PROPUESTO]

| Aspecto | Sitio (marketing) | App (herramienta) |
|---|---|---|
| Densidad | Mucho aire, 96 px entre secciones | **Compacta**: padding de 12–20 px, filas de 40–56 px |
| Tipografía de cuerpo | Inter 17 px | **Inter 14 px** (13 px en tablas densas) |
| Titulares | Archivo 800/900 enormes | Archivo 800 en **títulos de pantalla** (24–32 px); en paneles, Inter 600 |
| Mono | Decorativo | **Funcional**: tiempos, códigos de toma (`SC03-18`), créditos, estados, atajos |
| Halos y degradés | En cada sección | **Solo** en: estado vacío, pantalla de inicio, puerta activa, botón primario al pasar el mouse |
| Magenta | Muy presente | **Reservado** para: acción principal, selección, foco, progreso, puerta activa. No decorar con magenta |
| Sombras | Casi ninguna | Ninguna salvo menús y paneles flotantes |
| Modo claro | No existe | **Oscuro por defecto**; modo claro opcional [A CONFIRMAR] |
| Animación | Reveal al hacer scroll | Solo **transiciones funcionales** (.15–.2 s) y progreso de jobs |

---

## 3. Tokens de la app [PROPUESTO sobre base OBSERVADA]

Pegar como base (`packages/ui/tokens.css`). La capa **por cliente** va después.

```css
:root{
  /* superficies (observado) */
  --bg:#0B0B0D; --panel:#141317; --panel-2:#1A1920; --panel-3:#201E27; --line:#26242C;
  --ink:#F4F2F5; --muted:#918D9C; --faint:#5F5B6B;

  /* marca Roger That (observado) */
  --mag:#FF12C6; --violet:#7A2BFF;
  --grad:linear-gradient(100deg,#FF12C6 0%,#B01BFF 55%,#7A2BFF 100%);
  --on-mag:#0B0B0D;                      /* texto sobre magenta */

  /* estados (observado: blanco / magenta / ámbar; resto propuesto) */
  --st-ok:#F4F2F5;       --st-ok-dot:#F4F2F5;       /* aprobado / habilitado */
  --st-deny:#FF12C6;                                  /* rechazado / denegado */
  --st-warn:#E0B84A;                                  /* por vencer / obsoleto (stale) */
  --st-run:#7A2BFF;                                   /* generando / en cola   [PROPUESTO] */
  --st-idle:#5F5B6B;                                  /* pendiente             [PROPUESTO] */
  --st-info:#6FB8FF;                                  /* informativo           [PROPUESTO] */

  /* acento por cliente (se redefine por cliente; por defecto = Roger That) */
  --client:var(--mag);
  --client-text:var(--mag);              /* versión legible sobre fondo oscuro */
  --client-ink:var(--on-mag);            /* texto sobre --client */
  --client-soft:rgba(255,18,198,.10);    /* fondo suave */
  --client-logo:none;                    /* url() del logo, ver §5 */

  /* tipografía (observado) */
  --font-display:'Archivo',system-ui,sans-serif;
  --font-body:'Inter',system-ui,sans-serif;
  --font-mono:'JetBrains Mono',ui-monospace,monospace;

  /* escala */
  --fs-xs:11px; --fs-sm:12px; --fs-base:14px; --fs-md:16px; --fs-lg:20px; --fs-xl:28px; --fs-2xl:40px;

  /* forma y espacio */
  --r:16px; --r-md:12px; --r-sm:8px; --r-pill:999px;
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px; --s7:48px;
  --maxw:1200px; --sidebar:248px; --header:56px;

  /* movimiento */
  --t:.18s; --ease:cubic-bezier(.2,.8,.2,1);
  --glow:0 12px 40px -8px rgba(255,18,198,.5);
  --focus:0 0 0 2px var(--bg),0 0 0 4px var(--mag);
}
```
**Reglas:** (1) no usar hex sueltos: siempre token. (2) `--client` solo reemplaza al magenta en los lugares de la tabla de §5. (3) Todos los textos ≥ 4,5:1 contra su fondo (verificar `--muted` sobre `--panel`).

---

## 4. Estructura de la app

### 4.1 Layout general (escritorio ≥ 1200 px)
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ HEADER 56px: [ROGER THAT®] · Proyecto ▾ · [chip cliente] ········ créditos · 👤 │
├───────────┬───────────────────────────────────────────────────────────────────┤
│ SIDEBAR   │  Título de pantalla (Archivo 800)            [acción principal]    │
│ 248px     │  Barra de estado: puerta · progreso · costo · validadores          │
│           │  ─────────────────────────────────────────────────────────────────  │
│ ● Resumen │                                                                    │
│ 01 G1 Guion│                      ÁREA DE TRABAJO                               │
│ 02 G2 Frames│                                                                   │
│ 03 G3 Clips│                                                                    │
│ 04 G4 Voz  │                                                                    │
│ 05 G5 Edit │                                                                    │
│ 06 G6 Gráf.│                                                                    │
│ 07 G7 Entr.│                                                                    │
│ ─────────  │                                                                    │
│ Biblioteca │                                                                    │
│ Costos     │                                                                    │
│ Ajustes    │                                                                    │
└───────────┴───────────────────────────────────────────────────────────────────┘
```
- El **sidebar es el stepper** (hereda el patrón de «Tabs de proceso»): cada puerta con número mono, nombre y estado; la activa lleva borde `--client` con brillo suave; las bloqueadas se ven apagadas con candado.
- **Panel lateral derecho** (320–400 px, colapsable) para propiedades, comentarios y validadores de lo seleccionado.
- **Tablet (768–1199 px):** sidebar colapsa a íconos + número; panel derecho pasa a cajón.
- **Móvil (<768 px):** barra inferior con 4 destinos (Resumen, Revisar, Comentarios, Más); solo se diseña a fondo **revisar y aprobar** (G1, G2, G3, G4, G7). El timeline y el editor de gráficas muestran un aviso «Abrilo en una pantalla más grande» con vista de solo lectura.

### 4.2 Inventario de pantallas
| # | Pantalla | Objetivo | Componentes clave |
|---|---|---|---|
| 1 | **Proyectos** | Ver todos, estado y próxima acción | Tarjetas o tabla, franja de cifras, filtros por cliente |
| 2 | **Resumen del proyecto** | Saber dónde está el video | Stepper de 7 puertas, franja de cifras, alertas, costo, actividad |
| 3 | **G1 · Guion** | Editar y aprobar el guion | Tabla de tomas editable, vista corrida, validadores, comentarios, botón «Aprobar» |
| 4 | **Biblioteca** | Plates, hojas de personaje, reglas de continuidad | Grilla de imágenes con etiquetas mono (`P5`, `FO1`) |
| 5 | **G2 · First frames** | Aprobar o regenerar imágenes | Grilla de frames, comparador, modal de costo |
| 6 | **G3 · Clips** | Aprobar o regenerar clips | Reproductor lado a lado frame ↔ clip |
| 7 | **G4 · Voz** | Escuchar y aprobar voces | Reproductor por toma, onda, diff con el guion |
| 8 | **G5 · Edit (timeline)** | Reacomodar escenas, audio y gráficas | Timeline (§4.4) |
| 9 | **G6 · Gráficas** | Cambiar texto y timing | Editor de gráficas (§4.5) |
| 10 | **G7 · Entrega** | Exportar el paquete | Checklist, descargas, ruta de medios, historial |
| 11 | **Costos** | Controlar gasto | Franja de cifras, tabla por etapa/toma, tope |
| 12 | **Ajustes y brand kits** | Proveedores, clientes, usuarios | Formularios, editor de brand kit con vista previa |
| 13 | **Revisión del cliente** (link sin cuenta) | Aprobar el guion | Versión simplificada y de solo lectura de G1 |

### 4.3 La «lista de tomas con estado» (componente central)
Hereda el **Registro en vivo** del sitio. Una fila por toma:
```
[SC03-18] ▍ Marco legal · Primer plano 85mm            5 s    ● APROBADO     ⋯
          «La ley y el decreto te obligan. La ISO te guía.»
```
- Código en mono `--muted`; título en Inter 600; duración en mono a la derecha.
- Estado en mono mayúsculas con marcador: **● aprobado** (blanco), **■ rechazado** (magenta), **◐ obsoleto/por revisar** (ámbar), **⟳ generando** (violeta con progreso), **○ pendiente** (gris).
- Hover: borde `--line` → `--client`. Seleccionada: borde `--client` + fondo `--client-soft`.
- Acciones en la fila (aparecen al hover o con foco): Aprobar, Regenerar (muestra costo), Comentar.
- **Estados vacío, cargando, error y sin permiso** definidos para cada lista.

### 4.4 Timeline simple (G5)
Contexto funcional en `SPEC_APP_FLUJO_SEMIAUTOMATIZADO.md §9`. Pedido al diseño:
```
┌ Visor (16:9 con gráficas encima) ───────────────┬ Propiedades (panel derecho) ┐
│                                                  │ clip seleccionado · tiempos │
├──────────────────────────────────────────────────┴─────────────────────────────┤
│ ▶ ⏮ ⏭  00:02:21:08 · 24 fps     − ▬▬▬●▬▬ +   [Ripple] [Imán] [Vincular]  ↶ ↷   │
├───────┬───────────────────────────────────────────────────────────────────────┤
│  M    │ ▾ Intro        ▾ Módulo 1                ▾ Módulo 2          ▾ Cierre      │
│  V1   │ ▇▇ T01 ▇▇ T02 ▇▇▇ T03 ▇ T04 ▇▇ …                                        │
│  A1   │ ▁▂▅▂▁ voz T01 ▁▃▅▃▁ voz T02 …                                           │
│  A2   │ ░░░░░░░░ música intro ░░░░░░░                  ░░░░ música final ░░░░    │
│  G1   │      [KEY] [LIST]      [STAT]        [COMPARE]                           │
│  G2   │          [BADGES]                                                         │
└───────┴───────────────────────────────────────────────────────────────────────┘
```
Decisiones de diseño a resolver:
- **Color por tipo de pista** (propuesto): V1 `--panel-3` con miniaturas; A1 voz en `--violet`; A2 música en `--muted`; **gráficas en `--client`** (así se ve de qué marca son); marcadores de módulo en `--st-warn`.
- **Clips vinculados** (misma toma): un hilo/chip común al hover; al arrastrar uno, los demás se iluminan.
- **Cabezal** en magenta con tiempo en mono.
- **Estados del clip:** normal, seleccionado (borde `--client`), obsoleto (rayado ámbar), sin medio (hueco con ícono), solapado (borde rojo/magenta punteado).
- **Imán (snap):** guía vertical fina que aparece al acercarse a bordes de clips, inicios de voz y palabras gatillo.
- **Densidad:** altura de pista 44–56 px; zoom horizontal; scroll con mini-mapa del proyecto completo.
- **Atajos** visibles en tooltips (mono): `Espacio`, `S`, `Supr`, `M`, `←/→`.

### 4.5 Editor de gráficas (G6)
```
┌ Lista de gráficas ──────┬ Visor 16:9 ──────────────────────────┬ Editor ─────────────┐
│ ● T01 03:00 de la ma…   │  [video + gráfica en vivo]            │ Plantilla: [list ▾] │
│ ● T18 Ley · Decreto…    │                                       │ Texto               │
│ ◐ T23 11 contingencias  │  ◀ ▶  00:03:41:12                     │ ▸ Título ________   │
│ ○ T26 Magnitud          │  ────────●───────── línea de tiempo   │ ▸ Ítem 1 ________  ⋮│
│  …                      │                                       │ ▸ Ítem 2 ________  ⋮│
│                         │                                       │ + Agregar ítem      │
│                         │                                       │ Timing              │
│                         │                                       │ Entra con: «ley» ▾  │
│                         │                                       │ Offset −100 ms      │
│                         │                                       │ Sale: fin de frase  │
│                         │                                       │ [ Aplicar a render ]│
└─────────────────────────┴───────────────────────────────────────┴─────────────────────┘
```
- **El visor usa la marca del cliente** (colores, tipografía, logo del brand kit), **no** el magenta de la app. Es la única zona donde el cliente manda por completo.
- **Formulario generado por plantilla** (12 plantillas): campos de texto, listas reordenables con asa, contador de caracteres y **aviso si el texto desborda** la zona segura.
- **Timing:** selector de «palabra gatillo» tomada de la voz (palabras clicables en una línea mono), offset en ms, duración en pantalla, indicador de **≥ 1 s** y de **≤ 3 simultáneas**.
- **Estado de render** por gráfica: pendiente, renderizando (barra), listo, desactualizado (cambió el texto).
- **Botón principal** «Re-renderizar cambios» con **costo/tiempo estimado** en mono.

### 4.6 Puertas de revisión (patrón común G1–G4, G7)
Cabecera de puerta con: nombre, estado, responsable, **checks automáticos** (verde/ámbar/magenta con conteo) y botones **[Rechazar con comentario]** (fantasma) y **[Aprobar puerta]** (primario). Si hay validadores en alerta, «Aprobar» queda activo pero pide **justificación** en un modal. **Nunca** aprobar con un solo clic algo con alertas.

### 4.7 Modal de costo (patrón crítico)
Antes de cualquier lote que gasta créditos: lista de qué se genera, cantidad, créditos por ítem y **total en mono grande** (Archivo 900 con `--grad`), barra de **presupuesto restante**, botón primario «Generar (1.520 créditos)» y fantasma «Cancelar». Si supera el tope: botón deshabilitado + explicación.

---

## 5. Cambios sutiles por cliente (white-label ligero)

### 5.1 Qué cambia y qué no
| Elemento | ¿Cambia por cliente? | Detalle |
|---|---|---|
| Estructura, layout, tipografías, radios, espaciados | **No** | Identidad de producto Roger That |
| Fondo y superficies | **No** (opcional: tinte muy leve en `--bg`) | Siempre oscuros y neutros |
| **Logo** | **Sí** | Chip de cliente junto al selector de proyecto y en la pantalla de revisión del cliente. El logo de Roger That **siempre** queda en el header |
| **Acento** (`--client`) | **Sí** | Se usa en: puerta activa, selección, foco, progreso, botón primario dentro del proyecto, cabezal y pistas de gráficas |
| **Magenta Roger That** | Se mantiene en: header, estados de rechazo/denegado, avisos de sistema | Evita confundir «cliente» con «error» |
| **Visor de gráficas** | **Sí, completo** | Usa el brand kit entero (colores, fuente, logo, reglas de movimiento) |
| Íconos, textos de UI | No | |

### 5.2 Mecanismo de tema
```css
/* por defecto = Roger That (ya está en :root) */

[data-client="clear-petroleum"]{
  --client:#D41920;                 /* Pantone 1805C */
  --client-text:#FF6B70;            /* versión legible sobre fondo oscuro (≥4.5:1) */
  --client-ink:#FFFFFF;
  --client-soft:rgba(212,25,32,.12);
  --client-deep:#003745;            /* Pantone 5463C, para chips y fondos de logo */
}
```
- El valor del acento **por sí solo** no siempre alcanza contraste como texto: la app **deriva `--client-text`** (aclarando) y **`--client-ink`** (blanco u oscuro según luminancia). Claude Design debe proponer la regla de derivación y mostrar la tabla de contraste para 4 clientes de prueba.
- **Clientes de prueba para mostrar el tema:** Roger That (base), **Clear Petroleum** (`#D41920` + `#003745`), y dos ficticios con acentos difíciles: uno **muy claro** (amarillo `#FFD400`) y uno **muy oscuro** (azul marino `#0A2A6B`).
- El **resplandor** del botón primario se calcula con `--client` (no magenta fijo): `0 12px 40px -8px color-mix(in srgb, var(--client) 50%, transparent)`.
- En el **editor de brand kit** (Ajustes) se ve en vivo cómo cambia la app con cada token.

### 5.3 Marca del cliente en las gráficas (referencia real)
Las gráficas de Clear Petroleum usan: rojo `#D41920`, azul petróleo `#003745`, **Montserrat** (800 titulares) y logo vectorial en color y blanco; fondos con **scrim** oscuro suave. Esa estética **no es la de la app**; es contenido del cliente que la app edita y previsualiza.

---

## 6. Componentes a diseñar (con estados)

| Componente | Variantes | Estados |
|---|---|---|
| **Botón** | primario (`--client`), fantasma, peligro (magenta), texto, ícono | normal, hover (sube 2 px + glow en primario), foco, activo, deshabilitado, cargando |
| **Campo de texto / área** | simple, con contador, con prefijo mono | normal, foco (anillo), error, deshabilitado, solo lectura |
| **Selector / combo / menú** | simple, con búsqueda | abierto, vacío, deshabilitado |
| **Tabla de tomas** | edición en línea, compacta | filas: normal, hover, seleccionada, editando, con alerta |
| **Etiqueta de estado** | aprobado, rechazado, obsoleto, generando, pendiente | con y sin marcador |
| **Chip de código** (`SC03-18`, `P5`, `FO1`, `V03`) | mono | normal, hover |
| **Stepper de puertas** | vertical (sidebar) y horizontal (resumen) | completada, activa, en revisión, rechazada, bloqueada |
| **Tarjeta de asset** (frame/clip/voz) | miniatura, reproductor, onda | normal, seleccionada, generando, error, obsoleta |
| **Reproductor de audio** | compacto, con onda | reproduciendo, pausa, cargando |
| **Reproductor de video** | con marco de esquinas | normal, pantalla completa, comparación lado a lado |
| **Modal / cajón / popover** | confirmación, costo, comentarios | abierto, cargando |
| **Barra de progreso de job** | lineal, circular chica | en cola, corriendo (%), terminado, fallido, reintentando |
| **Toast / aviso** | info, éxito, aviso, error | con acción «Deshacer» |
| **Franja de cifras** | 3–6 métricas | con variación (↑/↓) opcional |
| **Comentarios** | hilo, mención, resolver | resuelto, sin leer |
| **Validador** | fila con ícono + mensaje + toma afectada | ok, aviso, error |
| **Estado vacío** | ilustración mínima + `// nota mono` + acción | por pantalla |
| **Timeline** | pistas, clips, cabezal, regla, mini-mapa | ver §4.4 |
| **Editor de plantilla de gráfica** | formulario dinámico | ver §4.5 |

---

## 7. Vocabulario de estados y microcopy

| Concepto | Etiqueta (mono, mayúsculas) | Color |
|---|---|---|
| Puerta aprobada | `APROBADA` | `--st-ok` |
| Puerta en revisión | `EN REVISIÓN` | `--client-text` |
| Puerta rechazada | `RECHAZADA` | `--st-deny` |
| Puerta bloqueada | `BLOQUEADA` | `--st-idle` |
| Asset generando | `GENERANDO 42 %` | `--st-run` |
| Asset obsoleto | `OBSOLETO` | `--st-warn` |
| Falló | `ERROR · REINTENTAR` | `--st-deny` |

**Ejemplos de microcopy (voseo, corto, concreto):**
- Botones: «Aprobar puerta», «Rechazar con comentario», «Regenerar (1.520 créditos)», «Exportar XML», «Re-renderizar cambios».
- Vacíos: «Todavía no hay frames. // Aprobá el guion para empezar.»
- Errores: «No se pudo generar la toma 18. Reintentá o cambiá el modelo.»
- Confirmaciones: «Esto gasta 4.095 créditos. Te quedan 52.300 en el tope del proyecto.»
- Avisos: «La voz de la toma 12 dura 0,4 s más que la toma. Regenerala más pausada.»
- Notas `//`: «// 3 tomas con alertas · 60 sin alertas».

---

## 8. Movimiento, accesibilidad y responsive

### 8.1 Movimiento
Transiciones de **.15–.2 s** (`--ease`). Hover de botón primario: `translateY(-2px)` + glow. Progreso de jobs con barra que avanza (sin rebotes). **Respetar `prefers-reduced-motion`**: sin glow animado ni desplazamientos. Sin animaciones decorativas en pantallas de trabajo.

### 8.2 Accesibilidad
- Contraste ≥ 4,5:1 en texto; 3:1 en bordes de controles y foco.
- **Foco visible** en todo (`--focus`); orden de tabulación lógico; atajos documentados.
- El estado **nunca** se comunica solo por color: siempre marcador + texto mono.
- Timeline y editor operables con teclado (mover clip con flechas, `Enter` para editar texto).
- Reproductores con controles accesibles y subtítulos de la voz (SRT) disponibles.
- Etiquetas ARIA en el stepper (`aria-current="step"`), la lista de tomas (tabla con encabezados) y los modales.

### 8.3 Responsive
| Ancho | Comportamiento |
|---|---|
| ≥ 1440 | Tres columnas posibles (sidebar + trabajo + panel derecho) |
| 1200–1439 | Sidebar + trabajo; panel derecho colapsable |
| 768–1199 | Sidebar de íconos; panel derecho como cajón |
| < 768 | Solo revisar/aprobar; barra inferior; editor y timeline en solo lectura |

---

## 9. Qué NO hacer
- No copiar el sitio de marketing tal cual (secciones enormes, héroes, scroll con «reveal»).
- No usar magenta como relleno decorativo: pierde fuerza de acción.
- No mezclar el color del cliente con los estados de error de Roger That.
- No inventar otra paleta ni otras fuentes: **Archivo + Inter + JetBrains Mono**.
- No usar blanco puro como fondo de nada; no usar sombras grandes.
- No esconder el costo: **todo gasto se ve antes** de confirmarse.
- No aprobar puertas con un clic cuando hay alertas.
- No usar el logo de Roger That redibujado: **pedir el archivo vectorial oficial** (en el sitio es una pieza apilada «ROGER / THAT®» en blanco).

---

## 10. Entregables esperados de Claude Design

1. **Sistema de diseño**: tokens (CSS variables), escala tipográfica, espaciados, íconos, estados; en un archivo que Claude Code pueda tomar (`tokens.css` + notas).
2. **Hoja de componentes** con todos los estados de §6.
3. **Pantallas clave** en escritorio: Resumen, G1 Guion, G2 Frames, G4 Voz, **G5 Timeline**, **G6 Editor de gráficas**, G7 Entrega, modal de costo.
4. **Pantallas móviles**: Resumen, G1, G2 (aprobar/rechazar), Revisión del cliente.
5. **Demostración de tema por cliente**: la misma pantalla (Resumen + G6) con Roger That, Clear Petroleum y los dos clientes de prueba, con **tabla de contraste**.
6. **Reglas de derivación** de `--client-text`, `--client-ink` y `--client-soft` a partir de un solo color de acento.
7. **Especificación de movimiento** (duraciones, easing, qué anima y qué no).
8. **Handoff para Claude Code**: nombres de tokens definitivos, estructura de componentes sugerida y lista de dependencias de fuentes.

---

## 11. Prompts listos para pegar en Claude Design

**Prompt 1 · Sistema base**
> Leé `DESIGN_BRIEF_CLAUDE_DESIGN.md`. Creá el sistema de diseño de la app de producción de video de Roger That tomando como base visual https://www.rogerthat.la (oscuro `#0B0B0D`, acento magenta `#FF12C6`, violeta `#7A2BFF`, Archivo/Inter/JetBrains Mono). Es una herramienta densa, no una landing: usá los tokens de §3, reservá el magenta para acción, selección y foco, y entregá la hoja de componentes con todos los estados de §6.

**Prompt 2 · Pantallas**
> Con ese sistema, diseñá las pantallas Resumen del proyecto, G1 Guion (tabla de tomas con validadores), G2 First frames (grilla con regeneración y modal de costo), G5 Timeline y G6 Editor de gráficas según §4. Español rioplatense en todos los textos. Desktop primero; luego móvil para revisar y aprobar.

**Prompt 3 · Cliente**
> Aplicá la capa por cliente de §5: mostrá Resumen y G6 con Roger That, Clear Petroleum (`#D41920` / `#003745`), un acento amarillo claro y uno azul marino oscuro. Proponé la regla que deriva `--client-text` y `--client-ink` desde el acento y verificá contraste ≥ 4,5:1. El visor de gráficas usa el brand kit completo del cliente.

---

## 12. Preguntas abiertas

1. **Nombre de la app** [A CONFIRMAR]. «Roger Training» ya es la app de aprendizaje de los operarios; para esta herramienta sugiero un nombre de trabajo distinto (por ejemplo «Roger Studio») [PROPUESTO].
2. **Logo vectorial oficial** de Roger That (SVG blanco y color) y reglas de uso [A CONFIRMAR].
3. **Modo claro**: ¿se necesita o la app es solo oscura como el sitio? [A CONFIRMAR]
4. **Idiomas**: ¿solo español rioplatense en v1? El sitio ya tiene selector de idioma (`?lang=es`).
5. **Colores de estado**: el sitio solo muestra blanco / magenta / ámbar; los de «generando», «pendiente» e «informativo» (§3) son propuestas a validar.
6. **¿El revisor del cliente ve la marca de Roger That o solo la suya?** [A CONFIRMAR] (afecta la pantalla 13).
7. **Íconos**: ¿se usa la librería que ya usa el sitio o una nueva (por ejemplo Lucide)? [A CONFIRMAR]
8. **Ilustraciones y estados vacíos**: ¿mockups de celular y personajes «tipo Pixar» como en el sitio, o solo mono + íconos?

---

## Apéndice · Ficha técnica observada en rogerthat.la (23/11/2026)

| Dato | Valor |
|---|---|
| Fuentes | Archivo (700/800/900), Inter (400/500/600), JetBrains Mono (400/500) |
| Ancho máx. de contenido | 1200 px |
| Padding vertical de secciones | 96 px |
| Header | 71 px, `rgba(11,11,13,.72)` |
| Botón primario | `#FF12C6` / texto `#0B0B0D` / 600 / radio 12 / padding 14×24 (chico 11×18) |
| Botón fantasma | borde `#26242C`, hover magenta |
| Hover primario | `translateY(-2px)` + `0 12px 40px -8px rgba(255,18,198,.5)` |
| Eyebrow | JetBrains Mono 12 px, `.22em`, mayúsculas, magenta, 500 |
| Cifras | Archivo 900 30 px; etiquetas mono 11 px `.1em` |
| Tarjeta | `#141317`, borde `#26242C`, radio 16, padding 32×28 |
| Ícono-tile | 46 px, radio 12, `rgba(255,18,198,.10)` |
| Estados del registro en vivo | habilitado = blanco, denegado = magenta, por vencer = ámbar `#E0B84A` |
| Estructura del sitio | Héroe + franja de cifras + registro en vivo + dolores + proceso 01–06 + app móvil + industrias + beneficios + resultados + casos + enterprise + contacto |
