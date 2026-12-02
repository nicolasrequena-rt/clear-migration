# Lo que no se ve · Shot list y prompts de frames (versión de 3 min)

**Roger That × Clear Petroleum · Salud Ocupacional · ITS, drogas y alcohol, y tabaco**  
**Tomas:** 52 (las 4 pantallas divididas, tomas 45, 46, 47, 48, se generan en una sola imagen) · **Frames:** 52 · **Duración:** 3:25 (205 s) · **Plates:** 10 (4 reutilizadas del video cardiovascular y 6 nuevas) + 4 infografías CG sin plate (tomas 24, 34, 39, 42) · **Versión:** 1.0  
**Basado en:** `claude/roger-that-clear-its-adicciones-tabaco-script-3min.md` (guion de 52 tomas), `claude/roger-that-clear-its-adicciones-tabaco-location-plates.md` (plates, mapa 4B) y el formato del shot list cardiovascular de Clear.  
**Alcance:** shot list y prompt del primer frame de cada toma (imagen). Los prompts de video, la voz en off y la música son el paso siguiente.

---

## 1. Orden de trabajo

1. **Generar y aprobar las plates** (documento de plates). Las 6 nuevas (P5B, P9B, P12, P13, P14, P16) se generan con su plate base como referencia de encuadre cuando corresponde: P5B con P5, P9B con P9.
2. **Adjuntar las hojas de personaje aprobadas** (la hoja A de turnaround de cada una): G1 Aníbal, G2 Tomás, FO1 Gabriela y G3 Sergio, más S1 (uniforme) y S2 (EPP) si las tenés. **No se usa ningún otro personaje.**
3. **Generar los frames (sección 6)** en el orden del shot list. Cada prompt indica qué referencias adjuntar. El negativo va en el campo separado.
4. **Revisar con el checklist (sección 7)** antes de pasar un frame al video. Las tomas con texto tienen una lista aparte en la sección 8.

## 2. Reglas de consistencia

- **Cast cerrado.** Cuatro personajes, los de las hojas aprobadas: Tomás (protagonista), Gabriela (guía), Aníbal (veterano) y Sergio (chofer). Cualquier otra persona en pantalla es una silueta plana sin rostro, un par de manos anónimas o un conductor anónimo visto de los codos para abajo.
- **Plates como entorno fijo.** Cada toma usa la plate adjunta sin cambios. Si el modelo reinventa el lugar, se vuelve a generar con la plate como primera referencia.
- **Orden del prompt:** instrucción de referencias, plano y lente, personajes, acción, EPP, uniforme, entorno, luz, texto, estilo, 16:9. El negativo va aparte.
- **Uniforme de Clear:** overol azul marino mate, cuello cerrado, cinta reflectiva plateada de 5 cm (banda vertical en cada hombro, dos bandas en el pecho bajo, una en cada antebrazo y una en cada pierna), parche de bandera argentina en la manga izquierda alta y pecho izquierdo liso (sin logos).
- **Cascos y guantes para distinguir de lejos:** Tomás, casco azul cobalto y guantes amarillos con almohadilla verde lima. Gabriela y Aníbal, casco blanco con auriculares amarillos y guantes de cuero amarillo dorado con puños grises. Sergio, casco blanco con auriculares negros y guantes largos de puño rojo `[A CONFIRMAR]`.
- **Aníbal no usa bigote ni barba:** va afeitado en todos los frames (el negativo lo repite).
- **Texto y números dentro del frame.** Todo el texto va escrito en el prompt, en español, con las palabras exactas (sección 8). No se agrega texto en posproducción. Si el modelo deforma una letra, se regenera solo esa toma.
- **Sin logos ni marcas.** Camioneta, cigarrillos, termo, alcoholímetro, ampollas y envoltorios son genéricos, sin marca ni lettering.
- **Estilo:** fondos fotorrealistas con un toque de pulido cinematográfico y personajes 3D estilizados tipo Pixar, de proporciones adultas realistas. Las infografías CG (tomas 24, 34, 39 y 42) van en un 3D limpio y sobrio, sin gore ni órganos realistas.
- **Personajes argentinos y no hegemónicos:** sin rasgos nórdicos, sin cuerpos de modelo, sin sonrisa perfecta.
- **Nadie es el villano ni la víctima.** Ningún personaje del cast se muestra como adicto o infectado. Los riesgos se muestran con íconos, siluetas y animaciones. El humo y el cigarrillo aparecen solo dentro del frame y solo en manos de Sergio, con humor cálido.
- **EPP por modo.** Seis modos para no dibujar un EPP imposible: *campo* (EPP completo puesto: tomas 1, 3, 29, 35, 41), *oficina* (rincón de seguridad y consultorio: casco y guantes a la vista, no puestos), *cabina* (camioneta: casco y guantes sobre el tablero), *campamento* (descanso en la explanada: casco en la mano, guantes en el bolsillo), *dormir* (toma 4: overol, casco y botas a la vista) y *descanso* (toma 51: vestido para el turno, casco sobre la cama).

### Decisiones a confirmar `[A CONFIRMAR]`

| # | Tema | Decisión tomada en los prompts | Quién confirma |
|---|---|---|---|
| 1 | EPP de Sergio | Las hojas aprobadas no muestran su casco ni sus guantes: se usa casco blanco, auriculares negros y guantes largos de puño rojo (hoja G3 original), más cintas rojas en los antebrazos (hoja aprobada). | Clear |
| 2 | Quién es cada hoja | Gabriela y Sergio se identificaron por apariencia entre las 13 hojas. Confirmar antes de generar. | Roger That |
| 3 | EPP en rincón, comedor, cabina y campamento | Casco y guantes a la vista pero no puestos (modos oficina, cabina y campamento). | HSE de Clear |
| 4 | Cigarrillo en pantalla | Aparece en las tomas 37, 38, 40, 41, 44 y 47, solo en manos de Sergio, sin marca y sin pose «canchera». | HSE de Clear |
| 5 | Toma 41, exterior de la camioneta | La plate P14 es interior: el exterior se genera nuevo, pegando la plate como referencia de color y forma. | Roger That |
| 6 | Puesto de control (P12) y consultorio (P13) | Se parecen a los reales de Clear. | Clear |
| 7 | Toma 12 | Se agregó la letra «D» al texto del guion para unir la vacuna de la B con la D. | Contenido |
| 8 | Toma 52 | Cierre sin personajes, como en el guion. Variante opcional: los cuatro muy chicos al pie de la plataforma. | Roger That |
| 9 | Revisión médica | Los pictogramas de ITS, hígado y drogas son íconos sobrios; el médico del campamento debería validar los rótulos. | Médico de Clear |

## 3. Referencias a tener a mano

| Referencia | Qué es | Se adjunta en |
|---|---|---|
| G1 Aníbal: turnaround (hoja A) | Identidad de Aníbal | Tomas 1, 2, 3, 5, 17, 19, 30, 31, 33, 35, 49, 50 (12) |
| G2 Tomás: turnaround (hoja A) | Identidad de Tomás | Tomas 3, 4, 5, 6, 11, 13, 16, 19, 20, 21, 23, 25, 26, 32, 35, 37, 38, 40, 43, 45, 47, 49, 50, 51 (24) |
| FO1 Gabriela: turnaround (hoja A) | Identidad de Gabriela | Tomas 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 18, 19, 23, 26, 27, 29, 31, 35, 41, 43, 45, 49, 50 (23) |
| G3 Sergio: turnaround (hoja A) | Identidad de Sergio | Tomas 37, 38, 40, 41, 44, 47, 49, 50 (8) |
| S1 + S2 | Hojas de detalle de uniforme y EPP | Todas las tomas con personaje |
| Plate P1 | Yacimiento al amanecer, vista de drone (reutilizada) | Tomas 1, 2, 3, 52 |
| Plate P9 | Cabina de descanso de noche (reutilizada) | Tomas 4 |
| Plate P5 | Rincón de seguridad del container (reutilizada) | Tomas 5, 6, 8, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 30, 31, 32, 33, 43, 45 |
| Plate P16 | Escritorio visto desde arriba (nueva) | Tomas 7, 9, 18, 46 |
| Plate P5B | Rincón de seguridad, de noche (nueva) | Tomas 22, 23, 25, 26, 27, 28 |
| Plate P14 | Cabina de camioneta (interior) (nueva) | Tomas 29, 37, 38, 40, 41, 44, 47, 48 |
| Plate P12 | Puesto de control de acceso (nueva) | Tomas 35, 36 |
| Plate P13 | Consultorio del campamento (nueva) | Tomas 45 |
| Plate P8 | Explanada de ripio del campamento, atardecer (reutilizada) | Tomas 49, 50 |
| Plate P9B | Cabina de descanso de mañana (nueva) | Tomas 51 |

Tomas sin plate (infografías CG): **24, 34, 39, 42**. En esas tomas no se adjunta ninguna referencia.

## 4. Plates de locación

Los prompts completos de las 10 plates están en `claude/roger-that-clear-its-adicciones-tabaco-location-plates.md` (reutilizadas P1, P5, P8 y P9 del video cardiovascular; nuevas P5B, P9B, P12, P13, P14 y P16). Este shot list usa esas plates sin modificarlas. Cada toma indica la suya en la columna «Lugar».

## 5. Shot list

