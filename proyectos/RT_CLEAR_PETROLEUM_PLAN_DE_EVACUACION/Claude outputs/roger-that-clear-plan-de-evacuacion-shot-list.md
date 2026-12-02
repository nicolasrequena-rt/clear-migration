# Cuando suena la alarma · Shot list

**Roger That × Clear Petroleum · Salud Ocupacional · Plan de evacuación ante emergencias y accidente in itinere**  
**Tomas:** 44 (las 2 pantallas divididas, tomas 41 y 42, se generan en una sola imagen) · **Duración:** 2:58 (178 s) · **Plates de locación:** 11 (2 nuevas: P21 y P22; 2 variantes: P12B y P21B) + 4 infografías CG sin plate (tomas 8, 15, 31 y 34) · **Versión:** 1.1 (cambios del 19/11: variantes P12B y P21B, y P22 de mañana)  
**Basado en:** `claude/roger-that-clear-plan-de-evacuacion-script.md` (guion de 44 tomas, v1.0)  
**Alcance:** shot list, mapa de plates y guía de texto. Los prompts de frames, video, voz y música son los pasos siguientes.

---

## 1. Orden de trabajo

1. **Plates a generar** (prompts en `claude/roger-that-clear-plan-de-evacuacion-location-plates.md`): **P21** (estacionamiento del campamento, tomas 1 a 5, 13, 22, 23 y 41) y **P22** (ruta de acceso, tomas 30, 32, 35 y 37), y después las variantes **P21B** (amanecer, toma 27, con P21 adjunta) y **P12B** (atardecer, tomas 18 y 26, con P12 adjunta). Las otras 7 plates (P5, P6, P7, P8, P12, P13 y P18) ya están aprobadas.
2. **Hojas de personaje.** Adjuntar la hoja A de G1 Aníbal, G2 Tomás, FO1 Gabriela, FG2 Norma y G5 José; la hoja B (rostro) solo en los primeros planos con cara; y S1 (uniforme) + S2 (EPP) si las tenés. **No se usa ningún otro personaje.**
3. **Atrezo recurrente.** Generar **A1** (moto, casco de moto y chaleco reflectivo de Tomás) antes de los frames del módulo 6. La ambulancia de la toma 18 se aprueba primero y se adjunta como referencia en la 26, para que sea la misma.
4. **Frames (paso 4)** en el orden de la tabla de la sección 5, sin texto. **Clips (paso 5)** desde los frames aprobados.
5. **Texto sobre el video (sección 6)** en posproducción, sincronizado con la locución final de ElevenLabs.

## 2. Reglas de consistencia

- **Cast cerrado.** Cinco personajes con hoja aprobada: Tomás (protagonista), Aníbal (guía), Gabriela (HSE), Norma (comunicación y acceso) y José (supervisor). Cualquier otra persona en pantalla es una silueta sin rostro legible o un par de manos anónimas. Sin Soledad ni Gustavo.
- **Uniforme de Clear.** Overol azul marino mate, cuello cerrado, cinta reflectiva plateada de 5 cm, parche de bandera argentina en la manga izquierda alta y pecho izquierdo liso (sin logos).
- **Cascos y guantes para distinguir de lejos.** Tomás: casco azul cobalto, auriculares amarillos y guantes amarillos con almohadilla verde lima. Aníbal y Gabriela: casco blanco, auriculares amarillos y guantes de cuero amarillo dorado con puños grises. Norma: casco blanco, tapones de espuma verde con cordón azul y guantes negros con almohadillas verde lima; su overol lleva cierre central. José: casco blanco, auriculares amarillos y guantes de cuero amarillo dorado `[A CONFIRMAR]` (su hoja no define EPP).
- **Aníbal va afeitado** en todos los frames, sin bigote ni barba.
- **EPP por modo.** *Campo y estacionamiento* (P21, P21B, P18, P22): casco puesto o en la mano según la toma, overol cerrado, guantes de trabajo. *Explanada y control de acceso* (P8, P12, P12B): casco en la mano, guantes a la vista. *Oficina* (P5, P6, P13): casco y guantes a la vista y no puestos. *Camino* (tomas 30 a 42): Tomás con casco de moto, chaleco reflectivo y luz encendida (referencia A1).
- **Plates como entorno fijo.** Cada toma usa su plate sin cambios; si el modelo reinventa el lugar, se regenera con la plate como primera referencia.
- **Máximo 3 personajes interactuando** por toma. Los grupos más grandes aparecen como figuras chicas, de espaldas o desenfocadas, y solo en planos generales.
- **Sin drone.** El guion no abre en P1 y no se pidió drone: los movimientos aéreos del guion se resolvieron con dolly y empuje lento (decisión 1).
- **Sensibles** (tomas 3, 7, 16, 17 y 18): sin gore ni sangre, sin gestos exagerados; el casco de José queda a la vista en la toma 17; paramédicos y bomberos nunca con rostro.
- **Pantallas, carteles y tableros en blanco** o con íconos sin letras (celulares, tablets, mapas, pulsador, señales). Todas las palabras van en la sección 6.
- **Nadie se burla de Tomás** y el humo de la camioneta no tiene causa atribuida a ningún trabajador.

## 3. Referencias a tener a mano

