# Tres de la mañana · Shot list

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere**  
**Tomas:** 63 (las 2 pantallas divididas, tomas 60 y 61, se generan en una sola imagen) · **Duración:** 4:33 (273 s) · **Plates de locación:** 14 (5 nuevas: P23 y las variantes P23B, P23C, P8C y P12C) + 5 infografías CG sin plate (tomas 13, 23, 30, 49, 52) · **Versión:** 1.0  
**Basado en:** `claude/roger-that-clear-plan-de-evacuacion-v2-script.md` (guion v2.0 de 63 tomas, 20/11)  
**Alcance:** shot list, mapa de plates y guía de texto. Los prompts de frames, video, voz y música son los pasos siguientes. **No reemplaza** el shot list de la v1.0 (`roger-that-clear-plan-de-evacuacion-shot-list.md`), que queda intacto.

> **Lectura que tomé:** (1) no cambié la locución ni el orden del guion v2.0: las 63 locuciones salen literales del archivo; (2) como el guion no abre en P1 y no pediste drone, **resolví sin drone** las tomas 8, 22, 24, 48, 50 y 63 (decisión 1); (3) respeté el máximo de 3 personajes interactuando: en las tomas 31 y 33 el guion traía cuatro y bajé uno al fondo o al borde (decisión 2); (4) reutilicé todas las plates del proyecto que servían y dejé **5 nuevas**, todas del pasillo del módulo de cabinas (P23 y variantes) y de dos variantes de luz; (5) el atrezo de la moto sale de **A1**, que ya existe en el proyecto.

---

## 1. Orden de trabajo

1. **Plates a generar** (los prompts van en el paso 3): primero **P23** (pasillo del módulo de cabinas, de noche; tomas 7 y 36), después sus variantes **P23B** (día; tomas 21, 34 y 35) y **P23C** (amanecer; tomas 42 a 44) con P23 adjunta como referencia de arquitectura, y las variantes **P8C** (explanada de noche; tomas 8 y 37 a 40, con P8 adjunta) y **P12C** (control de acceso de noche; tomas 29 y 41, con P12B adjunta). Las otras 9 plates (P5, P6, P7, P8, P9, P12B, P13, P18 y P22) ya están en el proyecto.
2. **Hojas de personaje.** Adjuntar la hoja A de FG3 Yamila, FG1 Silvana, G3 Sergio, FO1 Gabriela, G5 José y FG2 Norma; la hoja B (rostro) solo en los primeros planos con la cara a la vista; y S1 (uniforme) + S2 (EPP) si las tenés. **No se usa ningún otro personaje** (sin Aníbal ni Tomás de la v1.0).
3. **Atrezo recurrente.** **A1** (moto, casco de moto y chaleco reflectivo) ya existe en `03_AI/00_IMAGENES/Locaciones/A1.png`: se adjunta en las 10 tomas del trayecto. Revisarla antes de generar los frames de P22 y P12B (decisión 6).
4. **Frames (paso 4)** en el orden de la tabla de la sección 5, sin texto. Lo que no está en la plate (humo gris, baliza roja encendida, diagrama de evacuación enmarcado, pulsador de alarma, detector de humo, camilla, ambulancia, camión) **se agrega en el frame**. **Clips (paso 5)** desde los frames aprobados.
5. **Texto sobre el video (sección 6)** en posproducción, sincronizado con la locución final de ElevenLabs.

## 2. Reglas de consistencia

- **Cast cerrado.** Seis personajes con hoja aprobada: Yamila (protagonista), Silvana (compañera de brigada), Sergio (brigadista), Gabriela (HSE), José (supervisor) y Norma (comunicación y acceso). Cualquier otra persona en pantalla es una silueta sin rostro legible o un par de manos anónimas. Sin Soledad, Gustavo, Aníbal ni Tomás.
- **Uniforme de Clear.** Overol azul marino mate, cuello cerrado, cinta reflectiva plateada de 5 cm, parche de bandera argentina en la manga izquierda alta y pecho izquierdo liso (sin logos).
- **Cascos y guantes para distinguir de lejos.** Gabriela: casco blanco, auriculares amarillos y guantes de cuero amarillo dorado con puños grises. Norma: casco blanco, tapones de espuma verde con cordón azul y guantes negros con almohadillas verde lima; su overol lleva cierre central. José: casco blanco, auriculares amarillos y guantes de cuero amarillo dorado `[A CONFIRMAR]` (su hoja no define EPP). Yamila, Silvana y Sergio: el EPP que muestre su hoja y S2; si no define colores distintivos, se fija en el primer frame aprobado de cada uno `[A CONFIRMAR]`.
- **EPP por modo.** *Cabina de noche* (P9, tomas 1 a 6 y 60): Yamila con ropa de descanso lisa, sin logos, con el casco y los guantes a la vista. *Evacuación de noche* (P23, P8C; tomas 7, 8 y 38): Yamila y Silvana con campera sobre la ropa de descanso. *Brigada de noche* (tomas 36 a 41): José, Sergio y Norma con overol y casco puesto o en la mano. *Rincón, módulo, consultorio y pasillo de día* (P5, P6, P13, P23B, P23C): casco y guantes a la vista y no puestos; salvo la toma 35, donde Yamila lleva el casco puesto en el simulacro. *Control de acceso, explanada y yacimiento* (P12B, P12C, P8, P18): casco en la mano o puesto, guantes a la vista. *Trayecto* (tomas 48 a 61): Yamila con ropa de calle y campera, casco de moto, chaleco reflectivo y luz encendida (referencia A1).
- **Plates como entorno fijo.** Cada toma usa su plate sin cambios; si el modelo reinventa el lugar, se regenera con la plate como primera referencia. El módulo blanco de P8 y P8C es **el mismo módulo de cabinas** cuyo pasillo es P23: las puertas y las ventanas tienen que coincidir.
- **Máximo 3 personajes interactuando** por toma. Los grupos más grandes aparecen como figuras chicas, de espaldas o desenfocadas, y solo en planos generales (tomas 8, 34, 38 y 63).
- **Sin drone.** El guion no abre en P1 y no se pidió drone: los movimientos aéreos del guion se resolvieron con dolly out, empuje lento, travelling y ángulo alto (decisión 1).
- **Sensibles** (tomas 3, 5, 12, 28 y 29): sin gore ni sangre, sin gestos exagerados; el casco de Silvana queda a la vista en la toma 28 y la camilla de la 29 va vacía; paramédicos y bomberos nunca con rostro.
- **Pantallas, carteles y tableros en blanco** o con íconos sin letras (tablets, celulares, mapas, pulsador, diagrama de evacuación, señales, hojas y carpetas). Todas las palabras van en la sección 6.
- **Nadie se burla de Yamila** y el humo no tiene causa atribuida a ninguna persona.

## 3. Referencias a tener a mano