| Shot | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto dentro del frame |
|---|---|---|---|---|---|---|---|---|---|
| SC00-01 | 1 | 3 | Plano general · 24mm | Drone descendiendo despacio sobre el balancín y las casillas; Aníbal cruza el ripio. | Hay riesgos que no avisan. | P1 Yacimiento al amanecer, vista de drone | Aníbal | G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P1 | — |
| SC00-02 | 2 | 3 | Plano detalle · 100mm macro | Macro casi estático; el foco se suelta del detector hacia las botas que caminan al fondo. | El detector avisa el gas. ¿Y tu cuerpo? | P1 Yacimiento al amanecer, vista de drone | Aníbal (solo pecho) | G1 Aníbal: turnaround (hoja A) (solo pecho y guante, sin cara); S1 uniforme + S2 EPP (si las tenés); Plate P1 | — |
| SC00-03 | 3 | 3 | Plano medio · 35mm | Steadicam lateral acompañando a los dos. | Tomás es nuevo, y tiene mucho por aprender. | P1 Yacimiento al amanecer, vista de drone | Aníbal, Tomás | G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P1 | — |
| SC00-04 | 4 | 3 | Primer plano · 85mm | Cámara en mano leve; un empuje corto hacia su cara. | En casa, alguien lo espera sano. | P9 Cabina de descanso de noche | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P9 | «CUIDATE, HIJO» |
| SC00-05 | 5 | 4 | Plano medio · 35mm | Dolly in suave hacia los tres. | Tomás va a conocer tres: ITS, drogas y alcohol, y tabaco. | P5 Rincón de seguridad del container | Gabriela, Tomás, Aníbal | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ITS» / «DROGAS Y ALCOHOL» / «TABACO» |
| SC01-06 | 6 | 4 | Plano medio · 35mm | Dolly lateral lento. | Las ITS pasan de persona a persona en relaciones sexuales. | P5 Rincón de seguridad del container | Gabriela, Tomás | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ITS» / «VAGINAL» / «ORAL» / «ANAL» |
| SC01-07 | 7 | 4 | Plano detalle · 100mm macro | Cenital estático; las tarjetas se dan vuelta una por una. | Siete ITS frecuentes, en mujeres y hombres de cualquier edad. | P16 Escritorio visto desde arriba | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos, borde del cuadro, desenfocadas); S1 uniforme + S2 EPP (si las tenés); Plate P16 | «SÍFILIS» / «GONORREA» / «CLAMIDIAS» / «HERPES SIMPLE» / «HEPATITIS B» / «HPV» / «HIV» |
| SC01-08 | 8 | 4 | Primer plano · 85mm | Rack focus: del pizarrón al pastillero que sostiene. | HIV: ataca las defensas. El tratamiento lo frena, no lo cura. | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-09 | 9 | 5 | Plano general · 24mm | Cenital estático con un leve descenso. | Se pasa por sexo, jeringas, afeitadoras y de madre a hijo. | P16 Escritorio visto desde arriba | — (sin personajes) | Plate P16 | «NO COMPARTIR» |
| SC01-10 | 10 | 4 | Plano medio · 35mm | Dolly lateral lento hacia el pizarrón. | Hepatitis A y E: por agua o alimentos contaminados. | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «A» / «B» / «C» / «D» / «E» / «G» |
| SC01-11 | 11 | 5 | Primer plano · 85mm | Cámara en mano leve; sigue su mirada. | B y C: por sangre, transfusiones, instrumentos contaminados y drogas inyectables. | P5 Rincón de seguridad del container | Tomás, Gabriela (secundario) | G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo la mano y el brazo, al borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-12 | 12 | 5 | Plano detalle · 100mm macro | Macro; leve empuje hacia la segunda ampolla. | La C no tiene vacuna. La de la B también protege de la D. | P5 Rincón de seguridad del container | — (sin personajes) | Plate P5 | «HEPATITIS B» / «SIN VACUNA» / «C» / «D» |
| SC01-13 | 13 | 4 | Primer plano · 85mm | Cámara en mano leve; empuje corto. | Cansancio, fiebre, orina oscura, ojos amarillos: puede ser hepatitis. | P5 Rincón de seguridad del container | Tomás, Gabriela (secundario) | G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo la tablet y la mano, al borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ICTERICIA» |
| SC01-14 | 14 | 4 | Plano detalle · 100mm macro | Macro; la mano recorre las tres etapas de izquierda a derecha. | Sífilis: una llaga que no duele. Avanza en tres etapas. | P5 Rincón de seguridad del container | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «3 A 90 DÍAS» / «4 A 10 SEMANAS» / «3 A 15 AÑOS» |
| SC01-15 | 15 | 4 | Primer plano · 85mm | Fijo, 85 mm; apenas respira. | Se cura con antibióticos, pero el daño no se revierte. | P5 Rincón de seguridad del container | Gabriela | FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC01-16 | 16 | 4 | Plano medio · 35mm | Dolly lateral lento. | HPV: más de cien tipos. Su síntoma más frecuente es la verruga. | P5 Rincón de seguridad del container | Gabriela, Tomás | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «+100» |
| SC01-17 | 17 | 5 | Primer plano · 85mm | Fijo, 85 mm. | Hay vacuna contra los tipos 16 y 18, los del cáncer de útero. | P5 Rincón de seguridad del container | Aníbal | G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «TIPOS 16 Y 18» |
| SC02-18 | 18 | 4 | Plano detalle · 100mm macro | Macro; luz cálida desde la izquierda. | El preservativo es de lo más eficaz, también contra el HIV. | P16 Escritorio visto desde arriba | Gabriela (solo manos) | FO1 Gabriela: turnaround (hoja A) (solo mano); S1 uniforme + S2 EPP (si las tenés); Plate P16 | — |
| SC02-19 | 19 | 4 | Plano medio · 35mm | Dolly lateral lento. | La educación sexual integral también previene. | P5 Rincón de seguridad del container | Gabriela, Tomás, Aníbal | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC02-20 | 20 | 4 | Primer plano · 85mm | Fijo, 85 mm. | Y asesoramiento antes y después de las pruebas de ITS y HIV. | P5 Rincón de seguridad del container | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «ANTES» / «DESPUÉS» |
| SC02-21 | 21 | 3 | Primer plano · 85mm | Fijo, 85 mm; el lápiz subraya la palabra. | Ante el menor síntoma, consultá al médico. | P5 Rincón de seguridad del container | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «CONSULTAR» |
| SC03-22 | 22 | 4 | Plano general · 24mm | Steadicam lento hacia el cartel; el cerebro se vuelve translúcido y un camino luminoso lo recorre. | Ahora, drogas y alcohol: todo empieza en el cerebro. | P5B Rincón de seguridad, de noche | — (sin personajes) | Plate P5B | «DROGAS Y ALCOHOL» |
| SC03-23 | 23 | 4 | Plano medio · 35mm | Dolly lateral lento. | Tres objetivos: cómo actúan, qué causan y qué dice la política. | P5B Rincón de seguridad, de noche | Gabriela, Tomás | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B | «CÓMO ACTÚAN» / «CONSECUENCIAS» / «POLÍTICA» |
| SC03-24 | 24 | 5 | Plano detalle · 100mm macro | Macro; las esferas viajan entre las dos neuronas. | Activan el circuito de recompensa y liberan más neurotransmisores que lo natural. | Sin plate · infografía CG | — (sin personajes) | Sin plate (infografía CG) | — |
| SC03-25 | 25 | 4 | Primer plano · 85mm | Rack focus: de Tomás a la ilustración del cerebro. | El cerebro se ajusta, deja de producirlos y pide más. | P5B Rincón de seguridad, de noche | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B | — |
| SC03-26 | 26 | 4 | Plano medio · 35mm | Dolly lateral lento hacia la tablet. | Tolerancia: necesitás más dosis para sentir lo mismo. | P5B Rincón de seguridad, de noche | Gabriela, Tomás | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B | — |
| SC03-27 | 27 | 5 | Primer plano · 85mm | Fijo, 85 mm. | Dependencia y adicción: consumo compulsivo, una enfermedad crónica con recaídas. | P5B Rincón de seguridad, de noche | Gabriela | FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B | — |
| SC03-28 | 28 | 3 | Plano detalle · 100mm macro | Macro; el reloj marca la cuenta regresiva. | Y dejar de consumir provoca reacciones: es la abstinencia. | P5B Rincón de seguridad, de noche | — (sin personajes) | Plate P5B | «ABSTINENCIA» |
| SC03-29 | 29 | 4 | Plano medio · 50mm | Cámara en mano; las manos aflojan el volante (el video corta antes de cualquier choque). | Al principio elegís vos. Con el abuso, el autocontrol se deteriora. | P14 Cabina de camioneta (interior) | Gabriela (secundario) | FO1 Gabriela: turnaround (hoja A) (afuera, por la ventanilla, de medio cuerpo); S1 uniforme + S2 EPP (si las tenés); Plate P14 | — |
| SC04-30 | 30 | 4 | Primer plano · 85mm | Rack focus: del pizarrón al rostro. | Para la persona: ACV, pulmón, corazón, cáncer y trastornos mentales. | P5 Rincón de seguridad del container | Aníbal | G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC04-31 | 31 | 4 | Plano medio · 35mm | Dolly lateral lento. | Jeringas compartidas: hepatitis B y C, y contagio de HIV. | P5 Rincón de seguridad del container | Aníbal, Gabriela | G1 Aníbal: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | «HEPATITIS B» / «HEPATITIS C» / «HIV» |
| SC04-32 | 32 | 4 | Plano medio · 35mm | Dolly lateral lento. | También hay consecuencias sociales: la familia y los demás. | P5 Rincón de seguridad del container | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC04-33 | 33 | 3 | Primer plano · 85mm | Fijo. | Y el juicio se altera. | P5 Rincón de seguridad del container | Aníbal | G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC04-34 | 34 | 4 | Plano detalle · 100mm macro | Slow motion; el hígado cambia de color en tres etapas. | El alcohol: hígado graso, cirrosis y, con el tiempo, cáncer. | Sin plate · infografía CG | — (sin personajes) | Sin plate (infografía CG) | «ESTEATOSIS» / «CIRROSIS» / «CÁNCER» |
| SC04-35 | 35 | 4 | Plano medio · 35mm | Steadicam lento hacia ellos. | Los controles son aleatorios. Hoy le toca a Tomás. | P12 Puesto de control de acceso | Gabriela, Tomás, Aníbal (secundario) | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A) (detrás, esperando su turno); S1 uniforme + S2 EPP (si las tenés); Plate P12 | «0.00» |
| SC04-36 | 36 | 5 | Plano detalle · 100mm macro | Macro; leve empuje hacia los pictogramas. | Drogas: saliva u orina. Alcohol: aire expirado. | P12 Puesto de control de acceso | — (sin personajes) | Plate P12 | «COCAÍNA» / «MARIHUANA» / «OPIÁCEOS» / «BZP» / «ANFETAMINA» / «METANFETAMINA» |
| SC05-37 | 37 | 4 | Plano medio · 50mm | Steadicam suave desde atrás de los asientos. | Sergio fuma. La nicotina del tabaco es adictiva. | P14 Cabina de camioneta (interior) | Sergio, Tomás | G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14 | — |
| SC05-38 | 38 | 4 | Plano general · 24mm | Slow motion; el humo se expande y miles de puntitos grises llenan el aire. | Su humo tiene más de 7000 químicos. | P14 Cabina de camioneta (interior) | Sergio, Tomás | G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14 | «+7000» |
| SC05-39 | 39 | 3 | Plano detalle · 100mm macro | Slow motion; setenta puntos se encienden en rojo uno por uno. | Al menos 70 causan cáncer. | Sin plate · infografía CG | — (sin personajes) | Sin plate (infografía CG) | «70» |
| SC05-40 | 40 | 4 | Primer plano · 85mm | Cámara en mano leve. | Tomás no fuma, pero respira ese humo. | P14 Cabina de camioneta (interior) | Tomás, Sergio (secundario) | G2 Tomás: turnaround (hoja A); G3 Sergio: turnaround (hoja A) (a la izquierda del cuadro, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P14 | — |
| SC05-41 | 41 | 4 | Plano medio · 35mm | Dolly lateral lento junto a la ventanilla. | Se llama fumador pasivo: indirectamente, fuma. | P14 Cabina de camioneta (interior) | Gabriela, Sergio (secundario) | FO1 Gabriela: turnaround (hoja A); G3 Sergio: turnaround (hoja A) (adentro, visto por la ventanilla); S1 uniforme + S2 EPP (si las tenés); Plate P14 | — |
| SC05-42 | 42 | 4 | Plano detalle · 100mm macro | Macro; los íconos se encienden de a uno. | En bebés y niños: muerte súbita, infecciones y asma. | Sin plate · infografía CG | — (sin personajes) | Sin plate (infografía CG) | «FUMADOR PASIVO» |
| SC05-43 | 43 | 3 | Plano medio · 35mm | Dolly lateral lento. | En adultos: enfermedades cardíacas, ACV y cáncer de pulmón. | P5 Rincón de seguridad del container | Gabriela, Tomás | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5 | — |
| SC05-44 | 44 | 5 | Primer plano · 85mm | Fijo, 85 mm. | Fumar causa alrededor del 80% de las muertes por cáncer de pulmón. | P14 Cabina de camioneta (interior) | Sergio | G3 Sergio: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14 | — |
| SC06-45 | 45 | 4 | Plano medio · 35mm | Pantalla dividida estática. | Error: esperar a que se pase. Correcto: consultar ya. | P5 Rincón de seguridad del container + P13 Consultorio del campamento | Tomás, Gabriela (secundario) | G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo en la mitad derecha); S1 uniforme + S2 EPP (si las tenés); Plate P5; Plate P13 | «INCORRECTO» / «CORRECTO» |
| SC06-46 | 46 | 4 | Plano detalle · 100mm macro | Pantalla dividida estática, cenital. | Error: compartir la máquina de afeitar. Correcto: usar la tuya. | P16 Escritorio visto desde arriba | — (sin personajes) | Plate P16 | «INCORRECTO» / «CORRECTO» |
| SC06-47 | 47 | 4 | Plano medio · 35mm | Pantalla dividida estática. | Error: «es solo humo». Correcto: no exponer a otros. | P14 Cabina de camioneta (interior) | Sergio, Tomás | G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14 | «INCORRECTO» / «CORRECTO» |
| SC06-48 | 48 | 4 | Primer plano · 85mm | Pantalla dividida estática; manos en el volante. | Error: «puedo parar cuando quiero». Correcto: el autocontrol se deteriora. | P14 Cabina de camioneta (interior) | — (sin personajes) | Plate P14 | — |
| SC06-49 | 49 | 4 | Plano general · 24mm | Fijo. | Consultá a tiempo, no compartas y cuidá el aire de todos. | P8 Explanada de ripio del campamento, atardecer | Gabriela, Tomás, Aníbal, Sergio | FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); G3 Sergio: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P8 | «CONSULTÁ» / «NO COMPARTAS» / «SIN HUMO AJENO» |
| SC06-50 | 50 | 4 | Plano medio · 35mm | Steadicam suave; Aníbal engancha el detector y ajusta la correa. | Lo invisible también se detecta. | P8 Explanada de ripio del campamento, atardecer | Aníbal, Tomás, Gabriela (secundario), Sergio (secundario) | G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (detrás, desenfocada); G3 Sergio: turnaround (hoja A) (detrás, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P8 | — |
| SC06-51 | 51 | 3 | Primer plano · 85mm | Cámara en mano leve. | Cuidate. Alguien te espera. | P9B Cabina de descanso de mañana | Tomás | G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P9B | «ESTOY BIEN» |
| SC06-52 | 52 | 3 | Plano general · 24mm | Drone ascendente; el cielo se abre. | Volvé sano a casa. | P1 Yacimiento al amanecer, vista de drone | — (sin personajes) | Plate P1 | «VOLVÉ SANO A CASA» |

### Resumen por personaje

| Personaje | Tomas |
|---|---|
| Aníbal | 1, 2, 3, 5, 17, 19, 30, 31, 33, 35, 49, 50 (12) |
| Tomás | 3, 4, 5, 6, 11, 13, 16, 19, 20, 21, 23, 25, 26, 32, 35, 37, 38, 40, 43, 45, 47, 49, 50, 51 (24) |
| Gabriela | 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 18, 19, 23, 26, 27, 29, 31, 35, 41, 43, 45, 49, 50 (23) |
| Sergio | 37, 38, 40, 41, 44, 47, 49, 50 (8) |
| Sin personajes del cast | 9, 12, 22, 24, 28, 34, 36, 39, 42, 46, 48, 52 (12) |

## 6. Prompts de frames, por escena

Cada prompt es el primer frame de la toma (imagen a video). Se pega junto con las referencias indicadas. Prompts en inglés, texto en pantalla en español.

### SC00 · Lo que no se ve

#### SC00-01 · Toma 1 · Plano general · 3 s

**Locución:** «Hay riesgos que no avisan.»  
**Personajes:** Aníbal  
**Lugar:** P1 Yacimiento al amanecer, vista de drone

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P1

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Aerial drone shot, 24mm lens, high angle looking down and forward, deep focus, the character small in the lower middle of the frame. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal walks alone across the gravel track toward the wellsite with a steady, slightly heavy routine stride, hands relaxed at his sides, a long shadow stretching behind him; the pumpjack nods in the middle distance and the first sun lights the steppe and the white trailers. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the Patagonian oil-field wellsite at dawn seen from a drone (attached plate P1), unchanged. Cold clear dawn light: the low sun just above the horizon, long soft shadows, a pink-orange glow in the sky fading to pale blue, a thin frost shimmer on the gravel. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing boots, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, temperate green landscape, palm trees, snow, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Aníbal chico en el cuadro: pegar igual su ficha completa. Es el eco visual del video cardiovascular: mismo yacimiento, mismo personaje.

#### SC00-02 · Toma 2 · Plano detalle · 3 s

**Locución:** «El detector avisa el gas. ¿Y tu cuerpo?»  
**Personajes:** Aníbal (solo pecho)  
**Lugar:** P1 Yacimiento al amanecer, vista de drone

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A) (solo pecho y guante, sin cara); S1 uniforme + S2 EPP (si las tenés); Plate P1

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Extreme macro insert, 100mm macro lens, very shallow depth of field, a slow rack focus feel. Aníbal's chest only, no face: weathered olive-brown skin on the hands, thick fingers, a dark navy matte coverall with 5 cm silver-grey retro-reflective tape. Chest only, no face: the orange personal multi-gas detector clipped on the chest of Aníbal's navy coverall, its small screen glowing a steady calm green with no digits; a silver reflective tape band crosses the coverall right below it and a yellow-gold glove hangs relaxed at the edge of the frame. Far behind, softly out of focus, the pale gravel track and the toes of his brown boots stepping forward in the dawn light. Environment: the gravel track and the white trailers of the Patagonian oil-field wellsite at dawn, seen at ground level (attached plate P1 as the reference for the terrain, the colors and the light). Cold clear dawn light: the low sun just above the horizon, long soft shadows, a thin frost shimmer on the gravel. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, faces in a hands-only insert, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** El detector no muestra números: solo un brillo verde. El foco pasa luego a las botas (se anima en el video).