| Referencia | Qué es | Se adjunta en tomas |
|---|---|---|
| G1 Aníbal: turnaround (hoja A) | Identidad de Aníbal | 4 a 6, 9, 12, 16, 19 a 21, 24, 26, 27, 41, 43, 44 (15) |
| G2 Tomás: turnaround (hoja A) | Identidad de Tomás | 2 a 6, 9, 12, 19, 21, 22, 26, 28, 30, 32, 33, 35, 37 a 44 (24) |
| FO1 Gabriela: turnaround (hoja A) | Identidad de Gabriela | 6, 7, 10 a 12, 16, 19 a 21, 28, 29, 44 (12) |
| FG2 Norma: turnaround (hoja A) | Identidad de Norma | 19 a 21, 25, 26, 33, 44 (7) |
| G5 José: turnaround (hoja A) | Identidad de José | 17, 18, 20, 21, 23, 24, 27, 28, 44 (9) |
| G2 Tomás: rostro (hoja B) | Primeros planos con la cara a la vista | 3, 38, 43 (3) |
| FO1 Gabriela: rostro (hoja B) | Primeros planos con la cara a la vista | 7, 10, 28 (3) |
| FG2 Norma: rostro (hoja B) | Primeros planos con la cara a la vista | 25 (1) |
| G5 José: rostro (hoja B) | Primeros planos con la cara a la vista | 17, 23 (2) |
| A1 Atrezo de camino de Tomás (a generar) | Moto, casco de moto y chaleco reflectivo, sin logos | 30, 32, 33, 35 a 40, 42 (10) |
| S1 + S2 | Hojas de detalle de uniforme y EPP | 1 a 7, 9 a 12, 14, 16 a 30, 32, 33, 35, 37 a 44 (38) |
| Plate P5 | Rincón de seguridad del container (reutilizada) | 6, 7, 10 a 12, 20, 28, 29 (8) |
| Plate P6 | Pasillo de paneles del módulo de capacitación (reutilizada) | 9, 19 (2) |
| Plate P7 | Campamento visto desde un punto elevado (reutilizada) | 14 (1) |
| Plate P8 | Explanada de ripio del campamento, atardecer (reutilizada) | 21, 24, 25, 43 (4) |
| Plate P12 | Puesto de control de acceso, mañana helada (reutilizada) | 33, 36, 38 a 40, 42 (6) |
| Plate P12B | Puesto de control de acceso, atardecer (variante) | 18, 26 (2) |
| Plate P13 | Consultorio del campamento (reutilizada) | 16, 17 (2) |
| Plate P18 | Yacimiento a ras de suelo, amanecer (reutilizada) | 44 (1) |
| Plate P21 | Estacionamiento del campamento, atardecer (nueva) | 1 a 5, 13, 22, 23, 41 (9) |
| Plate P21B | Estacionamiento del campamento, amanecer (variante) | 27 (1) |
| Plate P22 | Ruta de acceso al campamento, mañana helada (nueva) | 30, 32, 35, 37 (4) |

Tomas sin plate (infografía CG): **8, 15, 31, 34**. En esas tomas no se adjunta ninguna referencia.

## 4. Mapa de plates

| Código | Lugar | Tomas | Nueva / reutilizada |
|---|---|---|---|
| P5 | Rincón de seguridad del container | 6, 7, 10 a 12, 20, 28, 29 (8) | Reutilizada |
| P6 | Pasillo de paneles del módulo de capacitación | 9, 19 (2) | Reutilizada |
| P7 | Campamento visto desde un punto elevado | 14 (1) | Reutilizada |
| P8 | Explanada de ripio del campamento, atardecer | 21, 24, 25, 43 (4) | Reutilizada |
| P12 | Puesto de control de acceso, mañana helada | 33, 36, 38 a 40, 42 (6) | Reutilizada |
| P12B | Puesto de control de acceso, atardecer | 18, 26 (2) | Variante |
| P13 | Consultorio del campamento | 16, 17 (2) | Reutilizada |
| P18 | Yacimiento a ras de suelo, amanecer | 44 (1) | Reutilizada |
| P21 | Estacionamiento del campamento, atardecer | 1 a 5, 13, 22, 23, 41 (9) | Nueva |
| P21B | Estacionamiento del campamento, amanecer | 27 (1) | Variante |
| P22 | Ruta de acceso al campamento, mañana helada | 30, 32, 35, 37 (4) | Nueva |

**Por qué hacen falta las dos nuevas.** La apertura necesita una camioneta estacionada, una baliza sobre un poste y un pulsador de alarma, y vuelve en 9 tomas: P8 es una explanada vacía y no los tiene. La ruta de acceso del módulo 6 no existe en la biblioteca (P12 es el puesto de control y P18 es el yacimiento). **Las dos variantes** (P12B y P21B) solo cambian la luz de una plate existente: así la arquitectura no cambia entre tomas.

**Requisitos de las plates nuevas** (los prompts completos están en el documento de plates):

- **P21 · Estacionamiento del campamento, atardecer dorado.** Ripio parejo, una camioneta pickup blanca genérica sin logos estacionada, un poste con una baliza giratoria **apagada**, un poste libre con una placa lisa donde se pueda montar el pulsador de alarma (toma 22), un sector de ripio despejado a un costado que lleva hacia la explanada (tomas 5 y 41), y el balancín del yacimiento al fondo. **Sin humo y sin personas:** el humo, el encendido de la baliza y el pulsador se agregan en el frame.
- **P22 · Ruta de acceso al campamento, mañana helada** (misma luz que P12, para que todo el módulo 6 sea de mañana: Tomás llega al trabajo). Camino de ripio con banquina, horizonte patagónico y el campamento pequeño al fondo; una **bifurcación** a un costado (toma 32) y un **cruce** abierto (toma 37). Sin señales con letras, sin vehículos y sin personas: la señal descolorida, los baches, el camión y la moto se agregan en el frame. Cámara a unos 3 m de altura, para que sirva también para la toma alta (toma 32).