| Referencia | Qué es | Se adjunta en tomas |
|---|---|---|
| FG3 Yamila: turnaround (hoja A) | Identidad de Yamila | 2 a 10, 14, 15, 18 a 20, 25, 26, 31, 32, 34, 35, 38, 46, 48, 50, 51, 53, 54, 56 a 63 (35) |
| FG1 Silvana: turnaround (hoja A) | Identidad de Silvana | 7, 8, 26, 28, 31, 32, 34, 36, 38, 46, 62, 63 (12) |
| G3 Sergio: turnaround (hoja A) | Identidad de Sergio | 27, 31, 33, 34, 39, 42, 44, 63 (8) |
| FO1 Gabriela: turnaround (hoja A) | Identidad de Gabriela | 9 a 12, 14 a 19, 26, 27, 31, 33, 34, 45 a 47, 63 (19) |
| G5 José: turnaround (hoja A) | Identidad de José | 29, 33, 34, 37, 39, 41 a 43, 45, 63 (10) |
| FG2 Norma: turnaround (hoja A) | Identidad de Norma | 33, 40, 41, 45, 51, 53, 63 (7) |
| FG3 Yamila: rostro (hoja B) | Primeros planos con la cara a la vista | 3, 5, 10, 20, 25, 35, 53, 57, 59, 62 (10) |
| FG1 Silvana: rostro (hoja B) | Primeros planos con la cara a la vista | 32 (1) |
| FO1 Gabriela: rostro (hoja B) | Primeros planos con la cara a la vista | 10, 16, 46 (3) |
| G5 José: rostro (hoja B) | Primeros planos con la cara a la vista | 37, 43 (2) |
| FG2 Norma: rostro (hoja B) | Primeros planos con la cara a la vista | 40 (1) |
| A1 Atrezo de camino (existente) | Moto, casco de moto y chaleco reflectivo, sin logos | 48, 50, 51, 54 a 59, 61 (10) |
| S1 + S2 | Hojas de detalle de uniforme y EPP | 9 a 12, 14 a 20, 25 a 29, 31 a 35, 37, 39 a 47, 62, 63 (33); solo S2 en la 2 (1) |
| Plate P5 | Rincón de seguridad del container (reutilizada) | 9 a 12, 16 a 20, 26, 33, 45 a 47 (14) |
| Plate P6 | Pasillo de paneles del módulo de capacitación (reutilizada) | 14, 15, 25, 31, 32 (5) |
| Plate P7 | Campamento visto desde un punto elevado (reutilizada) | 22 (1) |
| Plate P8 | Explanada de ripio del campamento, atardecer (reutilizada) | 62 (1) |
| Plate P8C | Explanada de ripio del campamento, noche (variante nueva) | 8, 37 a 40 (5) |
| Plate P9 | Cabina de descanso, noche (reutilizada) | 1 a 6, 60 (7) |
| Plate P12B | Puesto de control de acceso, atardecer (reutilizada) | 51, 53, 57 a 59, 61 (6) |
| Plate P12C | Puesto de control de acceso, noche (variante nueva) | 29, 41 (2) |
| Plate P13 | Consultorio del campamento (reutilizada) | 27, 28 (2) |
| Plate P18 | Yacimiento a ras de suelo, amanecer (reutilizada) | 24, 63 (2) |
| Plate P22 | Ruta de acceso al campamento, sol bajo (reutilizada) | 48, 50, 54 a 56 (5) |
| Plate P23 | Pasillo del módulo de cabinas, noche (nueva) | 7, 36 (2) |
| Plate P23B | Pasillo del módulo de cabinas, día (variante nueva) | 21, 34, 35 (3) |
| Plate P23C | Pasillo del módulo de cabinas, amanecer (variante nueva) | 42 a 44 (3) |

Tomas sin plate (infografía CG): **13, 23, 30, 49, 52**. En esas tomas no se adjunta ninguna referencia.

## 4. Mapa de plates

| Código | Lugar | Tomas | Nueva / reutilizada |
|---|---|---|---|
| P5 | Rincón de seguridad del container | 9 a 12, 16 a 20, 26, 33, 45 a 47 (14) | Reutilizada |
| P6 | Pasillo de paneles del módulo de capacitación | 14, 15, 25, 31, 32 (5) | Reutilizada |
| P7 | Campamento visto desde un punto elevado | 22 (1) | Reutilizada |
| P8 | Explanada de ripio del campamento, atardecer | 62 (1) | Reutilizada |
| P8C | Explanada de ripio del campamento, noche | 8, 37 a 40 (5) | Variante nueva |
| P9 | Cabina de descanso, noche | 1 a 6, 60 (7) | Reutilizada |
| P12B | Puesto de control de acceso, atardecer | 51, 53, 57 a 59, 61 (6) | Reutilizada |
| P12C | Puesto de control de acceso, noche | 29, 41 (2) | Variante nueva |
| P13 | Consultorio del campamento | 27, 28 (2) | Reutilizada |
| P18 | Yacimiento a ras de suelo, amanecer | 24, 63 (2) | Reutilizada |
| P22 | Ruta de acceso al campamento, sol bajo | 48, 50, 54 a 56 (5) | Reutilizada |
| P23 | Pasillo del módulo de cabinas, noche | 7, 36 (2) | Nueva |
| P23B | Pasillo del módulo de cabinas, día | 21, 34, 35 (3) | Variante nueva |
| P23C | Pasillo del módulo de cabinas, amanecer | 42 a 44 (3) | Variante nueva |

**Por qué hacen falta las nuevas.** La emergencia de apertura ocurre en el interior del módulo de cabinas y vuelve en tres momentos (el simulacro del «antes», la misma noche del «durante» y el amanecer del «después»): ninguna plate de la biblioteca es un pasillo con puertas de cabina, luces de emergencia y flechas verdes en el piso. Por eso una plate base (**P23**) y dos variantes de luz. **P8C** y **P12C** solo cambian la luz de plates ya aprobadas (explanada y control de acceso) para que la misma noche tenga la misma arquitectura.

**Requisitos de las plates nuevas** (los prompts completos van en el paso 3):

- **P23 · Pasillo del módulo de cabinas, de noche.** Pasillo angosto de un módulo prefabricado blanco, con 4 o 5 puertas de cabina a los lados (la misma estética que P9), piso con **flechas verdes** que llevan a una puerta de salida al fondo con luz de emergencia verde, baliza apagada sobre una puerta, un pulsador de alarma montado en la pared con un espacio libre (el pulsador rojo se agrega en el frame) y un tablero eléctrico cerrado. Cámara a 1,6 m, de frente al fondo. **Sin humo, sin personas, sin carteles ni letras.**
- **P23B / P23C · variantes día y amanecer.** Igual arquitectura que P23, con P23 como referencia; luz blanca pareja de día y luz celeste por la ventana al amanecer; las luces de emergencia apagadas.
- **P8C · Explanada de noche.** El mismo módulo blanco y la misma explanada que P8, con iluminación de campamento (foco alto, luz fría) y cielo nocturno; el extintor de rueda, el banco y el bidón se conservan. Sin personas.
- **P12C · Control de acceso, de noche.** La misma barrera, casilla y mesa que P12B, con luz de poste y de casilla encendidas. Sin personas ni vehículos (la ambulancia y el camión se agregan en el frame).