#### SC00-03 · Toma 3 · Plano medio · 3 s

**Locución:** «Tomás es nuevo, y tiene mucho por aprender.»  
**Personajes:** Aníbal, Tomás  
**Lugar:** P1 Yacimiento al amanecer, vista de drone

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P1

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on tracking view along the track, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal and Tomás walk side by side along the gravel track toward a white container in the middle distance; Aníbal points with his gloved right index finger at the orange detector on his own chest, and Tomás, a half step behind, nods with an attentive, eager look. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Aníbal and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the gravel track of the Patagonian oil-field wellsite at dawn with a white container in the middle distance, seen at ground level (attached plate P1 as the reference for the terrain, the colors and the light). Cold clear dawn light: the low sun just above the horizon, long soft shadows, a pink-orange glow in the sky fading to pale blue, a thin frost shimmer on the gravel. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing boots, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, temperate green landscape, palm trees, snow, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Aníbal le muestra el detector: el cuerpo también necesita uno. Tomás con overol nuevo y casco azul.

#### SC00-04 · Toma 4 · Primer plano · 3 s

**Locución:** «En casa, alguien lo espera sano.»  
**Personajes:** Tomás  
**Lugar:** P9 Cabina de descanso de noche

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P9

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly handheld feel, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás sits on the edge of the narrow bed holding his phone close, its screen lighting his face with a warm glow, a soft tender half-smile; on the phone screen a family chat made of plain colored bubbles with no faces and no avatars, the top bubble reading "CUIDATE, HIJO". The cobalt-blue hard hat rests on the bed beside him. Tomás is in the camp cabin at night in a plain dark-grey t-shirt; his navy coverall hangs on the wall hook, the cobalt-blue vented hard hat with the yellow clip-on earmuffs rests on the bed beside him, and his brown leather steel-toe safety boots stand lined up below the hooks, all in plain view. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the camp sleeping cabin at night (attached plate P9), unchanged. Dim blue moonlight through the half-open blind with a soft warm glow from the phone screen on the face. Text in the frame, spelled exactly as written, in clean legible capitals: "CUIDATE, HIJO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «CUIDATE, HIJO»

**Notas:** Es el único texto del frame. Chat sin caras ni avatares. Ternura, no tristeza.

#### SC00-05 · Toma 5 · Plano medio · 4 s

**Locución:** «Tomás va a conocer tres: ITS, drogas y alcohol, y tabaco.»  
**Personajes:** Gabriela, Tomás, Aníbal  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium wide shot, 35mm lens, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Gabriela stands at the wall and finishes hanging the third of three equal white panels in a row, each with a bold navy label and a simple flat icon: a shield icon under "ITS", a brain icon under "DROGAS Y ALCOHOL", a crossed-out cigarette icon under "TABACO". Tomás and Aníbal stand side by side facing the panels; Tomás looks up curious, and Aníbal raises one eyebrow with his arms crossed. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela, Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "ITS", "DROGAS Y ALCOHOL", "TABACO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ITS» / «DROGAS Y ALCOHOL» / «TABACO»

**Notas:** Tres paneles iguales, mismo tamaño y alto. Revisar «DROGAS Y ALCOHOL» (el más largo).

### SC01 · ITS: qué son y cómo se contagian

#### SC01-06 · Toma 6 · Plano medio · 4 s

**Locución:** «Las ITS pasan de persona a persona en relaciones sexuales.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on view, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela touches the wall panel labeled "ITS", which lights up softly; below it three sober flat pictograms, each made of two overlapping plain rings with no bodies, labeled "VAGINAL", "ORAL" and "ANAL". Tomás stands beside her copying the labels in a small notebook. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "ITS", "VAGINAL", "ORAL", "ANAL". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ITS» / «VAGINAL» / «ORAL» / «ANAL»

**Notas:** Pictogramas abstractos (dos aros), sin cuerpos ni nada explícito. Tono sobrio.

#### SC01-07 · Toma 7 · Plano detalle · 4 s