## 5. Shot list

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC00-01 | 1 | 3 | Plano general · 24mm | Fijo, algo bajo | «De pronto, suena la alarma.» | P21 Estacionamiento del campamento, atardecer (nueva) | extras anónimos al fondo, figuras chicas sin rostro legible | S1 uniforme + S2 EPP (si las tenés); Plate P21 | — |
| SC00-02 | 2 | 4 | Plano medio · 50mm | Handheld leve | «Tomás tiene veinte años y una semana en el yacimiento.» | P21 Estacionamiento del campamento, atardecer (nueva) | Tomás, extras anónimos que pasan, desenfocados | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P21 | — |
| SC00-03 | 3 | 3 | Primer plano · 85mm | Rack focus de su cara a la baliza | «Y no sabe qué hacer.» | P21 Estacionamiento del campamento, atardecer (nueva) | Tomás | G2 Tomás: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P21 | — |
| SC00-04 | 4 | 4 | Plano medio · 35mm | Dolly in suave hacia los dos | «Por suerte, Aníbal sí conoce el plan.» | P21 Estacionamiento del campamento, atardecer (nueva) | Aníbal, Tomás | G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P21 | — |
| SC00-05 | 5 | 4 | Plano general · 24mm | Dolly out lento | «Esta vez alcanzó. Pero la suerte no es un plan.» | P21 Estacionamiento del campamento, atardecer (nueva) | Tomás (figura chica), Aníbal (figura chica), fila de operarios anónimos, figuras chicas | G2 Tomás: turnaround (hoja A) (figura chica); G1 Aníbal: turnaround (hoja A) (figura chica); S1 uniforme + S2 EPP (si las tenés); Plate P21 | — |
| SC01-06 | 6 | 4 | Plano medio · 35mm | Travelling lateral lento | «Un plan de contingencias controla la emergencia y minimiza sus consecuencias.» | P5 Rincón de seguridad del container | Gabriela, Tomás, Aníbal | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «PLAN DE CONTINGENCIAS» |
| SC01-07 | 7 | 3 | Primer plano · 85mm | Rack focus de la tablet a su cara | «Ante una emergencia, la gente reacciona con pánico.» | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-08 | 8 | 6 | Infografía CG | Fijo | «En un incendio, el 94% no usa las salidas de emergencia. El 87% ni lo intenta.» | Sin plate (infografía CG) | — (sin personajes) | Sin plate (infografía CG) | «94%» / «87%» |
| SC01-09 | 9 | 4 | Plano medio · 35mm | Steadicam siguiendo a los dos | «Por eso existe el plan: para que no tengas que improvisar.» | P6 Pasillo de paneles del módulo de capacitación | Aníbal, Tomás | G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P6 | — |
| SC01-10 | 10 | 4 | Primer plano · 85mm | Handheld leve | «Cuidar a las personas, proteger los bienes y cumplir la ley.» | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «PERSONAS» / «BIENES» / «LEY» |
| SC01-11 | 11 | 5 | Primer plano · 85mm | Rack focus de la mano al casco | «La Ley 19.587 exige personal designado; la ISO 45001, procesos y responsables definidos.» | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos y guantes, sin cara); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LEY 19.587 · DEC. 351/79» / «ISO 45001:2018» |
| SC02-12 | 12 | 4 | Plano medio · 35mm | Fijo | «Contingencia: algo posible, no deseado, con potencial de daño.» | P5 Rincón de seguridad del container | Gabriela, Aníbal, Tomás | FO1 Gabriela: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «CONTINGENCIA» |
| SC02-13 | 13 | 3 | Primer plano · 85mm | Fijo | «Emergencia: cuando ya ocurrió y causa daño.» | P21 Estacionamiento del campamento, atardecer (nueva) | — (sin personajes) | Plate P21 | «EMERGENCIA» |
| SC02-14 | 14 | 5 | Plano general · 24mm | Empuje lento desde lo alto | «Evacuar: mover personas de la zona de más amenaza a otra más segura.» | P7 Campamento visto desde un punto elevado | grupo de operarios anónimos, figuras chicas | S1 uniforme + S2 EPP (si las tenés); Plate P7 | «EVACUACIÓN» |
| SC02-15 | 15 | 5 | Infografía CG | Fijo | «Hay once contingencias posibles. Del incendio al sabotaje.» | Sin plate (infografía CG) | — (sin personajes) | Sin plate (infografía CG) | «11 CONTINGENCIAS» |
| SC02-16 | 16 | 4 | Plano medio · 35mm | Dolly in suave | «Se mide su magnitud. Baja: sin asistencia médica, seguís trabajando.» | P13 Consultorio del campamento | Gabriela, Aníbal | FO1 Gabriela: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P13 | «MAGNITUD · BAJA» |
| SC02-17 | 17 | 4 | Primer plano · 85mm | Fijo | «Media: necesita asistencia médica y no puede retomar sus tareas.» | P13 Consultorio del campamento | José, manos anónimas con guantes de látex | G5 José: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P13 | «MEDIA» |
| SC02-18 | 18 | 4 | Plano medio · 35mm | Fijo | «Alta: interviene la emergencia médica; no puede valerse solo.» | P12B Puesto de control de acceso, atardecer (variante) | José (en el borde del cuadro), manos anónimas con guantes | G5 José: turnaround (hoja A) (en el borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P12B | «ALTA» |
| SC03-19 | 19 | 4 | Plano medio · 35mm | Dolly in | «El antes es el escudo: identificá qué puede fallar.» | P6 Pasillo de paneles del módulo de capacitación | Gabriela, Tomás, Aníbal, Norma (al fondo, desenfocada) | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); FG2 Norma: turnaround (hoja A) (al fondo, desenfocada); S1 uniforme + S2 EPP (si las tenés); Plate P6 | chip «1 · ANTES» + «PREPARACIÓN» |
| SC03-20 | 20 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Hay roles claros: quién lidera, quién llama y quién comunica.» | P5 Rincón de seguridad del container | Gabriela (solo manos), Aníbal (solo manos), Norma (solo manos), José (solo manos, al fondo, desenfocado) | FO1 Gabriela: turnaround (hoja A) (solo manos y guantes, sin cara); G1 Aníbal: turnaround (hoja A) (solo manos y guantes, sin cara); FG2 Norma: turnaround (hoja A) (solo manos y guantes, sin cara); G5 José: turnaround (hoja A) (solo manos y guantes, en el borde, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LIDERA» / «LLAMA» / «COMUNICA» + chip «1 · ANTES» |
| SC03-21 | 21 | 4 | Plano general · 24mm | Fijo | «Y simulacros: practicar de verdad cada escenario posible.» | P8 Explanada de ripio del campamento, atardecer | Aníbal (figura chica), Tomás (figura chica), Norma (figura chica), José (figura chica), Gabriela (figura chica) | G1 Aníbal: turnaround (hoja A) (figura chica); G2 Tomás: turnaround (hoja A) (figura chica); FG2 Norma: turnaround (hoja A) (figura chica); G5 José: turnaround (hoja A) (figura chica); FO1 Gabriela: turnaround (hoja A) (figura chica); S1 uniforme + S2 EPP (si las tenés); Plate P8 | «SIMULACRO» + chip «1 · ANTES» |
| SC04-22 | 22 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Durante, lo primero: activá la alarma apenas detectes algo anormal.» | P21 Estacionamiento del campamento, atardecer (nueva) | Tomás (solo manos) | G2 Tomás: turnaround (hoja A) (solo manos y guantes, sin cara); S1 uniforme + S2 EPP (si las tenés); Plate P21 | chip «2 · DURANTE» |
| SC04-23 | 23 | 4 | Primer plano · 85mm | Rack focus de su cara al handy | «Se evalúa la gravedad: protocolo leve, moderado o severo.» | P21 Estacionamiento del campamento, atardecer (nueva) | José | G5 José: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P21 | «GRAVEDAD» + chip «2 · DURANTE» |
| SC04-24 | 24 | 4 | Plano medio · 35mm | Travelling lateral | «Se contiene: evacuar, usar extintores, cortar el gas.» | P8 Explanada de ripio del campamento, atardecer | Aníbal, José, grupo de operarios anónimos en fila, sin rostro legible | G1 Aníbal: turnaround (hoja A); G5 José: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P8 | «EVACUAR» / «EXTINTORES» / «CORTE DE GAS» + chip «2 · DURANTE» |
| SC04-25 | 25 | 4 | Primer plano · 85mm | Handheld leve | «Se comunica a los equipos, para evitar rumores y pánico.» | P8 Explanada de ripio del campamento, atardecer | Norma, compañeros anónimos, desenfocados | FG2 Norma: turnaround (hoja A) + rostro (hoja B); S1 uniforme + S2 EPP (si las tenés); Plate P8 | «COMUNICAR» + chip «2 · DURANTE» |
| SC04-26 | 26 | 5 | Plano general · 24mm | Dolly out | «Si supera la capacidad interna, se da acceso a bomberos, policía y ambulancia.» | P12B Puesto de control de acceso, atardecer (variante) | Norma, Aníbal, Tomás | FG2 Norma: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P12B | «COORDINACIÓN EXTERNA» + chip «2 · DURANTE» |
| SC05-27 | 27 | 4 | Plano medio · 35mm | Steadicam siguiendo a los dos | «Después: se evalúan daños y se restauran primero los servicios críticos.» | P21B Estacionamiento del campamento, amanecer (variante) | José, Aníbal | G5 José: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P21B | chip «3 · DESPUÉS» + «EVALUAR» / «RESTAURAR» |
| SC05-28 | 28 | 4 | Primer plano · 85mm | Handheld leve | «Se reúne al equipo: ¿qué funcionó y qué falló?» | P5 Rincón de seguridad del container | Gabriela, Tomás (al fondo, desenfocado), José (al fondo, desenfocado) | FO1 Gabriela: turnaround (hoja A) + rostro (hoja B); G2 Tomás: turnaround (hoja A) (al fondo, desenfocado); G5 José: turnaround (hoja A) (al fondo, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «LECCIONES APRENDIDAS» + chip «3 · DESPUÉS» |
| SC05-29 | 29 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Se corrige el plan y el ciclo vuelve a empezar.» | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos y guantes, sin cara); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ACTUALIZAR EL PLAN» + chip «3 · DESPUÉS» |
| SC06-30 | 30 | 5 | Plano general · 24mm | Empuje lento siguiendo a la moto | «Accidente in itinere: el del trayecto entre tu casa y el trabajo.» | P22 Ruta de acceso al campamento, mañana helada (nueva) | Tomás (figura chica) | G2 Tomás: turnaround (hoja A) (figura chica); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P22 | «IN ITÍNERE» |
| SC06-31 | 31 | 4 | Infografía CG | Fijo | «Súbito y violento, según el artículo 6 de la Ley 24.557.» | Sin plate (infografía CG) | — (sin personajes) | Sin plate (infografía CG) | «LEY 24.557 · ART. 6» |
| SC06-32 | 32 | 5 | Plano general · 24mm | Dolly out lento, ángulo alto | «Primero: el recorrido normal y habitual, sin pausas largas por motivos personales.» | P22 Ruta de acceso al campamento, mañana helada (nueva) | Tomás (figura chica) | G2 Tomás: turnaround (hoja A) (figura chica); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P22 | «1 · RECORRIDO HABITUAL» |
| SC06-33 | 33 | 4 | Plano medio · 35mm | Dolly in suave | «Segundo: de tu casa al trabajo, o al revés.» | P12 Puesto de control de acceso, mañana helada | Tomás, Norma | G2 Tomás: turnaround (hoja A); FG2 Norma: turnaround (hoja A); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «2 · CASA ↔ TRABAJO» |
| SC06-34 | 34 | 5 | Infografía CG | Fijo | «Desvíos solo por estudio, otro trabajo o familiar directo enfermo, avisados por escrito.» | Sin plate (infografía CG) | — (sin personajes) | Sin plate (infografía CG) | «3 · DESVÍOS» / «ESTUDIO» / «OTRO TRABAJO» / «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE» |
| SC06-35 | 35 | 4 | Plano medio · 35mm | Travelling lateral | «Las causas pueden ser técnicas: el vehículo, la ruta, la señalización.» | P22 Ruta de acceso al campamento, mañana helada (nueva) | Tomás | G2 Tomás: turnaround (hoja A); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P22 | «CAUSAS TÉCNICAS» |
| SC06-36 | 36 | 4 | Plano detalle · 100mm macro | Macro casi estático | «O humanas: el celular, el apuro, el cansancio, la velocidad.» | P12 Puesto de control de acceso, mañana helada | — (sin personajes) | A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); Plate P12 | «CAUSAS HUMANAS» |
| SC06-37 | 37 | 4 | Plano medio · 50mm | Dolly in | «Respetá las normas de tránsito y tu rol en la vía.» | P22 Ruta de acceso al campamento, mañana helada (nueva) | Tomás | G2 Tomás: turnaround (hoja A); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P22 | «NORMAS DE TRÁNSITO» |
| SC06-38 | 38 | 3 | Primer plano · 85mm | Fijo | «Usá casco, luces y chaleco reflectivo.» | P12 Puesto de control de acceso, mañana helada | Tomás | G2 Tomás: turnaround (hoja A) + rostro (hoja B); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «CASCO» / «LUCES» / «CHALECO» |
| SC06-39 | 39 | 3 | Primer plano · 85mm | Fijo, sobre el hombro | «Informate del estado del tránsito antes de salir.» | P12 Puesto de control de acceso, mañana helada | Tomás (de espaldas) | G2 Tomás: turnaround (hoja A) (de espaldas); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «ANTES DE SALIR» |
| SC06-40 | 40 | 3 | Plano detalle · 100mm macro | Macro casi estático | «Y guardá el celular: evitá las distracciones.» | P12 Puesto de control de acceso, mañana helada | Tomás (solo manos) | G2 Tomás: turnaround (hoja A) (solo manos y guantes, sin cara); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «CELULAR GUARDADO» |
| SC07-41 | 41 | 4 | Plano medio · 35mm | Pantalla dividida (una sola imagen) | «Error: improvisar. Correcto: usar la salida y seguir el plan.» | P21 Estacionamiento del campamento, atardecer (nueva) | Tomás, Aníbal | G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P21 | «INCORRECTO» / «CORRECTO» |
| SC07-42 | 42 | 5 | Plano medio · 35mm | Pantalla dividida (una sola imagen) | «Error: salir sin casco ni chaleco. Correcto: equipo puesto y celular guardado.» | P12 Puesto de control de acceso, mañana helada | Tomás | G2 Tomás: turnaround (hoja A); A1 Atrezo de camino de Tomás: moto, casco de moto y chaleco reflectivo (a generar); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «INCORRECTO» / «CORRECTO» |
| SC07-43 | 43 | 4 | Primer plano · 85mm | Steadicam, avance muy lento | «Cuando suena la alarma, no se improvisa: se ejecuta el plan.» | P8 Explanada de ripio del campamento, atardecer | Tomás, Aníbal (en el borde del cuadro) | G2 Tomás: turnaround (hoja A) + rostro (hoja B); G1 Aníbal: turnaround (hoja A) (en el borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P8 | — |
| SC07-44 | 44 | 3 | Plano general · 24mm | Empuje lento | «Conocé el plan hoy, para no improvisar mañana.» | P18 Yacimiento a ras de suelo, amanecer | Tomás (figura chica), Aníbal (figura chica), Gabriela (figura chica), Norma (figura chica), José (figura chica) | G2 Tomás: turnaround (hoja A) (figura chica); G1 Aníbal: turnaround (hoja A) (figura chica); FO1 Gabriela: turnaround (hoja A) (figura chica); FG2 Norma: turnaround (hoja A) (figura chica); G5 José: turnaround (hoja A) (figura chica); S1 uniforme + S2 EPP (si las tenés); Plate P18 | «CONOCÉ EL PLAN» |

### Notas por toma

- **1:** El humo, la baliza encendida y los operarios que caminan se agregan en el frame; la plate va limpia.
- **5:** En el guion era un drone ascendente sobre P8. Ahora es un dolly out lento sobre P21, con el humo atrás y el grupo que se aleja hacia el sector despejado.
- **3, 7:** **Sensibles (pánico).** Se sugiere con quietud, ojos abiertos y siluetas grises sin facciones; sin gritos ni rostros desfigurados.
- **7, 10:** La tablet de la 7 (siluetas) y los cuatro pictogramas de la 10 se generan sin letras.
- **8, 15, 31, 34:** Infografías CG sobrias, sin letras: las barras, los íconos y el mapa van sin texto; los números y los rótulos entran en la sección 6. Sin llamas ni humo realistas.
- **9:** La puerta de emergencia lleva un ícono verde sin texto; si P6 no tiene puerta, se agrega en el frame.
- **12:** Gabriela dibuja círculos, flechas y una camioneta simple en el pizarrón, sin letras.
- **14:** Vista alta sobre P7: el tinte rojo suave (amenaza), el tinte verde suave (zona segura) y la línea de recorrido sobre la huella central de ripio son CG sobre el frame.
- **16, 17:** **Sensibles.** La 16 es un apósito en el dorso de la mano. La 17 muestra un cabestrillo; el casco de José queda a la vista sobre el escritorio y no hay gesto de dolor.
- **18:** **Sensible.** Camilla vacía, sin accidentado. La ambulancia es genérica, sin logos ni letras, y se aprueba primero para repetirla en la 26. Plate P12B (atardecer).
- **19:** En el guion eran 4 personas con Norma; para respetar el máximo de 3, Norma queda al fondo y desenfocada.
- **20:** Macro de manos: Gabriela, Aníbal y Norma nítidos, y la mano de José en el borde, desenfocada. Tarjetas de colores sin texto.
- **21, 44:** Grupos de cinco como figuras chicas, de espaldas o en fila; la identidad se da por casco, silueta y uniforme.
- **22:** El pulsador de alarma es rojo, genérico y sin letras; se monta sobre el poste o pared de P21.
- **26:** P12B (atardecer), igual que el resto del simulacro. La ambulancia y el camión de bomberos son genéricos y se agregan en el frame; paramédicos y bomberos sin rostro.
- **27:** P21B (amanecer): el humo ya se disipó y la camioneta sigue en su lugar.
- **30, 32:** En el guion eran drone y cenital. Ahora son un empuje lento detrás de la moto y un dolly out con ángulo alto; la línea verde y el desvío con el ícono de café son CG sobre el frame.
- **36:** El celular que vibra y los tres íconos son CG sin letras; el halo rojo suave pulsa sobre la pantalla en blanco.
- **39:** El mapa del celular es genérico, sin nombres de calles ni marcas de apps.
- **41, 42:** Una sola imagen con la misma posición y el mismo encuadre en las dos mitades; la cruz roja y el tilde verde se agregan en posproducción. En la 41, a la derecha, Tomás sigue a Aníbal hacia la explanada.
- **44:** En el guion era un drone ascendente sobre P1. Ahora es un empuje lento sobre P18 al amanecer, con el grupo caminando hacia el trabajo (decisión 1).

### Resumen por personaje

| Personaje | Tomas |
|---|---|
| Tomás | 2 a 6, 9, 12, 19, 21, 22, 26, 28, 30, 32, 33, 35, 37 a 44 (24) |
| Aníbal | 4 a 6, 9, 12, 16, 19 a 21, 24, 26, 27, 41, 43, 44 (15) |
| Gabriela | 6, 7, 10 a 12, 16, 19 a 21, 28, 29, 44 (12) |
| Norma | 19 a 21, 25, 26, 33, 44 (7) |
| José | 17, 18, 20, 21, 23, 24, 27, 28, 44 (9) |
| Sin personajes del cast | 1, 8, 13 a 15, 31, 34, 36 (8) |
| Extras o manos anónimas | 1, 2, 5, 14, 17, 18, 24, 25 (8) |

### Distribución de planos

| Tipo | Cantidad | % | Objetivo |
|---|---|---|---|
| Plano general | 8 | 18 % | 15 % (≈ 7) |
| Plano medio | 15 | 34 % | 35 % (≈ 15) |
| Primer plano | 12 | 27 % | 30 % (≈ 13) |
| Plano detalle (5 macros + 4 infografías CG) | 9 | 20 % | 20 % (≈ 9) |
| **Total** | **44** | 100 % | |

## 6. Guía de texto sobre el video

Los frames y clips se generan **sin texto**. Los tiempos se estiman a 2,5 palabras por segundo y se recortan para que cada texto quede al menos 1 s en pantalla; se ajustan con el audio real de ElevenLabs. Máximo 3 bloques a la vez (una lista de 2 a 5 ítems cuenta como un bloque). Los chips «1 · ANTES», «2 · DURANTE» y «3 · DESPUÉS» se mantienen en todas las tomas de su módulo.

| Toma | Tipo | Texto | Entra con la palabra | Salida |
|---|---|---|---|---|
| 6 | KEY | «PLAN DE CONTINGENCIAS» | «plan» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 8 | NUM | «94%» | «94%» (≈ 1,6 s) | fin de la toma (6,0 s) |
| 8 | NUM | «87%» | «87%» (≈ 4,8 s) | fin de la toma (6,0 s) |
| 10 | LIST | «PERSONAS» | «personas» (≈ 1,2 s) | fin de la toma (4,0 s) |
| 10 | LIST | «BIENES» | «bienes» (≈ 2,4 s) | fin de la toma (4,0 s) |
| 10 | LIST | «LEY» | «ley» (≈ 3,0 s) | fin de la toma (4,0 s) |
| 11 | SUB | «LEY 19.587 · DEC. 351/79» | «ley» (≈ 0,4 s) | entra el siguiente (2,8 s) |
| 11 | SUB | «ISO 45001:2018» | «iso» (≈ 2,8 s) | fin de la toma (5,0 s) |
| 12 | KEY | «CONTINGENCIA» | «contingencia» (≈ 0,0 s) | fin de la toma (4,0 s) |
| 13 | KEY | «EMERGENCIA» | «emergencia» (≈ 0,0 s) | fin de la toma (3,0 s) |
| 14 | KEY | «EVACUACIÓN» | «evacuar» (≈ 0,0 s) | fin de la toma (5,0 s) |
| 15 | NUM | «11 CONTINGENCIAS» | «once» (≈ 0,4 s) | fin de la toma (5,0 s) |
| 16 | KEY | «MAGNITUD · BAJA» | «baja» (≈ 1,6 s) | fin de la toma (4,0 s) |
| 17 | KEY | «MEDIA» | «media» (≈ 0,0 s) | fin de la toma (4,0 s) |
| 18 | KEY | «ALTA» | «alta» (≈ 0,0 s) | fin de la toma (4,0 s) |
| 19 | STEP (chip) | «1 · ANTES» | «antes» (≈ 0,4 s) | fin de la toma 21 (chip en las tomas 19 a 21) |
| 19 | KEY | «PREPARACIÓN» | «escudo» (≈ 1,6 s) | fin de la toma (4,0 s) |
| 20 | LIST | «LIDERA» | «lidera» (≈ 1,6 s) | fin de la toma (4,0 s) |
| 20 | LIST | «LLAMA» | «llama» (≈ 2,4 s) | fin de la toma (4,0 s) |
| 20 | LIST | «COMUNICA» | «comunica» (≈ 3,0 s) | fin de la toma (4,0 s) |
| 21 | KEY | «SIMULACRO» | «simulacros» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 22 | STEP (chip) | «2 · DURANTE» | «durante» (≈ 0,0 s) | fin de la toma 26 (chip en las tomas 22 a 26) |
| 23 | KEY | «GRAVEDAD» | «gravedad» (≈ 1,2 s) | fin de la toma (4,0 s) |
| 24 | LIST | «EVACUAR» | «evacuar» (≈ 0,8 s) | fin de la toma (4,0 s) |
| 24 | LIST | «EXTINTORES» | «extintores» (≈ 1,6 s) | fin de la toma (4,0 s) |
| 24 | LIST | «CORTE DE GAS» | «cortar» (≈ 2,0 s) | fin de la toma (4,0 s) |
| 25 | KEY | «COMUNICAR» | «comunica» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 26 | KEY | «COORDINACIÓN EXTERNA» | «acceso» (≈ 2,8 s) | fin de la toma (5,0 s) |
| 27 | STEP (chip) | «3 · DESPUÉS» | «después» (≈ 0,0 s) | fin de la toma 29 (chip en las tomas 27 a 29) |
| 27 | KEY | «EVALUAR» | «evalúan» (≈ 0,8 s) | fin de la toma (4,0 s) |
| 27 | KEY | «RESTAURAR» | «restauran» (≈ 2,4 s) | fin de la toma (4,0 s) |
| 28 | KEY | «LECCIONES APRENDIDAS» | «funcionó» (≈ 2,0 s) | fin de la toma (4,0 s) |
| 29 | KEY | «ACTUALIZAR EL PLAN» | «corrige» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 30 | KEY | «IN ITÍNERE» | «itinere» (≈ 0,8 s) | fin de la toma (5,0 s) |
| 31 | SUB | «LEY 24.557 · ART. 6» | «artículo» (≈ 2,0 s) | fin de la toma (4,0 s) |
| 32 | STEP | «1 · RECORRIDO HABITUAL» | «primero» (≈ 0,0 s) | fin de la toma (5,0 s) |
| 33 | STEP | «2 · CASA ↔ TRABAJO» | «segundo» (≈ 0,0 s) | fin de la toma (4,0 s) |
| 34 | STEP | «3 · DESVÍOS» | «desvíos» (≈ 0,0 s) | fin de la toma (5,0 s) |
| 34 | LIST | «ESTUDIO» | «estudio» (≈ 1,2 s) | fin de la toma (5,0 s) |
| 34 | LIST | «OTRO TRABAJO» | «otro» (≈ 1,6 s) | fin de la toma (5,0 s) |
| 34 | LIST | «FAMILIAR DIRECTO ENFERMO · NO CONVIVIENTE» | «familiar» (≈ 2,8 s) | fin de la toma (5,0 s) |
| 35 | KEY | «CAUSAS TÉCNICAS» | «causas» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 36 | KEY | «CAUSAS HUMANAS» | «humanas» (≈ 0,4 s) | fin de la toma (4,0 s) |
| 37 | KEY | «NORMAS DE TRÁNSITO» | «normas» (≈ 0,8 s) | fin de la toma (4,0 s) |
| 38 | LIST | «CASCO» | «casco» (≈ 0,4 s) | fin de la toma (3,0 s) |
| 38 | LIST | «LUCES» | «luces» (≈ 0,8 s) | fin de la toma (3,0 s) |
| 38 | LIST | «CHALECO» | «chaleco» (≈ 1,6 s) | fin de la toma (3,0 s) |
| 39 | KEY | «ANTES DE SALIR» | «antes» (≈ 2,0 s) | fin de la toma (3,0 s) |
| 40 | KEY | «CELULAR GUARDADO» | «celular» (≈ 1,2 s) | fin de la toma (3,0 s) |
| 41 | SUB | «INCORRECTO» | «error» (≈ 0,0 s) | fin de la toma (4,0 s) |
| 41 | SUB | «CORRECTO» | «correcto» (≈ 0,8 s) | fin de la toma (4,0 s) |
| 42 | SUB | «INCORRECTO» | «error» (≈ 0,0 s) | fin de la toma (5,0 s) |
| 42 | SUB | «CORRECTO» | «correcto» (≈ 2,4 s) | fin de la toma (5,0 s) |
| 44 | END | «CONOCÉ EL PLAN» | «conocé» (≈ 0,0 s) | fin de la toma (3,0 s) |

Palabras que no están literales en la locución y salen del guion o del PPT: «PREPARACIÓN», «COORDINACIÓN EXTERNA», «LECCIONES APRENDIDAS», «ACTUALIZAR EL PLAN», «DEC. 351/79», «ISO 45001:2018», «ART. 6», «3 · DESVÍOS» y los verbos «EVACUAR», «COMUNICAR», «EVALUAR» y «RESTAURAR».

## 7. Decisiones a confirmar `[A CONFIRMAR]`

| # | Tema | Decisión tomada | Quién confirma |
|---|---|---|---|
| 1 | Sin drone | El guion v1.0 usaba drone en las tomas 5, 30 y 44 y cenital en la 14 y la 32. Como el guion no abre en P1 y no se pidió drone, se resolvieron con dolly y empuje lento (5: dolly out; 30 y 44: empuje lento; 14 y 32: ángulo alto). El cierre pasa de P1 a P18. Si querés drone, se vuelve a P1 con sol alto para la 44 y a una vista aérea de P22 para la 30. | Roger That |
| 2 | Máximo de 3 personajes | Toma 19: Norma pasa al fondo, desenfocada. Toma 20: la mano de José queda en el borde, desenfocada. Si preferís a los cuatro nítidos, la 19 se parte en dos tomas y el total supera los 3:00. | Roger That |
| 3 | Texto de la toma 25 | El guion traía «ZONA SEGURA», que no está en la locución ni habla de comunicar. Se cambió por «COMUNICAR». Se agregó «3 · DESVÍOS» en la toma 34 para que siga la serie 1 · 2 · 3 de las tomas 32 y 33. | Roger That |
| 4 | Variantes de luz | Las tomas 18 y 26 (simulacro y escena ilustrativa de magnitud alta) usan **P12B**, el control de acceso al atardecer; la toma 27 usa **P21B**, el estacionamiento al amanecer, con el humo ya disipado. Son variantes, no plates nuevas: se generan con P12 y P21 como referencia. | Roger That |
| 5 | Luz de P22 y del módulo 6 | El guion decía atardecer para la ruta. Todo el módulo 6 va de mañana helada (P22 y P12 con la misma luz) para que se lea como el camino al trabajo. Si preferís atardecer, se pasa P22 a atardecer y P12B a las tomas 33, 36, 38 a 40 y 42. | Roger That |
| 6 | P7 en la toma 14 | P7 es de primera hora de la mañana y muestra los módulos con una huella central de ripio: sirve para el recorrido de evacuación, aunque no muestra la explanada. Si queda raro, se genera una vista alta de P8. | Roger That |
| 7 | Atrezo A1 y moto | La moto y el equipo de Tomás aparecen en 10 tomas. Hace falta una hoja de atrezo (moto, casco de moto, chaleco reflectivo) para que sean iguales en todas. Viene del guion: ¿la moto es el medio real del personal? (pregunta 10 del guion). | Nico / Clear |
| 8 | EPP de José | Casco blanco, auriculares amarillos y guantes de cuero amarillo dorado, como en el video de ergonomía; su hoja no define EPP. | HSE de Clear |
| 9 | Tomas sensibles | Las tomas 16 y 17 (apósito y cabestrillo) y la 18 (camilla vacía) muestran lesiones sin gore ni sangre; la 17 deja el casco de José a la vista. ¿HSE o el médico quieren validar el contenido? | HSE / médico de Clear |
| 10 | Heredadas del guion | Siguen abiertas las 15 preguntas del guion v1.0: duración (recorte a 2:00), validación legal (tomas 11 y 31), las dos escalas de gravedad (tomas 16 a 18), los diagramas de la lámina 11 sin transcribir, el dato del 94 % y el 87 % (toma 8) y el lema final. | Nico / Clear |

## 8. Checklist de verificación

Corrido con código sobre los datos de este archivo.

| Regla | Resultado |
|---|---|
| Una fila por toma del guion, misma numeración y locución literal | ✅ |
| La locución de cada fila aparece literal en el guion v1.0 | ✅ |
| Suma de segundos = 178 s (2:58) | ✅ |
| Máximo de tomas seguidas con el mismo tipo de plano = 2 (≤ 2) | ✅ |
| Distribución G 8 · M 15 · P 12 · D 9 dentro de ±2 tomas | ✅ |
| Máximo de personajes interactuando en tomas no generales = 3 (≤ 3) | ✅ |
| Cada toma tiene plate (o «Sin plate») y referencias completas y coherentes con «Personajes» | ✅ |
| Sin drone, whip pan ni zoom rápido | ✅ |
| Texto sobre el video: máx. 3 bloques a la vez y cada texto ≥ 1 s en pantalla | ✅ |
| Cast: solo G1, G2, FO1, FG2 y G5; Aníbal afeitado; sin Soledad ni Gustavo | ✅ |
| Sensibles tratadas con respeto (sin gore, casco a la vista) | ✅ (tomas 3, 7, 16, 17 y 18; ver notas) |
| Ninguna pantalla, cartel ni objeto con texto legible dentro del frame | ✅ (todo va en la sección 6) |