## 5. Shot list

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC00-01 | 1 | 3 | Plano detalle · 100mm macro | Macro casi estático | «Son las tres de la mañana.» | P9 Cabina de descanso, noche | — (sin personajes) | Plate P9 | «03:00» |
| SC00-02 | 2 | 4 | Plano medio · 35mm | Dolly in lento | «Yamila tiene veintitrés años y duerme en el campamento.» | P9 Cabina de descanso, noche | Yamila | FG3 Yamila: turnaround (hoja A); S2 EPP (casco y guantes a la vista); Plate P9 | — |
| SC00-03 | 3 | 3 | Primer plano · 85mm | Fijo | «De pronto, suena la alarma.» | P9 Cabina de descanso, noche | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); Plate P9 | — |
| SC00-04 | 4 | 4 | Plano detalle · 100mm macro | Rack focus de la rendija a los pies de Yamila | «Por debajo de la puerta entra humo gris.» | P9 Cabina de descanso, noche | Yamila (solo los pies) | FG3 Yamila: turnaround (hoja A) (solo los pies); Plate P9 | — |
| SC00-05 | 5 | 4 | Primer plano · 85mm | Handheld leve | «Y Yamila, sentada en la cama, no sabe qué hacer.» | P9 Cabina de descanso, noche | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); Plate P9 | — |
| SC00-06 | 6 | 4 | Plano medio · 35mm | Steadicam siguiendo el giro de Yamila | «Pero hace unos días alguien le mostró el plan.» | P9 Cabina de descanso, noche | Yamila | FG3 Yamila: turnaround (hoja A); Plate P9 | — |
| SC00-07 | 7 | 4 | Plano medio · 35mm | Steadicam siguiendo a las dos | «Siguió las flechas verdes hasta la salida.» | P23 Pasillo del módulo de cabinas, noche (nueva) | Yamila, Silvana | FG3 Yamila: turnaround (hoja A); FG1 Silvana: turnaround (hoja A); Plate P23 | — |
| SC00-08 | 8 | 4 | Plano general · 24mm | Dolly out lento, ángulo alto | «Esta vez, el plan funcionó. Pero casi nadie lo logra.» | P8C Explanada de ripio del campamento, noche (variante nueva) | Yamila (figura chica), Silvana (figura chica), extras anónimos, figuras chicas sin rostro legible | FG3 Yamila: turnaround (hoja A) (figura chica); FG1 Silvana: turnaround (hoja A) (figura chica); Plate P8C | — |
| SC01-09 | 9 | 4 | Plano medio · 35mm | Travelling lateral lento | «Gabriela, de HSE, se lo había explicado la primera semana.» | P5 Rincón de seguridad del container | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-10 | 10 | 5 | Primer plano · 85mm | Rack focus de Gabriela a Yamila | «Un plan de contingencias controla la emergencia y minimiza sus consecuencias.» | P5 Rincón de seguridad del container | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); FG3 Yamila: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «PLAN DE CONTINGENCIAS» |
| SC01-11 | 11 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Tiene una estructura estratégica y operativa para responder.» | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ESTRATÉGICA» · «OPERATIVA» |
| SC01-12 | 12 | 4 | Primer plano · 85mm | Fijo | «Ante una emergencia, la gente reacciona con pánico y gritos.» | P5 Rincón de seguridad del container | Gabriela (solo manos, sostienen la tablet) | FO1 Gabriela: turnaround (hoja A) (solo manos, sostienen la tablet); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-13 | 13 | 5 | Infografía CG | Fijo (animación CG) | «En un incendio, el 94% no usa las salidas de emergencia.» | Sin plate (infografía CG) | — (sin personajes) | — | «94%» |
| SC01-14 | 14 | 4 | Plano medio · 35mm | Fijo | «Y el 87% ni siquiera intenta usarlas.» | P6 Pasillo de paneles del módulo de capacitación | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P6 | «87%» |
| SC01-15 | 15 | 4 | Plano medio · 35mm | Steadicam siguiendo a las dos | «Por eso existe el plan: para que no tengas que improvisar.» | P6 Pasillo de paneles del módulo de capacitación | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P6 | — |
| SC01-16 | 16 | 5 | Primer plano · 85mm | Handheld leve | «Cuidar a visitantes y colaboradores, mejorar la seguridad, proteger los bienes.» | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «VISITANTES Y COLABORADORES» · «SEGURIDAD» · «BIENES» |
| SC01-17 | 17 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Cumplir la ley y analizar las amenazas de cada instalación.» | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «CUMPLIMIENTO LEGAL» · «ANÁLISIS DE AMENAZAS» · «PO-02 REV. 5» |
| SC01-18 | 18 | 6 | Plano medio · 50mm | Dolly in lento | «Lo respaldan la Ley 19.587, el Decreto 351/79 y la ISO 45001.» | P5 Rincón de seguridad del container | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LEY 19.587 · DEC. 351/79» · «ISO 45001:2018» |
| SC02-19 | 19 | 4 | Plano medio · 35mm | Fijo | «Tres palabras para entender el plan: contingencia, emergencia y evacuación.» | P5 Rincón de seguridad del container | Gabriela, Yamila | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «CONTINGENCIA» · «EMERGENCIA» · «EVACUACIÓN» |
| SC02-20 | 20 | 4 | Primer plano · 85mm | Rack focus de Yamila al pizarrón | «Contingencia: algo posible, no deseado, con potencial de daño.» | P5 Rincón de seguridad del container | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «CONTINGENCIA» |
| SC02-21 | 21 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Emergencia: un suceso súbito que ya ocurrió y produce daño.» | P23B Pasillo del módulo de cabinas, día (variante nueva) | — (sin personajes) | Plate P23B | «EMERGENCIA» |
| SC02-22 | 22 | 6 | Plano general · 24mm | Cenital con descenso lento (ángulo alto sobre P7) | «Evacuar: llevar personas de una zona de mayor amenaza a otra de menor peligro.» | P7 Campamento visto desde un punto elevado | grupo pequeño de figuras anónimas, sin rostro legible | Plate P7 | «EVACUACIÓN» |
| SC03-23 | 23 | 5 | Infografía CG | Fijo (animación CG) | «Hay once contingencias posibles: incendio, explosión, derrames, fugas de gas.» | Sin plate (infografía CG) | — (sin personajes) | — | «11 CONTINGENCIAS» |
| SC03-24 | 24 | 5 | Plano general · 24mm | Empuje lento | «Accidentes de tránsito, emergencia médica, descontrol de pozo, clima extremo.» | P18 Yacimiento a ras de suelo, amanecer | — (sin personajes) | Plate P18 | — |
| SC03-25 | 25 | 4 | Primer plano · 85mm | Fijo | «Y por último: incidentes especiales, conflictos y sabotaje.» | P6 Pasillo de paneles del módulo de capacitación | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P6 | — |
| SC03-26 | 26 | 5 | Plano medio · 35mm | Dolly in lento | «Cada contingencia se mide por su magnitud: baja, media o alta.» | P5 Rincón de seguridad del container | Gabriela, Yamila, Silvana | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); FG1 Silvana: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «MAGNITUD» |
| SC03-27 | 27 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Baja: sin asistencia médica, y la persona sigue trabajando.» | P13 Consultorio del campamento | Gabriela (solo manos), Sergio (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos); G3 Sergio: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P13 | «BAJA» |
| SC03-28 | 28 | 4 | Plano medio · 35mm | Fijo | «Media: necesita asistencia médica y no puede retomar sus tareas.» | P13 Consultorio del campamento | Silvana, manos anónimas con guantes de látex | FG1 Silvana: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P13 | «MEDIA» |
| SC03-29 | 29 | 4 | Plano general · 24mm | Dolly out lento | «Alta: interviene Emergencias Médicas; no puede valerse por sí misma.» | P12C Puesto de control de acceso, noche (variante nueva) | José (en el borde del cuadro, desenfocado), manos anónimas, ambulancia genérica sin logos | G5 José: turnaround (hoja A) (en el borde del cuadro, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P12C | «ALTA» |
| SC04-30 | 30 | 5 | Infografía CG | Fijo (animación CG) | «Tres etapas: el antes, el durante y el después.» | Sin plate (infografía CG) | — (sin personajes) | — | «PREPARACIÓN» · «RESPUESTA» · «RECUPERACIÓN» |
| SC04-31 | 31 | 4 | Plano medio · 35mm | Dolly in lento | «El antes es el escudo, cuando todo está en calma.» | P6 Pasillo de paneles del módulo de capacitación | Gabriela, Yamila, Silvana, Sergio (al fondo, desenfocado) | FO1 Gabriela: turnaround (hoja A); FG3 Yamila: turnaround (hoja A); FG1 Silvana: turnaround (hoja A); G3 Sergio: turnaround (hoja A) (al fondo, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P6 | «1 · ANTES» |
| SC04-32 | 32 | 4 | Primer plano · 85mm | Fijo | «Primero: identificar qué puede fallar, como un incendio.» | P6 Pasillo de paneles del módulo de capacitación | Silvana, Yamila (al fondo, desenfocada) | FG1 Silvana: turnaround (hoja A) + rostro (hoja B); FG3 Yamila: turnaround (hoja A) (al fondo, desenfocada); S1 uniforme + S2 EPP (si las tenés); Plate P6 | «IDENTIFICAR RIESGOS» |
| SC04-33 | 33 | 5 | Plano medio · 35mm | Travelling lateral | «Luego, asignar roles claros: quién lidera, quién llama, quién comunica.» | P5 Rincón de seguridad del container | José, Norma, Sergio, Gabriela (solo manos, en el borde) | G5 José: turnaround (hoja A); FG2 Norma: turnaround (hoja A); G3 Sergio: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo manos, en el borde); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LIDERA» · «LLAMA» · «COMUNICA» |
| SC04-34 | 34 | 5 | Plano general · 24mm | Fijo | «Y simulacros: practicar de verdad cada escenario posible y mejorarlo.» | P23B Pasillo del módulo de cabinas, día (variante nueva) | Yamila (figura chica), Silvana (figura chica), Sergio (figura chica), José (figura chica), Gabriela (figura chica) | FG3 Yamila: turnaround (hoja A) (figura chica); FG1 Silvana: turnaround (hoja A) (figura chica); G3 Sergio: turnaround (hoja A) (figura chica); G5 José: turnaround (hoja A) (figura chica); FO1 Gabriela: turnaround (hoja A) (figura chica); S1 uniforme + S2 EPP (si las tenés); Plate P23B | «SIMULACRO» |
| SC04-35 | 35 | 4 | Primer plano · 85mm | Steadicam, avance muy lento | «Yamila lo practicó. Y su cuerpo lo recordó.» | P23B Pasillo del módulo de cabinas, día (variante nueva) | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P23B | — |
| SC05-36 | 36 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Durante: apenas se detecta algo anormal, se activa la alarma.» | P23 Pasillo del módulo de cabinas, noche (nueva) | Silvana (solo manos) | FG1 Silvana: turnaround (hoja A) (solo manos); Plate P23 | «2 · DURANTE» · «ALARMA» |
| SC05-37 | 37 | 4 | Primer plano · 85mm | Rack focus de su cara al handy | «Se evalúa la gravedad: protocolo leve, moderado o severo.» | P8C Explanada de ripio del campamento, noche (variante nueva) | José | G5 José: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P8C | «GRAVEDAD» |
| SC05-38 | 38 | 4 | Plano general · 24mm | Dolly out lento | «Se contiene, y lo primero es evacuar a todos.» | P8C Explanada de ripio del campamento, noche (variante nueva) | Yamila (figura chica), Silvana (figura chica), fila de extras anónimos, figuras chicas sin rostro legible | FG3 Yamila: turnaround (hoja A) (figura chica); FG1 Silvana: turnaround (hoja A) (figura chica); Plate P8C | «EVACUAR» |
| SC05-39 | 39 | 4 | Plano medio · 35mm | Travelling lateral | «Y también: usar extintores y cortar el gas.» | P8C Explanada de ripio del campamento, noche (variante nueva) | Sergio, José (al fondo, nítido) | G3 Sergio: turnaround (hoja A); G5 José: turnaround (hoja A) (al fondo, nítido); S1 uniforme + S2 EPP (si las tenés); Plate P8C | «EXTINTORES» · «CORTE DE GAS» |
| SC05-40 | 40 | 4 | Primer plano · 85mm | Handheld leve | «Se comunica a los equipos, para evitar rumores y pánico.» | P8C Explanada de ripio del campamento, noche (variante nueva) | Norma, grupo desenfocado al fondo | FG2 Norma: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P8C | «COMUNICACIÓN» |
| SC05-41 | 41 | 5 | Plano general · 24mm | Dolly out lento | «Si supera la capacidad interna, se da acceso a los servicios públicos.» | P12C Puesto de control de acceso, noche (variante nueva) | Norma, José, ambulancia y camión de bomberos genéricos, sin logos | FG2 Norma: turnaround (hoja A); G5 José: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P12C | «COORDINACIÓN EXTERNA» |
| SC06-42 | 42 | 4 | Plano medio · 35mm | Steadicam siguiendo a los dos | «Pasado el peligro, empieza el regreso a la normalidad.» | P23C Pasillo del módulo de cabinas, amanecer (variante nueva) | José, Sergio | G5 José: turnaround (hoja A); G3 Sergio: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P23C | «3 · DESPUÉS» |
| SC06-43 | 43 | 4 | Primer plano · 85mm | Handheld leve | «Se evalúan los daños: infraestructura, equipos, datos.» | P23C Pasillo del módulo de cabinas, amanecer (variante nueva) | José | G5 José: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P23C | «EVALUAR DAÑOS» |
| SC06-44 | 44 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Se restauran primero los servicios críticos, y luego los demás.» | P23C Pasillo del módulo de cabinas, amanecer (variante nueva) | Sergio (solo manos) | G3 Sergio: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P23C | «RESTAURAR» |
| SC06-45 | 45 | 4 | Plano medio · 35mm | Fijo | «Los roles de emergencia se desactivan: vuelve el mando habitual.» | P5 Rincón de seguridad del container | José, Gabriela, Norma | G5 José: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A); FG2 Norma: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «TRANSICIÓN DE MANDO» |
| SC06-46 | 46 | 5 | Primer plano · 85mm | Handheld leve | «Se reúne al equipo: ¿qué funcionó y qué falló?» | P5 Rincón de seguridad del container | Gabriela, Yamila (al fondo, desenfocada), Silvana (al fondo, desenfocada) | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); FG3 Yamila: turnaround (hoja A) (al fondo, desenfocada); FG1 Silvana: turnaround (hoja A) (al fondo, desenfocada); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LECCIONES APRENDIDAS» |
| SC06-47 | 47 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Se actualiza el plan, y el ciclo vuelve a empezar.» | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ACTUALIZAR EL PLAN» |
| SC07-48 | 48 | 5 | Plano general · 24mm | Travelling lateral lento siguiendo la moto | «Yamila vuelve a casa. El camino también se cuida.» | P22 Ruta de acceso al campamento, sol bajo | Yamila (figura chica) | FG3 Yamila: turnaround (hoja A) (figura chica); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P22 | «IN ÍTINERE» |
| SC07-49 | 49 | 5 | Infografía CG | Fijo (animación CG) | «Un accidente in itínere es un hecho súbito y violento, en el trayecto directo entre tu casa y el trabajo.» | Sin plate (infografía CG) | — (sin personajes) | — | «LEY 24.557 · ART. 6» |
| SC07-50 | 50 | 5 | Plano general · 24mm | Dolly out lento, ángulo alto | «Primero: el recorrido debe ser el normal y habitual, sin pausas largas por intereses personales.» | P22 Ruta de acceso al campamento, sol bajo | Yamila (figura chica) | FG3 Yamila: turnaround (hoja A) (figura chica); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P22 | «1 · RECORRIDO HABITUAL» |
| SC07-51 | 51 | 4 | Plano medio · 35mm | Dolly in lento | «Segundo: el trayecto va de tu casa al trabajo, o del trabajo a tu casa.» | P12B Puesto de control de acceso, atardecer | Yamila, Norma | FG3 Yamila: turnaround (hoja A); FG2 Norma: turnaround (hoja A); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P12B | «2 · CASA ↔ TRABAJO» |
| SC07-52 | 52 | 5 | Infografía CG | Fijo (animación CG) | «Tercero: solo se aceptan tres desvíos. Estudio, otro trabajo, o un familiar directo enfermo.» | Sin plate (infografía CG) | — (sin personajes) | — | «ESTUDIO» · «OTRO TRABAJO» · «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE» · «3 · DESVÍOS» |
| SC07-53 | 53 | 4 | Primer plano · 85mm | Fijo | «Y todo desvío se avisa antes y por escrito al empleador.» | P12B Puesto de control de acceso, atardecer | Yamila, Norma (en el borde, recibe la hoja) | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); FG2 Norma: turnaround (hoja A) (en el borde, recibe la hoja); Plate P12B | «POR ESCRITO» |
| SC07-54 | 54 | 5 | Plano medio · 35mm | Travelling lateral | «Las causas de estos accidentes pueden ser técnicas: el vehículo, la ruta o la señalización.» | P22 Ruta de acceso al campamento, sol bajo | Yamila | FG3 Yamila: turnaround (hoja A); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P22 | «CAUSAS TÉCNICAS» |
| SC07-55 | 55 | 4 | Plano detalle · 100mm macro | Macro casi estático | «O pueden ser humanas: el celular, el apuro, el cansancio o el exceso de confianza.» | P22 Ruta de acceso al campamento, sol bajo | — (sin personajes) | A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P22 | «CAUSAS HUMANAS» |
| SC07-56 | 56 | 4 | Plano medio · 35mm | Dolly in lento | «Por eso, respetá las normas de tránsito y tu rol en la vía.» | P22 Ruta de acceso al campamento, sol bajo | Yamila, camión genérico sin logos | FG3 Yamila: turnaround (hoja A); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P22 | «NORMAS DE TRÁNSITO» |
| SC07-57 | 57 | 4 | Primer plano · 85mm | Fijo | «Usá siempre casco, luces y chaleco reflectivo.» | P12B Puesto de control de acceso, atardecer | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P12B | «CASCO · LUCES · CHALECO» |
| SC07-58 | 58 | 4 | Plano medio · 35mm | Fijo, sobre el hombro | «Y antes de salir, informate del tránsito y del transporte.» | P12B Puesto de control de acceso, atardecer | Yamila (de espaldas, sobre el hombro) | FG3 Yamila: turnaround (hoja A) (de espaldas, sobre el hombro); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P12B | «ANTES DE SALIR» |
| SC07-59 | 59 | 4 | Primer plano · 85mm | Rack focus de la mano a la moto | «Mientras manejás, evitá las distracciones: guardá el celular.» | P12B Puesto de control de acceso, atardecer | Yamila | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P12B | «CELULAR GUARDADO» |
| SC08-60 | 60 | 5 | Plano medio · 35mm | Pantalla dividida (una sola imagen) | «Error: quedarte paralizado. Correcto: seguir la salida y el plan.» | P9 Cabina de descanso, noche | Yamila (dos veces: mitad izquierda y mitad derecha) | FG3 Yamila: turnaround (hoja A) (dos veces: mitad izquierda y mitad derecha); Plate P9 | «INCORRECTO» · «CORRECTO» |
| SC08-61 | 61 | 5 | Plano medio · 35mm | Pantalla dividida (una sola imagen) | «Error: sin casco y con celular. Correcto: casco puesto y celular guardado.» | P12B Puesto de control de acceso, atardecer | Yamila (dos veces: mitad izquierda y mitad derecha) | FG3 Yamila: turnaround (hoja A) (dos veces: mitad izquierda y mitad derecha); A1 Atrezo de camino: moto, casco de moto y chaleco reflectivo; Plate P12B | «INCORRECTO» · «CORRECTO» |
| SC08-62 | 62 | 5 | Primer plano · 85mm | Steadicam, avance muy lento | «Cuando suena la alarma, no se improvisa: se ejecuta el plan.» | P8 Explanada de ripio del campamento, atardecer | Yamila, Silvana (en el borde) | FG3 Yamila: turnaround (hoja A) + rostro (hoja B); FG1 Silvana: turnaround (hoja A) (en el borde); S1 uniforme + S2 EPP (si las tenés); Plate P8 | — |
| SC08-63 | 63 | 4 | Plano general · 24mm | Dolly out lento | «Conocé el plan hoy, para no improvisar mañana.» | P18 Yacimiento a ras de suelo, amanecer | Yamila (figura chica), Silvana (figura chica), Sergio (figura chica), Gabriela (figura chica), José (figura chica), Norma (figura chica) | FG3 Yamila: turnaround (hoja A) (figura chica); FG1 Silvana: turnaround (hoja A) (figura chica); G3 Sergio: turnaround (hoja A) (figura chica); FO1 Gabriela: turnaround (hoja A) (figura chica); G5 José: turnaround (hoja A) (figura chica); FG2 Norma: turnaround (hoja A) (figura chica); S1 uniforme + S2 EPP (si las tenés); Plate P18 | «CONOCÉ EL PLAN» |