**Locución:** «Siete ITS frecuentes, en mujeres y hombres de cualquier edad.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P16 Escritorio visto desde arriba

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A) (solo manos, borde del cuadro, desenfocadas); S1 uniforme + S2 EPP (si las tenés); Plate P16

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Top-down macro shot, 100mm macro lens, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. Seven white cards lie on the desk in two tidy rows (four above, three below); the last card is caught mid-flip. Each card carries one word in bold navy capitals: "SÍFILIS", "GONORREA", "CLAMIDIAS", "HERPES SIMPLE", "HEPATITIS B", "HPV", "HIV". At the very edge of the frame, out of focus, Gabriela's slim olive-tan hands with a navy cuff and a silver tape band straighten the cards. Environment: the empty top of the steel desk seen from above (attached plate P16), unchanged. A single soft rectangle of daylight falling across the desk from the left edge, gentle shadows. Text in the frame, spelled exactly as written, in clean legible capitals: "SÍFILIS", "GONORREA", "CLAMIDIAS", "HERPES SIMPLE", "HEPATITIS B", "HPV", "HIV". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, faces in a hands-only insert, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «SÍFILIS» / «GONORREA» / «CLAMIDIAS» / «HERPES SIMPLE» / «HEPATITIS B» / «HPV» / «HIV»

**Notas:** Siete rótulos: revisar uno por uno. Si el modelo deforma letras, regenerar solo esta toma.

#### SC01-08 · Toma 8 · Primer plano · 4 s

**Locución:** «HIV: ataca las defensas. El tratamiento lo frena, no lo cura.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, shallow depth of field with a rack focus feel. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela, serious and calm, in sharp focus, holds a plain weekly pill organizer with seven blank compartments (no text) at chest height; behind her, softly blurred on the wheeled white board, a simple drawing of a shield of small blue round cells and one dark spiky virus shape beside it. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Sin texto. El virus es un dibujo simple, no una imagen médica cruda.

#### SC01-09 · Toma 9 · Plano general · 5 s

**Locución:** «Se pasa por sexo, jeringas, afeitadoras y de madre a hijo.»  
**Personajes:** — (sin personajes)  
**Lugar:** P16 Escritorio visto desde arriba

**Referencias a adjuntar:** Plate P16

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Wide top-down shot, 24mm lens, deep focus. The desk seen from directly above with a board of three stepped white panels joined by thin arrows. Panel 1: two faceless flat stylized figures, a couple. Panel 2: a flat syringe icon and a flat razor icon, each with a red cross over it, with the words "NO COMPARTIR" in bold navy capitals below. Panel 3: a faceless flat silhouette of a pregnant woman, a crib and a baby bottle. No real photographs, no faces. Environment: the empty top of the steel desk seen from above (attached plate P16), unchanged. A single soft rectangle of daylight falling across the desk from the left edge, gentle shadows. Text in the frame, spelled exactly as written, in clean legible capitals: "NO COMPARTIR". No other text, letters or numbers anywhere in the frame. Photorealistic real-world look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; deep focus; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «NO COMPARTIR»

**Notas:** Íconos planos sin rostros. Revisar que «NO COMPARTIR» no se duplique.

#### SC01-10 · Toma 10 · Plano medio · 4 s

**Locución:** «Hepatitis A y E: por agua o alimentos contaminados.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, side-on view, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela stands at the wheeled white board on which six circles are drawn in a row with the single letters "A", "B", "C", "D", "E", "G"; with a blue marker she draws a line joining circle "A" and circle "E" to a drawn water glass and a drawn plate of food. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "A", "B", "C", "D", "E", "G". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «A» / «B» / «C» / «D» / «E» / «G»

**Notas:** Seis letras sueltas: revisar que no falte ninguna (A, B, C, D, E, G).

#### SC01-11 · Toma 11 · Primer plano · 5 s

**Locución:** «B y C: por sangre, transfusiones, instrumentos contaminados y drogas inyectables.»  
**Personajes:** Tomás, Gabriela (secundario)  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo la mano y el brazo, al borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly handheld feel, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Gabriela, 31, medium height and slim, dark hair in a low bun. Tomás follows with his eyes, serious and attentive, three red drops that Gabriela's hand marks one by one on the board behind him, each next to a flat icon: a transfusion bag, a small surgical instrument and a syringe. Only Gabriela's hand and sleeve at the edge of the frame, out of focus. No real blood, no wounds. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Gotas rojas dibujadas, sin sangre real. Gabriela solo aparece como mano al borde.

#### SC01-12 · Toma 12 · Plano detalle · 5 s

**Locución:** «La C no tiene vacuna. La de la B también protege de la D.»  
**Personajes:** — (sin personajes)  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** Plate P5

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Macro insert, 100mm macro lens, very shallow depth of field. Two glass ampoules standing on the desk. The first has a blue shield on its plain label with the words "HEPATITIS B" and a thin arrow leading to a small circle with the letter "D". The second has a red cross on its plain label with the words "SIN VACUNA" next to a small circle with the letter "C". No people. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "HEPATITIS B", "SIN VACUNA", "C", "D". No other text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «HEPATITIS B» / «SIN VACUNA» / «C» / «D»

**Notas:** Ampollas genéricas, sin marca ni laboratorio. Revisar «C» y «D» como letras sueltas.

#### SC01-13 · Toma 13 · Primer plano · 4 s

**Locución:** «Cansancio, fiebre, orina oscura, ojos amarillos: puede ser hepatitis.»  
**Personajes:** Tomás, Gabriela (secundario)  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo la tablet y la mano, al borde del cuadro); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly handheld feel, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Gabriela, 31, medium height and slim, dark hair in a low bun. Tomás, deep in thought, absently touches his right side with one hand; at the edge of the frame, slightly out of focus, a tablet held by Gabriela's hand shows a flat body silhouette with symptom icons and a yellowish eye icon labeled "ICTERICIA". Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "ICTERICIA". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ICTERICIA»

**Notas:** Tomás se toca el costado derecho sin dramatismo. La tablet solo muestra íconos y un rótulo.

#### SC01-14 · Toma 14 · Plano detalle · 4 s

**Locución:** «Sífilis: una llaga que no duele. Avanza en tres etapas.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A) (solo manos); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro insert, 100mm macro lens, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. A plain medical chart on the desk showing three stages left to right as sober flat illustrations: a small round sore, a light rash, and a simplified outline of internal organs; under them the labels "3 A 90 DÍAS", "4 A 10 SEMANAS" and "3 A 15 AÑOS". Gabriela's slim olive-tan hand with a navy cuff and a silver tape band traces them with a pencil. Hands only, no face. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "3 A 90 DÍAS", "4 A 10 SEMANAS", "3 A 15 AÑOS". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, faces in a hands-only insert, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «3 A 90 DÍAS» / «4 A 10 SEMANAS» / «3 A 15 AÑOS»

**Notas:** Ilustración plana y sobria, sin imágenes clínicas crudas. Revisar los tres rótulos con números.

#### SC01-15 · Toma 15 · Primer plano · 4 s

**Locución:** «Se cura con antibióticos, pero el daño no se revierte.»  
**Personajes:** Gabriela  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela, serene and serious, holds a plain generic white pill bottle with a blank label at chest height and looks straight into the camera; behind her, out of focus, the three-stage medical chart pinned on the wall as a soft blur with no readable text. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Frasco sin marca ni rótulo legible. Mirada a cámara: «se cura, pero el daño queda».

#### SC01-16 · Toma 16 · Plano medio · 4 s

**Locución:** «HPV: más de cien tipos. Su síntoma más frecuente es la verruga.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low angle, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela and Tomás stand side by side looking at a tablet held toward the camera; its screen shows a grid of one hundred small identical flat virus icons with one of them highlighted by a gentle glow beside a sober wart-shaped icon, and the text "+100" in the upper corner. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "+100". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «+100»

**Notas:** La pantalla de la tablet debe quedar legible y de frente. Un solo texto: «+100».

#### SC01-17 · Toma 17 · Primer plano · 5 s

**Locución:** «Hay vacuna contra los tipos 16 y 18, los del cáncer de útero.»  
**Personajes:** Aníbal  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal reads the label of a small vaccine ampoule held in his gloveless hand between thumb and forefinger; the label carries the words "TIPOS 16 Y 18" in bold navy capitals. His eyebrow, which was arched before, is now relaxed, and a small relieved smile starts at the corner of his mouth. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "TIPOS 16 Y 18". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «TIPOS 16 Y 18»

**Notas:** La ceja ya no está arqueada: el curso lo convenció. Revisar «16 Y 18».

### SC02 · Cómo prevenir las ITS

#### SC02-18 · Toma 18 · Plano detalle · 4 s

**Locución:** «El preservativo es de lo más eficaz, también contra el HIV.»  
**Personajes:** Gabriela (solo manos)  
**Lugar:** P16 Escritorio visto desde arriba

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A) (solo mano); S1 uniforme + S2 EPP (si las tenés); Plate P16

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Macro insert, 100mm macro lens, very shallow depth of field. Gabriela's hands only, no face: slim olive-tan hands with long fingers, the cuff of a dark navy matte coverall sleeve with a 5 cm silver-grey retro-reflective forearm band. A closed condom in a plain silver foil wrapper with no printing, lying on the desk under a warm beam of light; Gabriela's slim olive-tan hand with a navy cuff and a silver tape band sets it beside a tablet at the edge of the frame that shows a simple shield icon. Hands only, no face. Environment: the empty top of the steel desk seen from above (attached plate P16), unchanged. A single soft rectangle of daylight falling across the desk from the left edge, gentle shadows. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, faces in a hands-only insert, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Envoltorio liso, sin marca ni texto. Tono sobrio, sin sexualizar.

#### SC02-19 · Toma 19 · Plano medio · 4 s

**Locución:** «La educación sexual integral también previene.»  
**Personajes:** Gabriela, Tomás, Aníbal  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Gabriela and Tomás stand in front of a tablet that shows two flat icons, an open book and a classroom; Aníbal stands slightly behind them with his arms crossed, listening, his eyebrow neutral. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela, Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Educación sexual integral: libro y aula como íconos. Sin texto.

#### SC02-20 · Toma 20 · Primer plano · 4 s

**Locución:** «Y asesoramiento antes y después de las pruebas de ITS y HIV.»  
**Personajes:** Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás looks at a tablet held slightly below the camera showing two flat icons side by side: a magnifying glass labeled "ANTES" and a results folder labeled "DESPUÉS"; his expression is calm and trusting. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "ANTES", "DESPUÉS". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ANTES» / «DESPUÉS»

**Notas:** Dos rótulos: «ANTES» y «DESPUÉS» (acento en la U).

#### SC02-21 · Toma 21 · Primer plano · 3 s

**Locución:** «Ante el menor síntoma, consultá al médico.»  
**Personajes:** Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás, determined, writes in his small notebook a single underlined word, "CONSULTAR", in bold block capitals; the pencil is just finishing the underline. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "CONSULTAR". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «CONSULTAR»

**Notas:** Un solo texto: «CONSULTAR». Tomás escribe, no mira a cámara.

### SC03 · Drogas y cerebro

#### SC03-22 · Toma 22 · Plano general · 4 s

