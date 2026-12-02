# Guía para editores: tu primer video de Clear desde cero

**Roger That × Clear Petroleum · Skills V2** · 25/11/2026, actualizada el 26/11/2026

Vas a producir un video de capacitación completo, desde el PDF del cliente hasta el timeline de Premiere, trabajando con Claude. **Vos dirigís y aprobás; Claude escribe, genera, arma y revisa.**

> Las skills V2 son nuevas. Sus scripts de edit, gráficas y XML se probaron con datos de «Línea de Fuego», pero todavía no se usaron para producir un video entero desde cero. Si algo no coincide con esta guía, avisá al equipo.

## Índice

1. [El recorrido](#1-el-recorrido)
2. [Preparar tu PC (una sola vez)](#2-preparar-tu-pc-una-sola-vez)
3. [Cómo trabajar con Claude](#3-cómo-trabajar-con-claude)
4. [Tu primer video, paso a paso](#4-tu-primer-video-paso-a-paso)
5. [Cuando algo cambia](#5-cuando-algo-cambia)
6. [Modelos y costos](#6-modelos-y-costos)
7. [Problemas comunes](#7-problemas-comunes)
8. [Checklist de entrega](#8-checklist-de-entrega)
9. [Glosario](#9-glosario)

---

## 1. El recorrido

✋ marca una **puerta**: no sigas hasta aprobar lo anterior.

| Paso | Qué se hace | Skill |
|---|---|---|
| Siempre primero | Carpetas y nombres | `rt-00-estructura-naming` |
| 0 | Crear el proyecto | `rt-clear-v2-00-pipeline` |
| 1 ✋ | Guion | `rt-clear-v2-01-guion` |
| 2 | Shot list (desglose de tomas) | `rt-clear-v2-02-shot-list` |
| 3 ✋ | Plates (fondos) | `rt-clear-v2-03-plates` |
| 4 ✋ | First frames (primera imagen de cada toma) | `rt-clear-v2-04-first-frames` |
| 5 ✋ | Videos | `rt-clear-v2-05-video` |
| 6 | Voz en off | `rt-clear-v2-06-voz` |
| 7 | Música | `rt-clear-v2-07-musica` |
| 8 | Edit | `rt-clear-v2-08-edit` |
| 9 ✋ | Gráficas | `rt-clear-v2-09-graficas` |
| 10 ✋ | XML de Premiere | `rt-clear-v2-10-xml` |
| 11 | Trabajar sobre Premiere (opcional) | `rt-clear-v2-11-premiere` |

---

## 2. Preparar tu PC (una sola vez)

### 2.1 Pedí estos accesos

- [ ] Unidad compartida **`028_CLEAR_PETROLEUM`** con Google Drive para escritorio
- [ ] **Claude** (app de escritorio, pestaña **Code**)
- [ ] **Magnific**, con créditos (imágenes, videos y música)
- [ ] **ElevenLabs** del equipo, el espacio que tiene la voz Lionel
- [ ] **Adobe Premiere Pro**

En la app de Claude, conectá en **Configuración → Conectores**: Magnific, ElevenLabs y Google Drive.

En esta guía la unidad es `H:\Shared drives\`. Si en tu PC tiene otra letra o nombre, cambiala en los comandos y avisale a Claude.

### 2.2 Revisá los programas

Abrí PowerShell y probá:

```powershell
node --version
```

```powershell
ffmpeg -version
```

Node tiene que ser 20.19 o más. Si falta alguno, instalalo y **reiniciá la app de Claude**:

```powershell
winget install OpenJS.NodeJS.LTS
```

```powershell
winget install Gyan.FFmpeg
```

Edge ya viene con Windows. Los scripts **no usan Python**.

### 2.3 Instalá las skills

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null; Copy-Item "H:\Shared drives\028_CLEAR_PETROLEUM\03_WORKFLOW_AUTOMATION\roger-that-clear-petroleum\skillsV2\rt-*" "$env:USERPROFILE\.claude\skills\" -Recurse -Force
```

El mismo comando sirve para **actualizarlas** cuando cambien en el Drive (pisa tu copia local).

También podés subir los archivos de `skillsV2\_instalables` a Claude en la web (Configuración → Skills). Ahí sirven para los pasos de texto; los scripts necesitan la app de escritorio con acceso a la carpeta del proyecto.

Si tenés las skills viejas (V1, `rt-clear-petroleum-...`), desactivalas para que no se activen en lugar de las nuevas.

### 2.4 Abrí tu primera sesión

1. App de Claude → pestaña **Code** → elegí la carpeta `H:\Shared drives\028_CLEAR_PETROLEUM`.
2. En el selector de modelo elegí **Sonnet**. Las skills no lo cambian solas.
3. Escribí `/rt-` y comprobá que aparezcan las 13: `rt-00-estructura-naming` y las 12 `rt-clear-v2-…`.
4. Activá primero la de carpetas y nombres:

```text
/rt-00-estructura-naming Voy a trabajar en el proyecto <nombre> de Clear.
```

Prueba sin gastar créditos:

```text
/rt-clear-v2-01-guion Validá el guion de Línea de Fuego y contame el resultado. No modifiques ningún archivo.
```

---

## 3. Cómo trabajar con Claude

1. **Pedí en castellano normal.** Poner `/nombre-de-la-skill` adelante asegura que use la correcta.
2. **Una etapa por vez.** Revisá el resultado antes de pedir la siguiente.
3. **Pedí el costo antes de generar** y aprobalo de forma explícita: «Sí, generá las 5».
4. **Corregí con precisión:** qué toma, qué está mal y qué querés.
   - Poco útil: «La 14 está mal».
   - Útil: «En la toma 14 aparece texto en la hoja. Regeneralo con la hoja completamente en blanco».
5. **Mandá referencias.** Una foto de la herramienta o del lugar real ahorra varios intentos.
6. **Mirá y escuchá vos.** Claude revisa cuadros sueltos de los videos y **no puede escuchar** la voz ni la música.
7. **Para retomar otro día:**

```text
/rt-clear-v2-00-pipeline Mirá el proyecto <nombre> y decime qué está hecho y qué falta.
```

### Reglas de oro

- No escribas ni borres en proyectos terminados (Plan de Evacuación, Línea de Fuego): usalos de referencia.
- Nada técnico que el PDF del cliente no diga. Lo dudoso queda como `[A CONFIRMAR]` para HSE.
- Sin texto ni logos generados dentro de las imágenes: los textos van como gráficas.
- Si usás el personaje de Soledad, se necesita su consentimiento por escrito.

---

### Carpetas y nombres

Los define `rt-00-estructura-naming`: activala al empezar cada sesión. Ahí está la tabla completa.

- **Unidad del cliente:** `<NNN>_<CLIENTE>`, por ejemplo `028_CLEAR_PETROLEUM`.
- **Proyecto:** `RT_<CLIENTE>_<PROYECTO>`.
- **Archivo:** `<prefijo>_<TIPO>_<ID>_<MODELO>_V##`, en mayúsculas, sin tildes ni espacios.
- **Versiones:** una nueva toma el número siguiente. No uses «FINAL», «NUEVO» ni «(1)».
- **Lo que ya existe** no se renombra ni se mueve: Premiere pierde los vínculos.

| Asset | Ejemplo de nombre (sin el prefijo) |
|---|---|
| First frame | `…_FIRST_FRAME_S01_V01.png` |
| Clip | `…_CLIP_S09_MINIMAXH3TURBO_V01.mp4` |
| Voz | `…_VO_S09_ELEVENV4_V01.mp3` |
| Gráfica | `…_GFX_T09_<NOMBRE>_PRORES4444.mov` |
| Proyecto de Premiere | `…_V01.prproj` |
| Entrega | `…_V01.mp4` |

---

## 4. Tu primer video, paso a paso

El ejemplo usa **Riesgo eléctrico**. Cambialo por tu tema.

**Antes de empezar, definí:** duración máxima del video final, elenco (3 a 6 personajes), y pedidos del cliente sobre lugares o escenas.

### Paso 0 · Crear el proyecto

```text
/rt-clear-v2-00-pipeline Arrancá un video nuevo de Clear sobre "Riesgo eléctrico". El PDF está en 01_CLIENT_INPUT\01_Material ClearPetroleum\02_MASS. Copialo a 01_INPUT del proyecto.
```

**Sale:** la carpeta `RT_CLEAR_PETROLEUM_RIESGO_ELECTRICO` con su estructura y el archivo `04_WIP\EDITS\proyecto.json`.

| Carpeta | Contiene |
|---|---|
| `01_INPUT` | PDF o PPT del cliente |
| `02_PREMIERE_AFTER` | XML y proyecto de Premiere |
| `03_AI` | Imágenes, videos, voz, música, prompts y guion |
| `04_WIP` | Gráficas y datos del edit |
| `05_ENTREGA` | Renders finales y referencias |

### Paso 1 · Guion ✋

```text
/rt-clear-v2-01-guion Hacé el guion desde el PDF de 01_INPUT. El video final no puede pasar de 4:00. Elenco: Tomás, Aníbal, José y Gabriela.
```

**Sale:** `03_AI\05_GUION\roger-that-clear-<tema>-script.md`

**Revisá:**
- [ ] Todo lo técnico está en el PDF
- [ ] La voz **explica lo que pasa**, no depende solo de la imagen
- [ ] Cada secuencia ocurre en un lugar claro
- [ ] La duración deja margen: el edit final suele quedar **un 20 % más largo** que el guion

**Avanzá cuando:** el cliente o HSE aprobaron el contenido.

### Paso 2 · Shot list

```text
/rt-clear-v2-02-shot-list Armá el shot list del guion aprobado.
```

**Sale:** `03_AI\04_PROMPTS\...-shot-list.md`

**Revisá:** el peligro y la persona se ven en el mismo cuadro; cada secuencia tiene un lugar ancla; están listadas las herramientas y objetos que se repiten.

### Paso 3 · Plates ✋

```text
/rt-clear-v2-03-plates Armá las plates. Reutilizá las que ya existen y decime cuántas nuevas hacen falta y cuánto cuestan antes de generar.
```

**Sale:** `03_AI\00_IMAGENES\Locaciones\`

**Revisá:** sin personas, sin letras (mirá carteles y pizarrones ampliados), paisaje patagónico, el lugar sirve para la acción.

### Paso 4 · First frames ✋

Es el paso que más define la calidad. **El video nunca arregla una imagen mala.** Pedilo en tres tandas:

```text
/rt-clear-v2-04-first-frames Primero hacé el sheet de herramientas y objetos del video. Te adjunto fotos de las reales.
```

```text
Aprobado el sheet. Generá las 5 tomas de arranque, con 2 opciones cada una.
```

```text
Aprobadas. Generá el resto y armá el storyboard.
```

**Sale:** `03_AI\00_IMAGENES\FIRST_FRAMES\` y un storyboard en `04_WIP`.

**Revisá en cada imagen:**
- [ ] La cara y el cuerpo coinciden con la hoja del personaje
- [ ] Casco, guantes y mameluco correctos (de noche también mameluco, no camperas)
- [ ] Herramientas iguales al sheet
- [ ] Manos con cinco dedos y sin texto inventado
- [ ] Mirando el storyboard, se entiende dónde está cada cosa
- [ ] Ningún objeto se confunde con otro (una manga de viento junto a la cara parece un cigarrillo)

### Paso 5 · Videos ✋

```text
/rt-clear-v2-05-video Escribí los prompts de video y calculá el costo. Probá primero 5 tomas variadas.
```

```text
Aprobada la prueba. Generá el resto, revisá los clips y armá la tabla de clips finales.
```

**Sale:** `03_AI\01_VIDEOS\` y la tabla «Clips finales» dentro del documento de prompts de video. **El edit lee esa tabla.**

**Rechazá un clip si:** cambian caras o uniforme, aparecen o desaparecen personas, se deforman manos, grúas o vehículos, aparece texto, una carga se mueve sobre alguien, o la acción no ocurre.

Si sale mal, Claude sube de modelo en este orden: **MiniMax H3 u Omni → Kling 4.0 → Seedance 2.5**. Cada salto cuesta bastante más: pedí el costo.

### Paso 6 · Voz en off

```text
/rt-clear-v2-06-voz Prepará la voz, mostrame el costo, generá una toma por archivo y armá la pista completa para escuchar.
```

**Sale:** `03_AI\02_VO\ELEVEN_V4\` y un mp3 de corrido en `03_AI\02_VO\`.

**Escuchá todo:** pronunciación de siglas y nombres, tono natural (sin exageración), nada apurado.

### Paso 7 · Música

```text
/rt-clear-v2-07-musica Quiero una sola pista cálida, sin tensión, como "A New Beginning". Generá 3 versiones.
```

**Sale:** `03_AI\03_MUSICA\`. Escuchalas, elegí una y decile cuál para que la deje configurada en el proyecto.

### Paso 8 · Edit

```text
/rt-clear-v2-08-edit Armá el edit con aire en las voces.
```

**Sale:** `04_WIP\EDITS\edit.json` (los datos del montaje, todavía no es el archivo de Premiere).

**Leé el informe** y decidí sobre:
- la duración final;
- las tomas donde la voz pasa al plano siguiente (si es más de 1 s, conviene resolverlo);
- las tomas con imagen fija porque les falta video;
- el empalme de la música, si se alargó.

### Paso 9 · Gráficas ✋

El diseño ya está aprobado: se cambian textos, momentos y posiciones.

```text
/rt-clear-v2-09-graficas Proponé las gráficas de los momentos clave y armá la vista previa. No renderices todavía.
```

Abrí `04_WIP\GRAFICAS\GRAFICAS_PREVIEW.html` en el navegador (necesita internet por la tipografía):

| Tecla o control | Hace |
|---|---|
| Espacio | Reproducir o pausar |
| ← → | Retroceder o avanzar 1 segundo |
| N / P | Gráfica siguiente o anterior |
| Solo gráficas | Oculta el video |

**Revisá:** ortografía y acentos, líneas superiores grandes y legibles, que no tapen caras, que entren cuando la voz lo dice.

```text
Aprobadas. Renderizalas en ProRes 4444 con alfa y verificalas.
```

**Sale:** `05_ENTREGA\GRAFICAS_RENDER\INDIVIDUALES\`. Como referencia, 33 gráficas ocuparon 2,7 GB: dejá **al menos 10 GB libres** en el disco C. Tarda varios minutos.

### Paso 10 · XML de Premiere ✋

```text
/rt-clear-v2-10-xml Generá el XML, el mp4 de referencia y el LEEME.
```

**Sale:** `02_PREMIERE_AFTER\...EDIT_V01.xml`, su `LEEME.txt` y el mp4 en `05_ENTREGA`.

**En Premiere:**
1. Mirá primero el **mp4 de referencia** entero, con sonido.
2. **Archivo → Importar** → elegí el `.xml`.
3. Comprobá que la secuencia sea **1920×1080, 24 fps**.
4. Seleccioná un video y revisá en **Effect Controls → Motion** (Controles de efectos → Movimiento) que la imagen llene el cuadro. Hubo un caso en que la escala quedó cargada en **Scale Width** y **Scale** siguió en 100: si pasa, corregí **Scale** o avisale a Claude.
5. Verificá que no haya medios sin vincular y escuchá la mezcla.

Pistas: **V1** videos · **V2** gráficas · **A1** voz · **A2 y A3** música.

Terminá el montaje y exportá desde Premiere como siempre.

### Paso 11 · Premiere conectado (opcional)

Sirve para pedirle a Claude que mire o modifique el proyecto abierto. La primera vez instala un conector y cambia la configuración de tu PC: si no te sentís seguro, hacelo con alguien del equipo.

```text
/rt-clear-v2-11-premiere Conectame Premiere. Explicame cada cambio antes de hacerlo.
```

Cuando esté conectado (hace falta una sesión nueva):

```text
¿Qué proyecto y secuencia tengo abiertos? No hagas cambios.
```

Trabajá sobre una **copia** del proyecto. Claude no debería guardar sin tu permiso.

---

## 5. Cuando algo cambia

Cada cambio obliga a rehacer lo que viene después:

| Cambió | Rehacer, en este orden |
|---|---|
| Una frase del guion | voz de esa toma → edit → vista previa y render de gráficas afectadas → XML |
| Un first frame | video de esa toma → tabla de clips finales → edit → XML |
| Un clip de video | tabla de clips finales → edit → XML |
| La música | edit → XML |
| El texto de una gráfica | vista previa → render de esa toma → XML |
| Montaste vos en Premiere y querés las gráficas ajustadas | exportá un mp4 → pedí la sincronización → vista previa → render de **todas** las gráficas → XML **solo de gráficas** para pegar |

- Si el edit cambia la duración de una gráfica, el generador del XML te dice cuál volver a renderizar.
- **Ojo:** al rehacer el edit o un render se reemplazan archivos con el mismo nombre (música del edit, imágenes fijas, gráficas). Si Premiere ya los usa, van a cambiar ahí. Copiá antes lo que quieras conservar.
- Cada XML nuevo sale con otra versión (V02, V03). No se importa solo.

Pedido típico:

```text
Cambié la locución de la toma 12 en el guion. Rehacé todo lo que dependa de eso y decime qué archivos cambiaron.
```

---

## 6. Modelos y costos

| Para | Principal | Si no está disponible |
|---|---|---|
| Texto y prompts | Claude Sonnet 5.5 | Opus 5.5 → Haiku 5.5 |
| Imágenes | Nano Banana 2.1 | Nano Banana Pro → Nano Banana 2 |
| Video | MiniMax H3 u Omni 1.2 Flash | si sale mal: Kling 4.0 → Seedance 2.5 |
| Voz | ElevenLabs v4 | v3 → Multilingual v2 |
| Música | ElevenLabs Music v2 | Lyria 3 Pro → ElevenLabs v1 → Suno |

Referencia en créditos de Magnific al 25/11/2026 (**confirmá siempre antes de generar**):

| Pieza | Por unidad | Video de ~50 tomas |
|---|---|---|
| Imagen 2K | 65 | ~6.800 (2 opciones por toma) |
| Clip MiniMax H3 Max Turbo, 6 s | 240 | ~12.500 |
| Clip Omni, 8 s | 1.120 | ~58.000 |
| Clip Kling 4.0, 8 s | 1.520 | solo reintentos |
| Clip Seedance 2.5, 8 s | 3.520 | solo reintentos |

---

## 7. Problemas comunes

| Problema | Qué hacer |
|---|---|
| No aparecen las skills | Repetí el paso 2.3 y abrí una sesión nueva |
| «No encontré ffmpeg» | Instalalo y reiniciá la app |
| «No cargó Montserrat» | Revisá tu conexión a internet |
| «Faltan archivos de voz» | Revisá nombres en `02_VO`; si se usó otro modelo de voz, pedile a Claude que ajuste `proyecto.json` |
| No alcanza el espacio | Liberá disco C o pedí renderizar por tandas |
| «La gráfica tiene N cuadros y el edit pide M» | Volvé a renderizar esa toma |
| Medios sin vincular en Premiere | Vinculá apuntando a la carpeta del proyecto en la unidad compartida |
| Premiere no responde a Claude | Abrí el panel del conector, comprobá que diga «Running» y cerrá cualquier diálogo abierto |
| Un modelo no está disponible | Claude pasa al siguiente y te avisa |
| No sabés en qué quedó el proyecto | Usá la skill 00 (sección 3, punto 7) |

Si te trabás, pegale a Claude el mensaje de error completo.

---

## 8. Checklist de entrega

- [ ] Contenido aprobado por el cliente o HSE, sin `[A CONFIRMAR]` pendientes
- [ ] Todas las tomas con video definitivo (sin imágenes provisorias)
- [ ] Video completo mirado de corrido, con sonido
- [ ] Voz clara, con aire entre frases; música por debajo de la voz
- [ ] Gráficas sin errores de ortografía
- [ ] Sin texto falso, logos inventados ni fallas de EPP en la imagen
- [ ] Proyecto de Premiere guardado en `02_PREMIERE_AFTER`
- [ ] Exportación final en `05_ENTREGA`
- [ ] Prompts y documentos guardados en `03_AI\04_PROMPTS`
- [ ] Cada archivo en la carpeta y con el nombre que define `rt-00-estructura-naming`

---

## 9. Glosario

| Término | Significado |
|---|---|
| Skill | Instrucciones y scripts que le enseñan a Claude un paso del trabajo |
| Shot list | Tabla con todas las tomas: plano, cámara, personajes y lugar |
| Plate | Imagen de un lugar vacío, usada como referencia |
| First frame | Primera imagen de una toma; de ahí se genera el video |
| Sheet de props | Lámina con las herramientas vistas desde varios ángulos |
| VO | Voz en off |
| Créditos | Lo que consume cada generación en Magnific o ElevenLabs |
| ProRes 4444 con alfa | Video de alta calidad con fondo transparente |
| XML | Archivo con el montaje que Premiere puede importar |
| EPP | Elementos de protección personal |
| HSE | Área de salud, seguridad y ambiente |

**Para ver ejemplos reales:** los documentos de `RT_CLEAR_PETROLEUM_LINEA_DE_FUEGO\03_AI\04_PROMPTS` y el HTML aprobado en `skillsV2\rt-clear-v2-09-graficas\assets\aprobado\`.