### Notas por toma

- **1, 21:** El detector de humo del techo no está en las plates: se agrega en el frame (apagado y quieto en la 21, con luz roja que parpadea en la 1).
- **2:** P9 ya trae el casco blanco y el overol colgados de un gancho; el guion dice «sobre la silla». Se deja el casco y los guantes a la vista en el lugar que muestre la plate, o se agrega una silla en el frame.
- **3, 4:** La luz roja de baliza por el borde de la puerta y el hilo de humo gris por debajo se agregan en el frame. P9 tiene la puerta en el borde derecho: la 3 y la 4 se encuadran de ese lado. Sin fuego y sin causa atribuida a nadie.
- **3, 5:** **Sensibles (miedo).** Sin gritos ni gesto exagerado: respiración corta, mirada fija en la puerta, mano en la manta. Nadie se burla de Yamila.
- **6:** El diagrama de evacuación enmarcado junto a la puerta se agrega en el frame: flechas verdes, sin letras ni texto, iluminado por una luz de emergencia verde.
- **7, 36:** P23 (nueva) de noche: el humo gris a la altura del techo y la baliza roja encendida se agregan en el frame; las flechas verdes del piso y la luz de emergencia verde van en la plate. En la 36 el pulsador de alarma es rojo, genérico y sin letras.
- **8:** En el guion era un drone ascendente. Ahora es un dolly out lento con ángulo alto sobre P8C (el mismo módulo blanco de P8, de noche). El humo en el techo y la fila de personas pequeñas se agregan en el frame.
- **12:** **Sensible (pánico).** Siluetas CG grises, sin rostro, en desorden dentro de un pasillo; sin gritos ni rostros desfigurados. La tablet se genera sin letras.
- **13, 23, 30, 49, 52:** Infografías CG sobrias, sin plate y sin letras: las barras, los íconos y el mapa van sin texto; los números y los rótulos entran en la sección 6. Sin llamas ni humo realistas, sin imágenes de choques.
- **14, 25, 26, 31:** Pantallas, tablets y carteles en blanco o con íconos sin letras. En la 26 los tres escalones del pizarrón (verde, amarillo y rojo) se dibujan en el frame.
- **16, 17, 19, 33:** Tarjetas de rol, carpetas, pictogramas y solapas de colores, sin texto legible.
- **22:** En el guion era un cenital con descenso sobre P8. P8 es una vista a ras del módulo y no tiene recorrido: se usa **P7** (campamento desde un punto elevado, con la huella central de ripio), que ya está aprobada. El tinte rojo suave (amenaza), el tinte verde suave (zona segura) y la línea de recorrido son CG sobre el frame (decisión 4).
- **24, 63:** En el guion eran drone descendente y ascendente sobre P1. Ahora son un empuje lento (24) y un dolly out lento (63) sobre P18, a ras de suelo (decisión 1). En la 24 los cuatro íconos CG se agregan en posproducción o en el frame, sin letras; en la 63 el grupo de seis, como figuras chicas en fila, caminando hacia el trabajo.
- **27:** Macro de manos: Gabriela y la mano de Sergio, que levanta el pulgar. Sin gore ni sangre.
- **28:** **Sensible.** Silvana con el cabestrillo recibido por manos anónimas con guantes de látex; sin gore ni gesto de dolor exagerado. Su casco queda a la vista sobre el escritorio.
- **29:** **Sensible.** Camilla vacía, sin accidentado. Ambulancia genérica, sin logos ni letras, con luces encendidas; manos anónimas; José, con el casco en la mano, desenfocado en el borde. Plate P12C (noche).
- **31:** En el guion eran cuatro personajes (Gabriela, Yamila, Silvana y Sergio). Para respetar el máximo de 3, **Sergio queda al fondo, desenfocado** (decisión 2).
- **33:** En el guion eran cuatro personajes. Para respetar el máximo de 3, **Gabriela queda solo con las manos y el hombro, en el borde del cuadro**, y José, Norma y Sergio se ven nítidos (decisión 2).
- **34:** Grupo de cinco como figuras chicas en fila; la identidad se da por casco, silueta y uniforme. La baliza gira en el frame.
- **38:** Los extras salen en fila con campera sobre la ropa de descanso; nadie corre ni grita. Yamila y Silvana son figuras chicas entre ellos.
- **39:** El extintor es el de rueda que ya está junto al módulo en P8 (se conserva en P8C); la válvula amarilla es genérica. Sin llamas grandes.
- **41:** Ambulancia y camión de bomberos genéricos, sin logos ni letras, con las luces encendidas; no hay bomberos ni paramédicos con rostro.
- **42, 43, 44:** P23C (amanecer): el humo ya se disipó y las luces de emergencia están apagadas. La linterna de José y el tablero abierto se agregan en el frame.
- **48, 50:** En el guion eran drone con travelling y cenital con descenso. Ahora son un travelling lateral lento y un dolly out con ángulo alto sobre P22; la línea verde y el desvío con el ícono de café (50) son CG sobre el frame. La moto, el casco de moto y el chaleco salen de la hoja A1.
- **51, 53, 57, 58, 59, 61:** La moto de Yamila aparece estacionada o cruzando la barrera de P12B; el casco de moto y el chaleco reflectivo son los de A1. En la 58 el mapa del celular es genérico, sin nombres de calles ni marcas de apps. En la 53 la hoja doblada va sin texto.
- **54, 55, 56:** La señal de tránsito genérica descolorida, los baches y el camión sin logos se agregan en el frame. No hay caída ni choque. En la 55 el celular boca arriba sobre el asiento tiene la pantalla en blanco; el halo rojo y los tres íconos son CG.
- **60, 61:** Una sola imagen con la misma posición y el mismo encuadre en las dos mitades; la cruz roja y el tilde verde se agregan en posproducción. En la 60 el humo bajo la puerta va solo en la mitad izquierda.
- **62:** P8 al atardecer: la baliza apagada se agrega en el frame, desenfocada al fondo.