**Locución:** «Ahora, drogas y alcohol: todo empieza en el cerebro.»  
**Personajes:** — (sin personajes)  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** Plate P5B

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Wide shot, 24mm lens, deep focus, locked off. No people. On the wall of the night safety corner, inside the empty poster frame, a large poster shows a glowing brain icon in warm gold on a deep navy field, with the headline "DROGAS Y ALCOHOL" above it; the desk lamp lights the lower wall softly. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. Text in the frame, spelled exactly as written, in clean legible capitals: "DROGAS Y ALCOHOL". No other text, letters or numbers anywhere in the frame. Photorealistic real-world look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; deep focus; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «DROGAS Y ALCOHOL»

**Notas:** Primer frame sin personajes. La animación del cerebro (translúcido, camino luminoso) se hace en el video. Un solo texto.

#### SC03-23 · Toma 23 · Plano medio · 4 s

**Locución:** «Tres objetivos: cómo actúan, qué causan y qué dice la política.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on view, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela writes on the wheeled white board three flat icons with their labels in a row: a brain gear icon labeled "CÓMO ACTÚAN", a family icon labeled "CONSECUENCIAS" and a document icon labeled "POLÍTICA". Tomás sits at the steel desk copying them in his notebook under the warm lamp. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. Text in the frame, spelled exactly as written, in clean legible capitals: "CÓMO ACTÚAN", "CONSECUENCIAS", "POLÍTICA". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «CÓMO ACTÚAN» / «CONSECUENCIAS» / «POLÍTICA»

**Notas:** Tres rótulos con acentos: «CÓMO», «ACTÚAN», «POLÍTICA».

#### SC03-24 · Toma 24 · Plano detalle · 5 s

**Locución:** «Activan el circuito de recompensa y liberan más neurotransmisores que lo natural.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate · infografía CG

**Referencias a adjuntar:** Sin plate (infografía CG)

**Prompt:**

```
No reference images needed: create the frame from this description alone. Extreme macro, 100mm macro lens, very shallow depth of field. Two stylized neurons facing each other across a small gap on a dark navy-teal background. From the left neuron a few warm gold spheres drift out, accompanied by two tiny flat icons, a food icon and a sleep (moon) icon; from the right neuron a huge wave of glowing red spheres pours out. No people. No readable text, letters or numbers anywhere in the frame. Stylized clean 3D infographic render with a Pixar-quality CG look: smooth rounded shapes, soft clay-like materials, soft global illumination, a restrained palette of deep navy, warm gold and signal red on a dark navy-teal gradient background; abstract and sober, no gore, no realistic organ surface, no people, no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, characters, real photographs, photographic organs, gore, blood, flat 2D cartoon, anime, plastic toy look, bright oversaturated colors, HDR halos, watermark, made-up brand names, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Infografía CG, sin plate ni personajes. Sin texto. Mantener paleta navy, dorado y rojo.

#### SC03-25 · Toma 25 · Primer plano · 4 s

**Locución:** «El cerebro se ajusta, deja de producirlos y pide más.»  
**Personajes:** Tomás  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, shallow depth of field with a rack focus feel. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás, in sharp focus, stares fixedly at the poster on the wall to the right of the frame with a worried, absorbed look; behind him, softly blurred in the poster frame, a glowing brain illustration where the gold spheres dim and red flashes appear. No readable text on the poster. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** El cartel va desenfocado y sin letras. Preocupación, no miedo.

#### SC03-26 · Toma 26 · Plano medio · 4 s

**Locución:** «Tolerancia: necesitás más dosis para sentir lo mismo.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on view, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela shows Tomás a tablet held toward the camera: a bar chart in which the dose bars climb step by step in warm gold while a thin flat white line of the effect stays level; Tomás looks at it with a serious, alert expression. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Gráfico sin ejes ni números. Solo escalones y una línea plana.

#### SC03-27 · Toma 27 · Primer plano · 5 s

**Locución:** «Dependencia y adicción: consumo compulsivo, una enfermedad crónica con recaídas.»  
**Personajes:** Gabriela  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5B

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Gabriela, serious and calm, looks straight into the camera holding a tablet at chest height whose screen shows a single circular icon of arrows chasing each other in a loop; no bodies, no substances, no scenes of use. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Dependencia y adicción como enfermedad crónica con recaídas: ícono circular, nada de escenas de consumo.

#### SC03-28 · Toma 28 · Plano detalle · 3 s

**Locución:** «Y dejar de consumir provoca reacciones: es la abstinencia.»  
**Personajes:** — (sin personajes)  
**Lugar:** P5B Rincón de seguridad, de noche

**Referencias a adjuntar:** Plate P5B

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Macro insert, 100mm macro lens, very shallow depth of field. A tablet lying on the desk under the warm lamp, seen in macro: its screen shows two sober flat icons, a countdown clock and a sweat drop, with the word "ABSTINENCIA" in bold white capitals beneath them. No people. Environment: the safety corner of a container office at night (attached plate P5B), unchanged. Warm desk-lamp glow on the steel desk mixed with the soft cool light of one fluorescent tube, a quiet evening mood, the window black. Text in the frame, spelled exactly as written, in clean legible capitals: "ABSTINENCIA". No other text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ABSTINENCIA»

**Notas:** Un solo texto: «ABSTINENCIA» (once letras). Sin escenas de consumo.

#### SC03-29 · Toma 29 · Plano medio · 4 s

**Locución:** «Al principio elegís vos. Con el abuso, el autocontrol se deteriora.»  
**Personajes:** Gabriela (secundario)  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A) (afuera, por la ventanilla, de medio cuerpo); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, slightly handheld feel, shallow depth of field. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Gabriela, 31, medium height and slim, dark hair in a low bun. Inside the pickup cab, an anonymous driver seen only from the elbows down, in a navy coverall sleeve with a silver tape band, grips the steering wheel firmly with both brown hands as the truck is parked on the gravel track; through the half-open passenger window, Gabriela stands outside watching with a worried frown, in full PPE. No crash, no motion blur. Gabriela wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing boots, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** El conductor es anónimo (solo manos y antebrazos): así el error no se le atribuye a Sergio. Se corta antes de cualquier choque.

### SC04 · Consecuencias, alcohol y controles

#### SC04-30 · Toma 30 · Primer plano · 4 s

**Locución:** «Para la persona: ACV, pulmón, corazón, cáncer y trastornos mentales.»  
**Personajes:** Aníbal  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, shallow depth of field with a rack focus feel. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal, serious, in sharp focus in the foreground, looks at the wall board behind him where five flat icons light up in a row: a brain with a lightning bolt, a grey lung, a broken heart, a single cell and a head with a small cloud. The icons are soft and unlabeled. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Íconos planos sin texto. Aníbal serio, sin dramatismo.

#### SC04-31 · Toma 31 · Plano medio · 4 s

**Locución:** «Jeringas compartidas: hepatitis B y C, y contagio de HIV.»  
**Personajes:** Aníbal, Gabriela  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on view, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Aníbal and Gabriela stand facing the wall board where a flat syringe icon with a red cross is linked by three thin lines to three labels: "HEPATITIS B", "HEPATITIS C" and "HIV". Aníbal looks at the board with his arms crossed, Gabriela points at it with an open hand. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Aníbal and Gabriela: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. Text in the frame, spelled exactly as written, in clean legible capitals: "HEPATITIS B", "HEPATITIS C", "HIV". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «HEPATITIS B» / «HEPATITIS C» / «HIV»

**Notas:** Jeringa solo como ícono plano. Sin sangre ni escenas de consumo.

#### SC04-32 · Toma 32 · Plano medio · 4 s

**Locución:** «También hay consecuencias sociales: la familia y los demás.»  
**Personajes:** Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low angle, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás stands looking at the wall board with a sad, thoughtful expression: on the left a faceless flat silhouette of a woman beside a small child; on the right two faceless flat silhouettes arguing, with a yellow lightning bolt between them. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Siluetas planas sin rostro, ajenas al cast. Tristeza, no juicio.

#### SC04-33 · Toma 33 · Primer plano · 3 s

**Locución:** «Y el juicio se altera.»  
**Personajes:** Aníbal  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Aníbal, serious, looks off-screen; behind him, softly out of focus on the board, a simple flat illustration of a workover rig control panel with a faceless silhouette hesitating in front of a valve. Aníbal is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his white vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** El panel va desenfocado y sin texto. Alteración del juicio, sin dramatismo.

#### SC04-34 · Toma 34 · Plano detalle · 4 s

**Locución:** «El alcohol: hígado graso, cirrosis y, con el tiempo, cáncer.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate · infografía CG

**Referencias a adjuntar:** Sin plate (infografía CG)

**Prompt:**

```
No reference images needed: create the frame from this description alone. Macro shot, 100mm macro lens, shallow depth of field, a slow-motion feel. A stylized smooth 3D liver, healthy deep red, floating at the center-left on a dark navy-teal background; at the bottom three dimmed rounded label tags are already in place with the words "ESTEATOSIS", "CIRROSIS" and "CÁNCER". No people, no gore, no realistic organ surface. Text in the frame, spelled exactly as written, in clean legible capitals: "ESTEATOSIS", "CIRROSIS", "CÁNCER". No other text, letters or numbers anywhere in the frame. Stylized clean 3D infographic render with a Pixar-quality CG look: smooth rounded shapes, soft clay-like materials, soft global illumination, a restrained palette of deep navy, warm gold and signal red on a dark navy-teal gradient background; abstract and sober, no gore, no realistic organ surface, no people, no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, characters, real photographs, photographic organs, gore, blood, flat 2D cartoon, anime, plastic toy look, bright oversaturated colors, HDR halos, watermark, made-up brand names, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ESTEATOSIS» / «CIRROSIS» / «CÁNCER»

**Notas:** Infografía CG. En el video el hígado se vuelve amarillento con gotas de grasa, luego gris y por último con un halo oscuro; las etiquetas se encienden de a una. Sin imágenes crudas.

#### SC04-35 · Toma 35 · Plano medio · 4 s

**Locución:** «Los controles son aleatorios. Hoy le toca a Tomás.»  
**Personajes:** Gabriela, Tomás, Aníbal (secundario)  
**Lugar:** P12 Puesto de control de acceso

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A) (detrás, esperando su turno); S1 uniforme + S2 EPP (si las tenés); Plate P12

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Aníbal, 54, heavy-set and barrel-chested with a large round belly, a completely clean-shaven face with no moustache, beard or stubble. At the checkpoint table, Gabriela holds a plain handheld breathalyzer toward Tomás, who blows into it with his cheeks slightly puffed; on the small device screen the text "0.00" is displayed. Aníbal waits his turn a few steps behind them with one eyebrow arched and his arms crossed. Gabriela wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Tomás wears, all correct and fully visible: a cobalt-blue vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Aníbal wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Clear uniform worn identically by Gabriela, Tomás and Aníbal: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty. Environment: the personnel and vehicle access checkpoint on a freezing morning (attached plate P12), unchanged. Cold crystal-clear air, the low sun raking across the gravel from the left, long soft shadows, a thin frost shimmer. Text in the frame, spelled exactly as written, in clean legible capitals: "0.00". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing boots, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, temperate green landscape, palm trees, snow, any moustache, beard or stubble on Aníbal, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «0.00»