### Resumen por personaje

| Personaje | Tomas |
|---|---|
| Yamila | 2 a 10, 14, 15, 18 a 20, 25, 26, 31, 32, 34, 35, 38, 46, 48, 50, 51, 53, 54, 56 a 63 (35) |
| Silvana | 7, 8, 26, 28, 31, 32, 34, 36, 38, 46, 62, 63 (12) |
| Sergio | 27, 31, 33, 34, 39, 42, 44, 63 (8) |
| Gabriela | 9 a 12, 14 a 19, 26, 27, 31, 33, 34, 45 a 47, 63 (19) |
| José | 29, 33, 34, 37, 39, 41 a 43, 45, 63 (10) |
| Norma | 33, 40, 41, 45, 51, 53, 63 (7) |
| Sin personajes del cast | 1, 13, 21 a 24, 30, 49, 52, 55 (10) |
| Extras o manos anónimas | 8, 22, 28, 29, 38, 40, 41, 56 (8) |

### Distribución de planos

| Tipo | Cantidad | % | Objetivo |
|---|---|---|---|
| Plano general | 10 | 16 % | 15 % (≈ 9) |
| Plano medio | 21 | 33 % | 35 % (≈ 22) |
| Primer plano | 17 | 27 % | 30 % (≈ 19) |
| Plano detalle (10 macros + 5 infografías CG) | 15 | 24 % | 20 % (≈ 13) |
| **Total** | **63** | 100 %% | |

## 6. Guía de texto sobre el video

Los frames y clips se generan **sin texto**. Los tiempos se estiman a 2,5 palabras por segundo y se recortan para que cada texto quede al menos 1 s en pantalla; se ajustan con el audio real de ElevenLabs. Máximo 3 bloques a la vez (una lista de 2 a 5 ítems cuenta como un bloque). Los chips «1 · ANTES», «2 · DURANTE» y «3 · DESPUÉS» se mantienen en todas las tomas de su módulo.

| Toma | Tipo | Texto | Entra con la palabra | Salida |
|---|---|---|---|---|
| 1 | NUM | «03:00» | «tres» (≈ 0,8 s) | fin de la toma (3 s) |
| 10 | KEY | «PLAN DE CONTINGENCIAS» | «plan» (≈ 0,4 s) | fin de la toma (5 s) |
| 11 | LIST | «ESTRATÉGICA» | «estratégica» (≈ 1,2 s) | fin de la toma (4 s) |
| 11 | LIST | «OPERATIVA» | «operativa» (≈ 2,0 s) | fin de la toma (4 s) |
| 13 | NUM | «94%» | «94%» (≈ 1,6 s) | fin de la toma (5 s) |
| 14 | NUM | «87%» | «87%» (≈ 0,8 s) | fin de la toma (4 s) |
| 16 | LIST | «VISITANTES Y COLABORADORES» | «visitantes» (≈ 0,8 s) | fin de la toma (5 s) |
| 16 | LIST | «SEGURIDAD» | «seguridad» (≈ 2,8 s) | fin de la toma (5 s) |
| 16 | LIST | «BIENES» | «bienes» (≈ 4,0 s) | fin de la toma (5 s) |
| 17 | LIST | «CUMPLIMIENTO LEGAL» | «ley» (≈ 0,8 s) | fin de la toma (4 s) |
| 17 | LIST | «ANÁLISIS DE AMENAZAS» | «amenazas» (≈ 2,4 s) | fin de la toma (4 s) |
| 17 | SUB | «PO-02 REV. 5» | «instalación» (≈ 3,0 s) | fin de la toma (4 s) |
| 18 | SUB | «LEY 19.587 · DEC. 351/79» | «Ley» (≈ 1,2 s) | fin de la toma (6 s) |
| 18 | SUB | «ISO 45001:2018» | «ISO» (≈ 4,0 s) | fin de la toma (6 s) |
| 19 | LIST | «CONTINGENCIA» | «contingencia» (≈ 2,4 s) | fin de la toma (4 s) |
| 19 | LIST | «EMERGENCIA» | «emergencia» (≈ 2,8 s) | fin de la toma (4 s) |
| 19 | LIST | «EVACUACIÓN» | «evacuación» (≈ 3,0 s) | fin de la toma (4 s) |
| 20 | KEY | «CONTINGENCIA» | «Contingencia» (≈ 0,0 s) | fin de la toma (4 s) |
| 21 | KEY | «EMERGENCIA» | «Emergencia» (≈ 0,0 s) | fin de la toma (4 s) |
| 22 | KEY | «EVACUACIÓN» | «Evacuar» (≈ 0,0 s) | fin de la toma (6 s) |
| 23 | NUM | «11 CONTINGENCIAS» | «once» (≈ 0,4 s) | fin de la toma (5 s) |
| 26 | KEY | «MAGNITUD» | «magnitud» (≈ 2,4 s) | fin de la toma (5 s) |
| 27 | KEY | «BAJA» | «Baja» (≈ 0,0 s) | fin de la toma (4 s) |
| 28 | KEY | «MEDIA» | «Media» (≈ 0,0 s) | fin de la toma (4 s) |
| 29 | KEY | «ALTA» | «Alta» (≈ 0,0 s) | fin de la toma (4 s) |
| 30 | LIST | «PREPARACIÓN» | «antes» (≈ 1,2 s) | fin de la toma (5 s) |
| 30 | LIST | «RESPUESTA» | «durante» (≈ 2,0 s) | fin de la toma (5 s) |
| 30 | LIST | «RECUPERACIÓN» | «después» (≈ 3,2 s) | fin de la toma (5 s) |
| 31 | STEP (chip) | «1 · ANTES» | «antes» (≈ 0,4 s) | fin de la toma 35 (chip en las tomas 31 a 35) |
| 32 | KEY | «IDENTIFICAR RIESGOS» | «identificar» (≈ 0,4 s) | fin de la toma (4 s) |
| 33 | LIST | «LIDERA» | «lidera» (≈ 2,0 s) | fin de la toma (5 s) |
| 33 | LIST | «LLAMA» | «llama» (≈ 2,8 s) | fin de la toma (5 s) |
| 33 | LIST | «COMUNICA» | «comunica» (≈ 3,6 s) | fin de la toma (5 s) |
| 34 | KEY | «SIMULACRO» | «simulacros» (≈ 0,4 s) | fin de la toma (5 s) |
| 36 | STEP (chip) | «2 · DURANTE» | «Durante» (≈ 0,0 s) | fin de la toma 41 (chip en las tomas 36 a 41) |
| 36 | KEY | «ALARMA» | «alarma» (≈ 3,0 s) | fin de la toma (4 s) |
| 37 | KEY | «GRAVEDAD» | «gravedad» (≈ 1,2 s) | fin de la toma (4 s) |
| 38 | KEY | «EVACUAR» | «evacuar» (≈ 2,4 s) | fin de la toma (4 s) |
| 39 | LIST | «EXTINTORES» | «extintores» (≈ 1,2 s) | fin de la toma (4 s) |
| 39 | LIST | «CORTE DE GAS» | «gas» (≈ 2,8 s) | fin de la toma (4 s) |
| 40 | KEY | «COMUNICACIÓN» | «comunica» (≈ 0,4 s) | fin de la toma (4 s) |
| 41 | KEY | «COORDINACIÓN EXTERNA» | «acceso» (≈ 2,8 s) | fin de la toma (5 s) |
| 42 | STEP (chip) | «3 · DESPUÉS» | «Pasado» (≈ 0,0 s) | fin de la toma 47 (chip en las tomas 42 a 47) |
| 43 | KEY | «EVALUAR DAÑOS» | «evalúan» (≈ 0,4 s) | fin de la toma (4 s) |
| 44 | KEY | «RESTAURAR» | «restauran» (≈ 0,4 s) | fin de la toma (4 s) |
| 45 | KEY | «TRANSICIÓN DE MANDO» | «mando» (≈ 3,0 s) | fin de la toma (4 s) |
| 46 | KEY | «LECCIONES APRENDIDAS» | «funcionó» (≈ 2,0 s) | fin de la toma (5 s) |
| 47 | KEY | «ACTUALIZAR EL PLAN» | «actualiza» (≈ 0,4 s) | fin de la toma (4 s) |
| 48 | KEY | «IN ÍTINERE» | «camino» (≈ 2,0 s) | fin de la toma (5 s) |
| 49 | SUB | «LEY 24.557 · ART. 6» | «súbito» (≈ 1,2 s) | fin de la toma (5 s) |
| 50 | STEP | «1 · RECORRIDO HABITUAL» | «Primero» (≈ 0,0 s) | fin de la toma (5 s) |
| 51 | STEP | «2 · CASA ↔ TRABAJO» | «Segundo» (≈ 0,0 s) | fin de la toma (4 s) |
| 52 | STEP | «3 · DESVÍOS» | «desvíos» (≈ 1,2 s) | fin de la toma (5 s) |
| 52 | LIST | «ESTUDIO» | «estudio» (≈ 1,6 s) | fin de la toma (5 s) |
| 52 | LIST | «OTRO TRABAJO» | «otro» (≈ 2,0 s) | fin de la toma (5 s) |
| 52 | LIST | «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE» | «familiar» (≈ 3,6 s) | fin de la toma (5 s) |
| 53 | KEY | «POR ESCRITO» | «escrito» (≈ 2,4 s) | fin de la toma (4 s) |
| 54 | KEY | «CAUSAS TÉCNICAS» | «causas» (≈ 0,4 s) | fin de la toma (5 s) |
| 55 | KEY | «CAUSAS HUMANAS» | «humanas» (≈ 0,4 s) | fin de la toma (4 s) |
| 56 | KEY | «NORMAS DE TRÁNSITO» | «normas» (≈ 0,8 s) | fin de la toma (4 s) |
| 57 | LIST | «CASCO · LUCES · CHALECO» | «casco» (≈ 0,8 s) | fin de la toma (4 s) |
| 58 | KEY | «ANTES DE SALIR» | «antes» (≈ 2,4 s) | fin de la toma (4 s) |
| 59 | KEY | «CELULAR GUARDADO» | «celular» (≈ 2,4 s) | fin de la toma (4 s) |
| 60 | SUB | «INCORRECTO» | «Error» (≈ 0,0 s) | fin de la toma (5 s) |
| 60 | SUB | «CORRECTO» | «Correcto» (≈ 1,2 s) | fin de la toma (5 s) |
| 61 | SUB | «INCORRECTO» | «Error» (≈ 0,0 s) | fin de la toma (5 s) |
| 61 | SUB | «CORRECTO» | «Correcto» (≈ 2,4 s) | fin de la toma (5 s) |
| 63 | END | «CONOCÉ EL PLAN» | «Conocé» (≈ 0,0 s) | fin de la toma (4 s) |