**Notas:** Un solo texto: «0.00». Alcoholímetro genérico, sin marca. Tono de humor suave.

#### SC04-36 · Toma 36 · Plano detalle · 5 s

**Locución:** «Drogas: saliva u orina. Alcohol: aire expirado.»  
**Personajes:** — (sin personajes)  
**Lugar:** P12 Puesto de control de acceso

**Referencias a adjuntar:** Plate P12

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Macro insert, 100mm macro lens, very shallow depth of field. On the steel folding table at the checkpoint, three items side by side: a sealed saliva test tube, a sealed urine specimen jar with a plain blank cap and a handheld breathalyzer. To one side, six small white cards in two rows of three, each with a plain label and a simple flat geometric pictogram: "COCAÍNA", "MARIHUANA", "OPIÁCEOS", "BZP", "ANFETAMINA", "METANFETAMINA". No drugs, no powders, no pills, no paraphernalia, no people. Environment: the personnel and vehicle access checkpoint on a freezing morning (attached plate P12), unchanged. Cold crystal-clear air, the low sun raking across the gravel from the left, long soft shadows, a thin frost shimmer. Text in the frame, spelled exactly as written, in clean legible capitals: "COCAÍNA", "MARIHUANA", "OPIÁCEOS", "BZP", "ANFETAMINA", "METANFETAMINA". No other text, letters or numbers anywhere in the frame. Photographic real-world macro look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; shallow depth of field; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «COCAÍNA» / «MARIHUANA» / «OPIÁCEOS» / «BZP» / «ANFETAMINA» / «METANFETAMINA»

**Notas:** Seis rótulos: revisar uno por uno (el más largo es «METANFETAMINA»). Pictogramas geométricos, sin sustancias a la vista.

### SC05 · Tabaco y fumador pasivo

#### SC05-37 · Toma 37 · Plano medio · 4 s

**Locución:** «Sergio fuma. La nicotina del tabaco es adictiva.»  
**Personajes:** Sergio, Tomás  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 50mm lens, from between and slightly behind the front seats, three-quarter profile of both men, shallow depth of field. Sergio, 47, stocky, robust and a little pot-bellied with a strong neck and heavy forearms; olive skin, a big nose, heavy black eyebrows, black hair combed to the side, five-o'clock shadow, deep laugh lines, a frank, warm, easy grin; the coverall fits snugly over his belly. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Sergio sits behind the wheel and lights a cigarette with a plain lighter, a warm frank grin on his face, the lighter flame just touching the cigarette tip; Tomás sits beside him in the passenger seat with his seat belt on, watching with polite curiosity. A very thin first wisp of smoke rises. Plain unbranded cigarette, no pack visible. Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Tomás is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform worn identically by Sergio and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Sergio es cálido y bromista, nunca el villano. Cigarrillo sin marca; el cigarrillo solo aparece dentro del frame. Humo apenas insinuado.

#### SC05-38 · Toma 38 · Plano general · 4 s

**Locución:** «Su humo tiene más de 7000 químicos.»  
**Personajes:** Sergio, Tomás  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, from the back seat looking forward through the cab, deep focus, a slow-motion feel. Sergio, 47, stocky, robust and a little pot-bellied with a strong neck and heavy forearms; olive skin, a big nose, heavy black eyebrows, black hair combed to the side, five-o'clock shadow, deep laugh lines, a frank, warm, easy grin; the coverall fits snugly over his belly. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Sergio and Tomás sit in the cab, small in the frame; a thick cloud of cigarette smoke spreads through the air and thousands of tiny grey dots drift everywhere, catching the morning light, with the text "+7000" floating in large white capitals above the dashboard. Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Tomás is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform worn identically by Sergio and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. Text in the frame, spelled exactly as written, in clean legible capitals: "+7000". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «+7000»

**Notas:** Un solo texto: «+7000». Los puntitos grises son una metáfora gráfica: no deben formar letras ni símbolos.

#### SC05-39 · Toma 39 · Plano detalle · 3 s

**Locución:** «Al menos 70 causan cáncer.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate · infografía CG

**Referencias a adjuntar:** Sin plate (infografía CG)

**Prompt:**

```
No reference images needed: create the frame from this description alone. Macro shot, 100mm macro lens, very shallow depth of field, a slow-motion feel. A dense field of thousands of tiny grey dots drifting on a dark navy-teal background; among them a scattering of seventy dots glow bright red, and the number "70" sits large and clean in white at the center. No people. Text in the frame, spelled exactly as written, in clean legible capitals: "70". No other text, letters or numbers anywhere in the frame. Stylized clean 3D infographic render with a Pixar-quality CG look: smooth rounded shapes, soft clay-like materials, soft global illumination, a restrained palette of deep navy, warm gold and signal red on a dark navy-teal gradient background; abstract and sober, no gore, no realistic organ surface, no people, no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, characters, real photographs, photographic organs, gore, blood, flat 2D cartoon, anime, plastic toy look, bright oversaturated colors, HDR halos, watermark, made-up brand names, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «70»

**Notas:** Infografía CG. Un solo texto: «70». No hace falta contar los puntos rojos: el número lo da el rótulo.

#### SC05-40 · Toma 40 · Primer plano · 4 s

**Locución:** «Tomás no fuma, pero respira ese humo.»  
**Personajes:** Tomás, Sergio (secundario)  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); G3 Sergio: turnaround (hoja A) (a la izquierda del cuadro, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly handheld feel, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Sergio, 47, stocky and robust with a big nose, heavy black eyebrows and five-o'clock shadow. Tomás coughs softly with his hand over his mouth and a slightly teary, uncomfortable look; on the left edge of the frame, out of focus, Sergio, cigarette between his fingers, laughs and waves his hand to play it down, a thin haze of smoke hanging in the air between them. Tomás is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand lie together in plain view on the dashboard; no helmet on the head inside the cab. Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform worn identically by Tomás and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Tomás tose bajito. Sergio le resta importancia con una risa: es humor, no maldad.

#### SC05-41 · Toma 41 · Plano medio · 4 s

**Locución:** «Se llama fumador pasivo: indirectamente, fuma.»  
**Personajes:** Gabriela, Sergio (secundario)  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G3 Sergio: turnaround (hoja A) (adentro, visto por la ventanilla); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, exterior view from outside the pickup at the driver's window, slightly low eye level, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Sergio, 47, stocky and robust with a big nose, heavy black eyebrows and five-o'clock shadow. Gabriela stands outside the same plain white double-cab pickup parked on the gravel track and knocks on the window glass with her knuckles, signaling Sergio with a calm friendly gesture; through the half-open window Sergio is seen half-length with a cigarette, a haze of smoke leaking out through the gap. Gabriela wears, all correct and fully visible: a white vented hard hat seated level, brim forward; yellow clip-on earmuffs raised on the helmet sides; clear wraparound safety glasses with side shields on the nose bridge; yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs on both hands with the cuffs overlapping the coverall sleeves, five clear fingers each; an orange personal multi-gas detector clipped on the chest; brown leather steel-toe safety boots, laced. Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform worn identically by Gabriela and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet. Environment: the exterior of the same plain white double-cab pickup parked on the gravel track in the Patagonian steppe, seen from outside (attached plate P14 as the reference for the vehicle, its color and the cold morning light; the exterior view itself is new). Cold clear morning light from the left, a low warm sun, long shadows on the gravel, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
missing helmet, crooked or floating helmet, no safety glasses, bare hands near equipment, plain black gloves instead of the specified gloves, missing boots, helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** [A CONFIRMAR] Es un plano exterior: la plate P14 es interior. Adjuntarla igual para el color y la forma de la camioneta, y avisar que el exterior es nuevo.

#### SC05-42 · Toma 42 · Plano detalle · 4 s

**Locución:** «En bebés y niños: muerte súbita, infecciones y asma.»  
**Personajes:** — (sin personajes)  
**Lugar:** Sin plate · infografía CG

**Referencias a adjuntar:** Sin plate (infografía CG)

**Prompt:**

```
No reference images needed: create the frame from this description alone. Macro shot, 100mm macro lens, shallow depth of field. A clean flat panel on a dark navy-teal background with three glowing rounded icons in a row: a baby crib, an ear and an inhaler; across the top, the words "FUMADOR PASIVO" in bold white capitals. No people, no faces. Text in the frame, spelled exactly as written, in clean legible capitals: "FUMADOR PASIVO". No other text, letters or numbers anywhere in the frame. Stylized clean 3D infographic render with a Pixar-quality CG look: smooth rounded shapes, soft clay-like materials, soft global illumination, a restrained palette of deep navy, warm gold and signal red on a dark navy-teal gradient background; abstract and sober, no gore, no realistic organ surface, no people, no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, characters, real photographs, photographic organs, gore, blood, flat 2D cartoon, anime, plastic toy look, bright oversaturated colors, HDR halos, watermark, made-up brand names, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «FUMADOR PASIVO»

**Notas:** Infografía CG. Un solo texto: «FUMADOR PASIVO». Sin rostros ni bebés reales.

#### SC05-43 · Toma 43 · Plano medio · 3 s

**Locución:** «En adultos: enfermedades cardíacas, ACV y cáncer de pulmón.»  
**Personajes:** Gabriela, Tomás  
**Lugar:** P5 Rincón de seguridad del container

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P5

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium two-shot, 35mm lens, side-on view, shallow depth of field. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Gabriela and Tomás stand in front of the wall board where three icons light up in a row: a red heart, a brain with a lightning bolt and a grey lung. Tomás looks at them with a serious, sober expression. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Gabriela and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the safety corner of a container office (attached plate P5), unchanged. Soft daylight from the sliding window mixed with cool fluorescent tube light. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Íconos planos sin texto: corazón, cerebro con rayo y pulmón gris.

#### SC05-44 · Toma 44 · Primer plano · 5 s

**Locución:** «Fumar causa alrededor del 80% de las muertes por cáncer de pulmón.»  
**Personajes:** Sergio  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** G3 Sergio: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, locked off, shallow depth of field. Sergio, 47, stocky, robust and a little pot-bellied with a strong neck and heavy forearms; olive skin, a big nose, heavy black eyebrows, black hair combed to the side, five-o'clock shadow, deep laugh lines, a frank, warm, easy grin; the coverall fits snugly over his belly. Sergio, serious and no longer laughing, stubs out his cigarette in the open metal ashtray of the center console, the last thread of smoke curling up; he looks down at it with a thoughtful, decided expression. Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Sergio decide: sin risa, mirada baja. Es el giro del módulo.

### SC06 · Errores frecuentes y cierre

#### SC06-45 · Toma 45 · Plano medio · 4 s