Palabras que no están literales en la locución y salen del guion o del PPT: «03:00», «ESTRATÉGICA»/«OPERATIVA», «PO-02 REV. 5», «DEC. 351/79», «ISO 45001:2018», «PREPARACIÓN», «RESPUESTA», «RECUPERACIÓN», «ALARMA», «GRAVEDAD», «COORDINACIÓN EXTERNA», «TRANSICIÓN DE MANDO», «LECCIONES APRENDIDAS», «ACTUALIZAR EL PLAN», «IN ÍTINERE», «ART. 6», «3 · DESVÍOS» y los verbos «EVACUAR», «EVALUAR DAÑOS» y «RESTAURAR».

## 7. Decisiones a confirmar `[A CONFIRMAR]`

| # | Tema | Decisión tomada | Quién confirma |
|---|---|---|---|
| 1 | Sin drone | El guion v2.0 pedía drone en las tomas 8, 24, 48 y 63 y cenital en la 22 y la 50. Como el guion no abre en P1 y no se pidió drone, se resolvieron con dolly out lento, empuje lento, travelling lateral y ángulo alto (8: dolly out sobre P8C; 24 y 63: P18 a ras de suelo en vez de P1; 22: ángulo alto sobre P7; 48 y 50: P22). Si querés drone, el cierre vuelve a P1 con sol alto y la 8 y la 48 se hacen en aéreo. | Roger That |
| 2 | Máximo de 3 personajes | Toma 31: Sergio pasa al fondo, desenfocado. Toma 33: Gabriela queda solo con las manos y el hombro, en el borde del cuadro. Si preferís a los cuatro nítidos, cada toma se parte en dos y el total pasa de 4:33. | Roger That |
| 3 | Luz de P22 | P22 (ya existente) tiene el sol bajo y cielo rosado: se lee como atardecer o como amanecer. El guion pide atardecer para el regreso a casa y P12B también es de atardecer. Si al generar los frames se lee como mañana, se pide una variante **P22B** de atardecer con P22 como referencia (5 tomas: 48, 50 y 54 a 56). | Roger That |
| 4 | P7 en la toma 22 | El guion usaba P8 en cenital con descenso. P8 es una vista a ras del módulo y no tiene recorrido; P7 muestra el campamento desde arriba con la huella central de ripio y sirve para el tinte rojo/verde. Si queda raro, se genera una vista alta de P8. | Roger That |
| 5 | P18 en vez de P1 | Las tomas 24 y 63 pasan de P1 (vista de drone) a P18 (yacimiento a ras de suelo, amanecer). La 24 no muestra a nadie en peligro; la 63 muestra al grupo de seis como figuras chicas en fila. | Roger That |
| 6 | Atrezo A1 y moto | A1 ya existe (moto negra genérica, casco de moto blanco abierto y chaleco reflectivo verde lima). Aparece en 10 tomas. Hay que revisar que la moto y el chaleco no tengan marcas ni letras. La moto viene del guion (pregunta abierta 6): ¿es el medio real del personal? | Nico / Clear |
| 7 | Clasificación de planos | La 55 (celular sobre el asiento) pasa de «primer plano macro» a **plano detalle · 100mm macro** porque es un objeto. La 59 queda en primer plano · 85mm (mano y torso de Yamila) con rack focus a la moto. Distribución final: ver sección 5. | Roger That |
| 8 | Texto «3 · DESVÍOS» | Se agregó en la toma 52 para que siga la serie 1 · 2 · 3 de las tomas 50 y 51; la palabra sale de la locución. «IN ÍTINERE» (toma 48) se mantiene como en el guion; si Clear prefiere «IN ITINERE», se cambia en posproducción. | Roger That / Clear |
| 9 | Tomas sensibles | Las tomas 28 y 29 (cabestrillo y camilla vacía) muestran asistencia sin gore ni sangre, y las 3, 5 y 12 muestran miedo y pánico sin gritos. ¿HSE o el médico quieren validar el contenido? | HSE / médico de Clear |
| 10 | Elementos del frame | El detector de humo, la baliza encendida, el humo gris, el diagrama de evacuación, el pulsador, las luces de emergencia de las tomas 7 y 36, la ambulancia, el camión y la camilla no están en las plates y se agregan en el frame. Si el modelo los resuelve mal, se agregan a una variante de P9 o P23 (ver sección 4). | Roger That |
| 11 | EPP de Yamila, Silvana, Sergio y José | Las hojas de Yamila, Silvana y Sergio y la de José no definen cascos ni guantes distintivos: se fijan con el primer frame aprobado de cada uno (José: casco blanco, auriculares amarillos y guantes amarillo dorado, como en los videos anteriores). | HSE de Clear |
| 12 | Heredadas del guion | Siguen abiertas las 9 preguntas del guion v2.0: duración (4:33 o 4:00), contenido de las láminas 4, 7 y 8 (marco normativo, once contingencias, tres magnitudes) contra el PPT original, el diagrama de evacuación real, el año de «ISO 45001:2018» y «PO-02 Rev. 5», cómo mostrar la emergencia en alojamiento, el elenco, la moto, las plates nuevas y el umbral de 5 de 6. | Nico / Clear |