**Locución:** «Error: esperar a que se pase. Correcto: consultar ya.»  
**Personajes:** Tomás, Gabriela (secundario)  
**Lugar:** P5 Rincón de seguridad del container + P13 Consultorio del campamento

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (solo en la mitad derecha); S1 uniforme + S2 EPP (si las tenés); Plate P5; Plate P13

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plates as the environment, unchanged. Medium shot, 35mm lens, vertical split-screen composition with a thin clean dividing line, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Gabriela, 31, medium height and slim, dark hair in a low bun. The same framing and the same posture of Tomás in both halves. Left half, the safety corner: Tomás stands with his arms crossed, looking at his wristwatch with an impatient expression, a red cross icon in the corner and the word "INCORRECTO". Right half, the camp medical room: Tomás walks in through the door beside Gabriela, who holds the door with a calm gesture, a green check icon in the corner and the word "CORRECTO". Tomás is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Gabriela is indoors: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced (when the feet are in frame); her white vented hard hat with the yellow clip-on earmuffs clipped on it and her yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs rest together in plain view within reach, on the steel desk or hanging on the wall hook; no helmet on the head indoors. Clear uniform worn identically by Tomás and Gabriela: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut. Environment: left half the safety corner of a container office (attached plate P5), unchanged; right half the camp medical room (attached plate P13), unchanged. Left half: Soft daylight from the sliding window mixed with cool fluorescent tube light. Right half: Soft neutral tube light with cool daylight from the window. Text in the frame, spelled exactly as written, in clean legible capitals: "INCORRECTO", "CORRECTO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misaligned or mismatched halves, different framing between halves, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «INCORRECTO» / «CORRECTO»

**Notas:** Adjuntar P5 (mitad izquierda) y P13 (mitad derecha). Dos rótulos. El consultorio va calmo, no es un castigo.

#### SC06-46 · Toma 46 · Plano detalle · 4 s

**Locución:** «Error: compartir la máquina de afeitar. Correcto: usar la tuya.»  
**Personajes:** — (sin personajes)  
**Lugar:** P16 Escritorio visto desde arriba

**Referencias a adjuntar:** Plate P16

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Top-down macro split-screen, 100mm macro lens, vertical dividing line, shallow depth of field. The same top-down framing on the desk in both halves, hands only. Left half: two hands in navy coverall cuffs with silver tape bands pass a plain disposable razor to each other, a red cross icon in the corner and the word "INCORRECTO". Right half: a single hand holds its own plain razor in a clean wrapper, a green check icon in the corner and the word "CORRECTO". Environment: the empty top of the steel desk seen from above (attached plate P16), unchanged. A single soft rectangle of daylight falling across the desk from the left edge, gentle shadows. Text in the frame, spelled exactly as written, in clean legible capitals: "INCORRECTO", "CORRECTO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
faces, made-up brand names, real brand packaging, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, extra or missing fingers, deformed hands, misaligned or mismatched halves, different framing between halves, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «INCORRECTO» / «CORRECTO»

**Notas:** Manos anónimas (puño azul marino, banda plateada), sin cara. Máquina de afeitar lisa, sin marca.

#### SC06-47 · Toma 47 · Plano medio · 4 s

**Locución:** «Error: «es solo humo». Correcto: no exponer a otros.»  
**Personajes:** Sergio, Tomás  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** G3 Sergio: turnaround (hoja A); G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P14

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, vertical split-screen composition with a thin clean dividing line, from between the front seats, shallow depth of field. Sergio, 47, stocky, robust and a little pot-bellied with a strong neck and heavy forearms; olive skin, a big nose, heavy black eyebrows, black hair combed to the side, five-o'clock shadow, deep laugh lines, a frank, warm, easy grin; the coverall fits snugly over his belly. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. The same framing in both halves of the pickup cab. Left half: Sergio smokes at the wheel while Tomás beside him coughs into his hand, a red cross icon in the corner and the word "INCORRECTO". Right half: Sergio stubs out the cigarette and lowers his window, Tomás breathes easy with a relieved smile, a green check icon in the corner and the word "CORRECTO". Sergio is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his white vented hard hat with the black clip-on earmuffs clipped on it and his long red-cuffed black-grip chemical gauntlet gloves lie together in plain view on the dashboard; no helmet on the head inside the cab. Tomás is seated in the pickup cab: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots (when the feet are in frame); his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand lie together in plain view on the dashboard; no helmet on the head inside the cab. Clear uniform worn identically by Sergio and Tomás: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. Text in the frame, spelled exactly as written, in clean legible capitals: "INCORRECTO", "CORRECTO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, tall and thin, slim body, clean-shaven face, cigarette brand names, branded cigarette pack, a glamorous or cool-looking smoking pose, a lit cigarette in the hands of anyone but Sergio, misaligned or mismatched halves, different framing between halves, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «INCORRECTO» / «CORRECTO»

**Notas:** Cigarrillo solo en la mitad izquierda. Dos rótulos. Sergio sigue siendo cálido: aprende, no es el villano.

#### SC06-48 · Toma 48 · Primer plano · 4 s

**Locución:** «Error: «puedo parar cuando quiero». Correcto: el autocontrol se deteriora.»  
**Personajes:** — (sin personajes)  
**Lugar:** P14 Cabina de camioneta (interior)

**Referencias a adjuntar:** Plate P14

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Close-up, 85mm lens, vertical split-screen composition with a thin clean dividing line, shallow depth of field. The same framing on the steering wheel in both halves, hands only, anonymous: left half, an anonymous driver's brown hands let go of the wheel, a red cross icon in the corner; right half, both hands grip the wheel firmly, a green check icon in the corner. Navy coverall cuffs with silver tape bands, no faces. Environment: the cab of a plain white double-cab pickup parked on the gravel track (attached plate P14), unchanged. Cold clear morning light from the left, a low warm sun, a soft haze on the glass. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
faces, made-up brand names, real brand packaging, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, extra or missing fingers, deformed hands, misaligned or mismatched halves, different framing between halves, graphic or gory medical imagery, real blood, open wounds, nudity, explicit sexual content, real drug paraphernalia, powders, pills in baggies, needles piercing skin, mockery or stigma of any person, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Manos anónimas, sin texto (solo cruz roja y tilde verde). El conductor no es ninguno del cast.

#### SC06-49 · Toma 49 · Plano general · 4 s

**Locución:** «Consultá a tiempo, no compartas y cuidá el aire de todos.»  
**Personajes:** Gabriela, Tomás, Aníbal, Sergio  
**Lugar:** P8 Explanada de ripio del campamento, atardecer

**Referencias a adjuntar:** FO1 Gabriela: turnaround (hoja A); G2 Tomás: turnaround (hoja A); G1 Aníbal: turnaround (hoja A); G3 Sergio: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P8

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Wide shot, 24mm lens, locked off, slightly low angle toward the sunset, deep focus. Gabriela, 31, medium height and slim; olive-tan skin, heavy dark eyebrows, dark brown eyes, dark hair pulled into a low bun with loose strands, a warm closed-lip half-smile; an ordinary, unglamorous face. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Sergio, 47, stocky, robust and a little pot-bellied with a strong neck and heavy forearms; olive skin, a big nose, heavy black eyebrows, black hair combed to the side, five-o'clock shadow, deep laugh lines, a frank, warm, easy grin; the coverall fits snugly over his belly. Gabriela, Tomás, Aníbal and Sergio stand in a loose row on the gravel esplanade, each holding their helmet in the hand at the side, facing three upright white panels on simple steel stands with large bold navy labels: "CONSULTÁ", "NO COMPARTAS", "SIN HUMO AJENO". All four look at the panels with calm determined faces. Gabriela is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her white vented hard hat is held in the hand at her side in plain view and the yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Tomás is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his cobalt-blue vented hard hat is held in the hand at his side in plain view and the yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Aníbal is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his white vented hard hat is held in the hand at his side in plain view and the yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Sergio is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his white vented hard hat is held in the hand at his side in plain view and the long red-cuffed black-grip chemical gauntlet gloves are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Clear uniform worn identically by Gabriela, Tomás, Aníbal and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet. Environment: the gravel esplanade in front of a white modular trailer at golden hour (attached plate P8), unchanged. Low golden-hour sun with a warm rim light, long shadows across the gravel, a soft cool fill from the sky. Text in the frame, spelled exactly as written, in clean legible capitals: "CONSULTÁ", "NO COMPARTAS", "SIN HUMO AJENO". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, tall and thin, slim body, clean-shaven face, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «CONSULTÁ» / «NO COMPARTAS» / «SIN HUMO AJENO»

**Notas:** Cuatro personajes: es el plano de equipo. Los paneles son nuevos (la plate P8 no los trae). Revisar acentos en «CONSULTÁ».

#### SC06-50 · Toma 50 · Plano medio · 4 s

**Locución:** «Lo invisible también se detecta.»  
**Personajes:** Aníbal, Tomás, Gabriela (secundario), Sergio (secundario)  
**Lugar:** P8 Explanada de ripio del campamento, atardecer

**Referencias a adjuntar:** G1 Aníbal: turnaround (hoja A); G2 Tomás: turnaround (hoja A); FO1 Gabriela: turnaround (hoja A) (detrás, desenfocada); G3 Sergio: turnaround (hoja A) (detrás, desenfocado); S1 uniforme + S2 EPP (si las tenés); Plate P8

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Medium shot, 35mm lens, shallow depth of field. Aníbal, 54, heavy-set and barrel-chested with a large round belly, broad sloping shoulders, thick neck and a soft double chin; weathered brown skin with a few moles and sun spots on the cheeks and deep smile lines, short grey-and-black hair at the temples, a completely clean-shaven face with no moustache, beard or stubble, kind brown eyes, a gentle closed-lip smile; the coverall fits snugly over his belly without gaping. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Gabriela, 31, medium height and slim, dark hair in a low bun. Secondary figure, only as described in the action, with the identity of the attached sheet and in the same coverall: Sergio, 47, stocky and robust with a big nose, heavy black eyebrows and five-o'clock shadow. Aníbal clips an orange personal multi-gas detector onto Tomás's chest and adjusts its strap with his gloved hands; the two smile at each other, Aníbal with real warmth and Tomás proud. Behind them, softly out of focus, Gabriela and Sergio watch with approving smiles. Aníbal is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his white vented hard hat is held in the hand at his side in plain view and the yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Tomás is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, no detector on the chest yet (it is the one being clipped on in this frame), brown leather steel-toe safety boots, laced; his cobalt-blue vented hard hat is held in the hand at his side in plain view and the yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Gabriela is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; her white vented hard hat is held in the hand at her side in plain view and the yellow-gold leather impact gloves with orange rubber pads and long grey-paneled cuffs are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Sergio is on the camp esplanade during a break: the coverall closed to the collar, clear wraparound safety glasses with side shields on the nose bridge, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots, laced; his white vented hard hat is held in the hand at his side in plain view and the long red-cuffed black-grip chemical gauntlet gloves are tucked folded in a thigh pocket with the cuffs showing; no helmet on the head. Clear uniform worn identically by Aníbal, Tomás, Gabriela and Sergio: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve. Wear: Aníbal: light realistic work wear and dust on thighs, knees and cuffs, the tape slightly dusty; Tomás: a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him; Gabriela: light realistic work wear on the cuffs and knees, the tape slightly dusty, practical relaxed women's cut; Sergio: worn, slightly faded coverall at the knees and cuffs, the tape slightly dusty, with thin red trim bands at the forearm cuffs as on the character sheet. Environment: the gravel esplanade in front of a white modular trailer at golden hour (attached plate P8), unchanged. Low golden-hour sun with a warm rim light, long shadows across the gravel, a soft cool fill from the sky. No readable text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any moustache, beard or stubble on Aníbal, tall and thin, slim body, clean-shaven face, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** ninguno