## 8. Checklist de verificación

Corrido con código sobre los datos de este archivo y sobre el guion v2.0.

| Regla | Resultado |
|---|---|
| Una fila por toma del guion, misma numeración | ✅ 63 filas, tomas 1 a 63 |
| Locución literal del guion | ✅ las 63 salen del archivo del guion |
| Suma de segundos = duración del guion | ✅ 273 s = 4:33 |
| Cada toma entre 3 y 6 s | ✅ |
| Nunca 3 planos seguidos del mismo tipo | ✅ máximo 2 seguidos |
| Distribución de planos dentro de ±2 tomas | ✅ G 10 · M 21 · P 17 · D 15 (con 5 infografías CG) |
| Máximo 3 personajes interactuando | ✅ máximo 3 nítidos (tomas 26, 31, 33, 45) |
| Cada toma tiene plate o «Sin plate», y la plate está en el mapa | ✅ |
| Referencias completas y coherentes con «Personajes» | ✅ |
| Sin drone, whip pan ni zoom rápido | ✅ |
| Sensibles con respeto (sin gore; casco a la vista; camilla vacía) | ✅ tomas 3, 5, 12, 28 y 29 |
| Texto sobre el video: máximo 3 bloques, palabras del guion, 1 s mínimo | ✅ |
| Cast: solo personajes con hoja aprobada; sin Aníbal ni Tomás | ✅ |
| Ninguna pantalla, cartel ni objeto con texto legible dentro del frame | ✅ ver notas por toma |