**Notas:** Es el mensaje central: «lo invisible también se detecta». El detector de Tomás se está enganchando en este cuadro (no ponerlo ya colocado).

#### SC06-51 · Toma 51 · Primer plano · 3 s

**Locución:** «Cuidate. Alguien te espera.»  
**Personajes:** Tomás  
**Lugar:** P9B Cabina de descanso de mañana

**Referencias a adjuntar:** G2 Tomás: turnaround (hoja A); S1 uniforme + S2 EPP (si las tenés); Plate P9B

**Prompt:**

```
Use the attached references for exact character identity, clothing and style; keep the faces, body proportions and uniform identical to the character sheets, and use the attached location plate as the environment, unchanged. Close-up, 85mm lens, slightly handheld feel, shallow depth of field. Tomás, 20, lean and a little lanky with narrow shoulders; brown skin, slightly prominent ears, a very short skin-fade haircut with black hair closely trimmed at the sides and nape, thin patchy moustache fuzz, small acne scars on the cheeks, wide-set dark brown eyes, an eager, slightly nervous, a bit crooked smile. Tomás sits on the edge of the narrow bed in the morning light, thumb on his phone as he sends a message; on the phone screen the family chat shows a new outgoing bubble reading "ESTOY BIEN", and a tender relieved smile spreads across his face. The cobalt-blue hard hat rests on the bed beside him. Tomás is in the camp cabin in the morning, dressed for the shift: the coverall closed to the collar, an orange personal multi-gas detector clipped on the chest, brown leather steel-toe safety boots on, the clear wraparound safety glasses with side shields on the nose bridge hanging on a retainer cord around the neck; his cobalt-blue vented hard hat with the yellow clip-on earmuffs clipped on it and his yellow work gloves with a bright yellow-green rubber impact pad on the back of the hand rest on the bed beside him in plain view; no helmet on the head indoors. Clear uniform: dark navy-blue long-sleeve work coverall in matte cotton-blend twill, closed up to the collar, zippered chest patch pockets and thigh cargo pockets, with silver-grey retro-reflective tape 5 cm wide: a vertical band on each shoulder running from the collar down onto the chest, two horizontal bands across the lower chest (one on each side of the front closure), one band around each forearm and one around each lower leg, all fully visible and symmetrical; the left chest exactly as on the character sheet, with no lettering or markings, and a small Argentine flag patch (light blue, white, light blue with a small golden sun) on the upper left sleeve; a brand-new clean coverall with almost no wear and bright crisp tape, a little large on him. Environment: the camp sleeping cabin in the early morning (attached plate P9B), unchanged. Soft cool morning light through the blind with a warm rim on the white sheets. Text in the frame, spelled exactly as written, in clean legible capitals: "ESTOY BIEN". No other text, letters or numbers anywhere in the frame. Stylized Pixar-style 3D animated characters with soft-clay skin, realistic adult human body proportions (normal head size, about seven and a half heads tall, natural shoulders, arms, hands and legs, never chibi or caricature) and expressive eyes of natural size, honest and unglamorous, placed in a PHOTOREALISTIC real-world environment as if CGI characters were filmed on location; shallow depth of field, natural film-grade color, the 3D characters clearly stylized while the world stays photographic. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
helmet worn on the head indoors, no safety glasses, missing reflective tape, uneven or partial reflective tape, cobalt-blue or light-blue coverall, black or grey coverall, unzipped coverall, sleeves rolled up, extra or missing fingers, deformed hands, made-up brand names, real brand packaging, additional people not requested, realistic photographic human face (must stay stylized 3D), flat 2D cartoon, anime, plastic toy look, oversized head, big-head caricature, exaggerated or chibi body proportions, stubby limbs, giant hands, blonde or light-brown hair, blue or green eyes, pale pink Nordic or Germanic skin, model-like handsome face, glamorous or pretty face, airbrushed skin, perfect white teeth, beauty-filter look, oversaturated colors, HDR halos, watermark, any smoking or lit cigarette, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «ESTOY BIEN»

**Notas:** Eco de la toma 4: misma cabina y mismo gesto, ahora de mañana y en vez de recibir, él manda el mensaje. Un solo texto.

#### SC06-52 · Toma 52 · Plano general · 3 s

**Locución:** «Volvé sano a casa.»  
**Personajes:** — (sin personajes)  
**Lugar:** P1 Yacimiento al amanecer, vista de drone

**Referencias a adjuntar:** Plate P1

**Prompt:**

```
Use the attached location plate as the environment, unchanged: keep the architecture, materials and layout identical. Wide aerial drone shot, 24mm lens, high angle, deep focus, the camera rising. The Patagonian oil-field wellsite seen from the rising drone with the sun now well above the horizon and the sky opening in clear pink-orange and blue; across the open sky above the horizon, large clean white capitals read "VOLVÉ SANO A CASA". No people. Environment: the Patagonian oil-field wellsite at dawn seen from a drone (attached plate P1), unchanged. Warm morning light with the sun well above the horizon, long soft shadows across the gravel, a clear pink-orange and blue sky opening above. Text in the frame, spelled exactly as written, in clean legible capitals: "VOLVÉ SANO A CASA". No other text, letters or numbers anywhere in the frame. Photorealistic real-world look with soft cinematic color grading and gentle Pixar-quality polish on the lighting only; deep focus; no characters in the frame. Frozen first frame of a shot, sharp and clean. 16:9 aspect ratio, 1920x1080 composition.
```

**Negativo:**

```
people, faces, hands, made-up brand names, real brand packaging, garbled or misspelled text, flat 2D cartoon, anime, plastic toy look, oversaturated colors, HDR halos, watermark, misspelled text, wrong or swapped digits, missing accents, extra words, duplicated words, mirrored or melted letters, unreadable smeared labels, any text not listed in the prompt
```

**Texto dentro del frame:** «VOLVÉ SANO A CASA»

**Notas:** Cierre del curso. Un solo texto: «VOLVÉ SANO A CASA». [A CONFIRMAR] Variante opcional con los cuatro personajes muy chicos al pie de la plataforma.

## 7. Checklist de verificación por frame

- [ ] Cara, contextura y color de piel coinciden con la hoja del personaje (Aníbal sin bigote ni barba).
- [ ] Overol azul marino con cinta reflectiva completa y simétrica; bandera argentina en la manga izquierda; pecho izquierdo liso.
- [ ] EPP según el modo de la toma (campo, oficina, cabina, campamento, dormir o descanso).
- [ ] Cinco dedos por mano, guantes del color correcto.
- [ ] El lugar es la plate indicada, sin cambios de arquitectura.
- [ ] Todo texto y número está escrito exactamente como en la sección 8, con acentos.
- [ ] No hay marcas reales ni logos en cigarrillos, camioneta, alcoholímetro, ampollas ni envoltorios.
- [ ] El cigarrillo aparece solo en las tomas 37, 38, 40, 41, 44 y 47, y solo en manos de Sergio.
- [ ] No hay sangre real, heridas, desnudos, escenas de consumo ni sustancias a la vista.
- [ ] Las siluetas de riesgo no tienen rostro; ningún personaje del cast se ve como adicto o infectado.
- [ ] En las pantallas divididas (45 a 48) las dos mitades comparten encuadre y los íconos (cruz roja y tilde verde) están en su lugar.
- [ ] Estilo: personajes 3D estilizados, fondo fotorrealista; infografías CG sobrias, sin gore.

## 8. Textos para revisar, toma por toma

| Toma | Texto exacto |
|---|---|
| 4 | «CUIDATE, HIJO» |
| 5 | «ITS» / «DROGAS Y ALCOHOL» / «TABACO» |
| 6 | «ITS» / «VAGINAL» / «ORAL» / «ANAL» |
| 7 | «SÍFILIS» / «GONORREA» / «CLAMIDIAS» / «HERPES SIMPLE» / «HEPATITIS B» / «HPV» / «HIV» |
| 9 | «NO COMPARTIR» |
| 10 | «A» / «B» / «C» / «D» / «E» / «G» |
| 12 | «HEPATITIS B» / «SIN VACUNA» / «C» / «D» |
| 13 | «ICTERICIA» |
| 14 | «3 A 90 DÍAS» / «4 A 10 SEMANAS» / «3 A 15 AÑOS» |
| 16 | «+100» |
| 17 | «TIPOS 16 Y 18» |
| 20 | «ANTES» / «DESPUÉS» |
| 21 | «CONSULTAR» |
| 22 | «DROGAS Y ALCOHOL» |
| 23 | «CÓMO ACTÚAN» / «CONSECUENCIAS» / «POLÍTICA» |
| 28 | «ABSTINENCIA» |
| 31 | «HEPATITIS B» / «HEPATITIS C» / «HIV» |
| 34 | «ESTEATOSIS» / «CIRROSIS» / «CÁNCER» |
| 35 | «0.00» |
| 36 | «COCAÍNA» / «MARIHUANA» / «OPIÁCEOS» / «BZP» / «ANFETAMINA» / «METANFETAMINA» |
| 38 | «+7000» |
| 39 | «70» |
| 42 | «FUMADOR PASIVO» |
| 45 | «INCORRECTO» / «CORRECTO» |
| 46 | «INCORRECTO» / «CORRECTO» |
| 47 | «INCORRECTO» / «CORRECTO» |
| 49 | «CONSULTÁ» / «NO COMPARTAS» / «SIN HUMO AJENO» |
| 51 | «ESTOY BIEN» |
| 52 | «VOLVÉ SANO A CASA» |

Tomas con más riesgo de letras deformadas: 5, 7 (siete rótulos), 23, 34, 36 (seis rótulos, el más largo es «METANFETAMINA») y 49. Si el modelo falla, regenerar solo esa toma.

## 9. Preguntas abiertas

1. ¿Confirmás que la hoja de Gabriela es la del rodete bajo con casco blanco y auriculares amarillos, y la de Sergio la del pelo negro peinado al costado con cintas rojas en los antebrazos?
2. ¿Clear prefiere que Sergio lleve casco blanco con auriculares negros y guantes largos de puño rojo, o querés que se muestre solo con la ropa de las hojas aprobadas?
3. ¿HSE aprueba mostrar el casco y los guantes a la vista y no puestos en el rincón, la cabina y el campamento?
4. ¿Querés el cierre (toma 52) sin personajes, o con los cuatro muy chicos al pie de la plataforma?
5. ¿Armamos el JSON de prompts para el hub de producción, como se hizo con SECUTEC?
