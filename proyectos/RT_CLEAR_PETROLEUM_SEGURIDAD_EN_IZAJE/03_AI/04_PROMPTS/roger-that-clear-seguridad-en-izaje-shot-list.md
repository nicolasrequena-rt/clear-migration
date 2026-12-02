# Seguridad en Izaje · Shot list

**Roger That × Clear Petroleum · Salud Ocupacional · Operaciones de izaje**  
**Tomas:** 35 · **Duración:** 2:20 · **Plates:** 2 códigos (P24 para el curso y P24B cálida; imágenes pendientes de localizar/generar) · **Versión:** 1.0  
**Basado en:** `roger-that-clear-seguridad-en-izaje-script.md` (35 tomas)  
**Alcance:** shot list, mapa de plates y guía de texto. Los prompts de frame, video, voz y música pertenecen a pasos posteriores.

## 1. Orden de trabajo

1. Confirmar con HSE las preguntas abiertas del guion, especialmente descarte de cables, matriz de colores, límite de viento y EPP.
2. Localizar el archivo de la plate P24 descrita en la biblioteca; si no existe, generar P24 con el prompt del documento de plates. Revisar y aprobar la arquitectura.
3. Generar P24B como variante de luz usando P24 aprobada como referencia.
4. Adjuntar hojas aprobadas de los personajes, plate y referencias de uniforme/EPP cuando se habiliten.
5. Generar los first frames y clips en el paso correspondiente; mantener el texto fuera de las imágenes.

## 2. Reglas de consistencia

- **Estilo:** fondos fotorrealistas con acabado CG sutil; escala, materiales y equipo plausibles; no toon-shading ni caricatura.
- **Continuidad de locación:** P24 conserva una única grúa móvil, sus estabilizadores y placas, el cuadrante delimitado y el terreno. La carga no pasa sobre personas ni vehículos. P24B conserva la misma arquitectura y cambia solo la luz.
- **Personajes:** Beatriz (FG4), José (G5), Silvana (FG1) y Tomás (G2). Máximo tres interactúan por toma; Tomás puede figurar pequeño detrás de la demarcación.
- **Vestuario:** usar las hojas aprobadas. No se localizaron S1 y S2 como documentos separados; las hojas de personaje muestran uniforme y parte del EPP. El conjunto definitivo queda sujeto a validación HSE.
- **EPP:** no introducir elementos que el documento no confirme como obligatorios. Cascos y alta visibilidad aparecen en las hojas, pero validar el resto por rol antes de generar.
- **Equipo:** grúa, carga y accesorios genéricos sin logotipos ni letras; no mostrar placas o instrumentos con números legibles. Los datos del material van en posproducción.
- **Tomas CG:** 07, 08, 15 y 21 no usan plate; gráficos sobrios, sin marcas, personas ni datos adicionales.
- **Movimiento:** cámara lenta y deliberada; pantalla dividida en 29 y 33 se genera como una sola imagen. Nunca representar una carga pasando sobre personas.

## 3. Referencias a tener a mano

| Referencia | Qué es | Se adjunta en tomas |
|---|---|---|
| Beatriz · FG4 | Hoja aprobada de personaje | 03, 05–06, 09, 22–25, 26–32, 34–35 |
| José · G5 | Hoja aprobada de personaje | 02, 05–06, 09, 13, 20, 22, 25, 34–35 |
| Silvana · FG1 | Hoja aprobada de personaje | 02, 06, 09, 22, 26–27, 30, 32, 34–35 |
| Tomás · G2 | Hoja aprobada de personaje | 02, 06, 30–31, 33, 35 |
| S1 / S2 | Uniforme y EPP por separado; no se hallaron assets con esos nombres | **[A CONFIRMAR · Producción / HSE]**; usar las hojas existentes como referencia provisional |
| P24 | Zona de izaje con grúa móvil según la biblioteca; PNG no localizado | 01–06, 09–14, 16–20, 22–34 |
| P24B | Variante cálida de P24 para cierre; generar con P24 como referencia | 35 |
| Infografía CG | Gráficos de capacidad, descarte y viento | 07, 08, 15, 21 |

Los códigos de hojas siguen el skill CLEAR Paso 2. Los PNG disponibles en `02_CHARACTER_SHEETS` se llaman `Beatriz.png`, `Jose.png`, `Silvana.png` y `Tomas.png`; el inventario contiene además copias con esos nombres en `04_GENERAL_ASSETS/Personajes`.

## 4. Mapa de plates

| Código | Lugar | Tomas | Estado |
|---|---|---:|---|
| P24 | Zona de izaje con grúa móvil, mañana | 01–06, 09–14, 16–20, 22–34 | Código descrito en `biblioteca-plates.md`; PNG no localizado en el inventario consultado. Generar/reponer a partir del prompt del paso 3 o pedir la ubicación del original. |
| P24B | Misma zona de izaje, atardecer cálido | 35 | Variante de P24; generar con la plate aprobada como referencia. |
| Sin plate | Infografía CG | 07, 08, 15, 21 | La escena se compone con fondo gráfico neutro. |

## 5. Shot list

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---:|---:|---|---|---|---|---|---|---|
| SC00-001 | 01 | 4 | Plano general · 24mm | Empuje lento | «Una carga suspendida no admite improvisación.» | P24 Zona de izaje | — | Plate P24 | «ALTO RIESGO» |
| SC00-002 | 02 | 4 | Plano medio · 35mm | Fijo | «Peso, fuerza y coordinación entran en juego a la vez.» | P24 Zona de izaje | José, Silvana, Tomás | G5 José; FG1 Silvana; G2 Tomás; P24 | — |
| SC00-003 | 03 | 4 | Primer plano · 85mm | Empuje lento | «Beatriz espera una señal clara antes de mover la grúa.» | P24 Zona de izaje | Beatriz | FG4 Beatriz; P24 | — |
| SC00-004 | 04 | 4 | Plano detalle · 100mm macro | Macro casi estático | «La primera decisión ocurre antes del primer movimiento.» | P24 Zona de izaje | — | P24 | — |
| SC01-005 | 05 | 4 | Plano medio · 35mm | Fijo | «El plan ordena equipo, sujeción, peso y comunicación.» | P24 Zona de izaje | José, Beatriz | G5 José; FG4 Beatriz; P24 | «PLAN DE IZAJE» |
| SC01-006 | 06 | 4 | Plano medio · 50mm | Travelling lateral suave | «Supervisor, operador y señalero deben estar calificados y entrenados.» | P24 Zona de izaje | José, Beatriz, Silvana; Tomás al fondo | G5 José; FG4 Beatriz; FG1 Silvana; P24 | «SUPERVISOR» · «OPERADOR» · «SEÑALERO» |
| SC01-007 | 07 | 4 | Primer plano · 85mm | Rack focus | «Conocé la capacidad bruta y neta del equipo.» | Sin plate (infografía CG) | — | Gráfica CG | «BRUTA» · «NETA» |
| SC01-008 | 08 | 4 | Primer plano · 85mm | Fijo | «Por encima del ochenta por ciento, el izaje es crítico.» | Sin plate (infografía CG) | — | Gráfica CG | «> 80 % · IZAJE CRÍTICO» |
| SC01-009 | 09 | 4 | Plano general · 24mm | Fijo | «Beatriz, José y Silvana confirman quién hace cada tarea.» | P24 Zona de izaje | Beatriz, José, Silvana | FG4 Beatriz; G5 José; FG1 Silvana; P24 | — |
| SC02-010 | 10 | 4 | Plano medio · 35mm | Fijo | «Un ente acreditado por OAA inspecciona el equipo anualmente.» | P24 Zona de izaje | Anónimo (solo manos) | P24 | «ANUAL · ENTE ACREDITADO» |
| SC02-011 | 11 | 4 | Plano medio · 50mm | Travelling lateral suave | «Personal competente inspecciona el equipo cada semestre.» | P24 Zona de izaje | Anónimo (solo manos) | P24 | «CADA 6 MESES» |
| SC02-012 | 12 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Vos revisás visualmente cada elemento antes de usarlo.» | P24 Zona de izaje | Anónimo (solo manos) | P24 | «ANTES DE CADA USO» |
| SC02-013 | 13 | 4 | Plano medio · 35mm | Fijo | «El control periódico sigue el procedimiento: máximo cada seis meses.» | P24 Zona de izaje | José | G5 José; P24 | «RO-103» · «MÁXIMO 6 MESES» |
| SC02-014 | 14 | 4 | Primer plano · 85mm | Rack focus | «Revisá con atención cables, acoples y terminaciones.» | P24 Zona de izaje | Anónimo (solo manos) | P24 | «ACOPLES» · «TERMINACIONES» |
| SC02-015 | 15 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Identificación incompleta, deformación o daño requieren aplicar el descarte.» | Sin plate (infografía CG) | — | Gráfica CG | «IDENTIFICACIÓN» · «DEFORMACIÓN» · «DAÑO» |
| SC03-016 | 16 | 4 | Primer plano · 85mm | Macro casi estático | «Eslingas, estrobos y cables conectan la carga con el equipo.» | P24 Zona de izaje | — | P24 | — |
| SC03-017 | 17 | 4 | Plano medio · 35mm | Fijo | «El gancho conecta la maquinaria con la carga.» | P24 Zona de izaje | — | P24 | — |
| SC03-018 | 18 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Grilletes y cáncamos permiten conectar los elementos de sujeción.» | P24 Zona de izaje | — | P24 | — |
| SC03-019 | 19 | 4 | Primer plano · 85mm | Rack focus | «Tensores, guardacabos y grampas cumplen funciones diferentes.» | P24 Zona de izaje | — | P24 | — |
| SC04-020 | 20 | 4 | Plano general · 24mm | Fijo | «José confirma plan, análisis de riesgos y permisos que correspondan.» | P24 Zona de izaje | José, Beatriz | G5 José; FG4 Beatriz; P24 | «RO-75» · «ATS» · «PLAN DE IZAJE» |
| SC04-021 | 21 | 4 | Primer plano · 85mm | Fijo | «No superes 40 km/h de viento; medilo con anemómetro calibrado.» | Sin plate (infografía CG) | — | Gráfica CG | «≤ 40 KM/H» · «ANEMÓMETRO CALIBRADO» |
| SC04-022 | 22 | 4 | Plano medio · 35mm | Fijo | «Revisen el terreno, el equipo y los accesorios antes de empezar.» | P24 Zona de izaje | Beatriz, Silvana, José | FG4 Beatriz; FG1 Silvana; G5 José; P24 | — |
| SC04-023 | 23 | 4 | Primer plano · 85mm | Empuje lento | «Extendé los estabilizadores por completo y colocá sus placas.» | P24 Zona de izaje | — | P24 | «EXTENDIDOS» · «PLACAS DE APOYO» |
| SC04-024 | 24 | 4 | Plano detalle · 100mm macro | Macro casi estático | «Centrás el gancho sobre el centro de gravedad de la carga.» | P24 Zona de izaje | — | P24 | «CENTRO DE GRAVEDAD» |
| SC04-025 | 25 | 4 | Plano general · 24mm | Fijo | «Delimitá el cuadrante y evaluá el entorno y las líneas eléctricas.» | P24 Zona de izaje | — | P24 | «CUADRANTE DE OPERACIÓN» |
| SC04-026 | 26 | 4 | Plano medio · 35mm | Fijo | «Confirmá personal calificado, comunicación y buena iluminación.» | P24 Zona de izaje | Beatriz, Silvana | FG4 Beatriz; FG1 Silvana; P24 | — |
| SC05-027 | 27 | 4 | Primer plano · 85mm | Fijo | «Usá siempre sogas guía para manejar la carga.» | P24 Zona de izaje | Silvana | FG1 Silvana; P24 | «SOGA GUÍA» |
| SC05-028 | 28 | 4 | Plano medio · 50mm | Travelling lateral suave | «Levantá la carga en vertical, nunca en forma transversal.» | P24 Zona de izaje | Beatriz | FG4 Beatriz; P24 | — |
| SC05-029 | 29 | 4 | Primer plano · 85mm | Pantalla dividida, una sola imagen | «No uses la grúa para arrastrar o liberar cargas trabadas.» | P24 Zona de izaje | — | P24 | «NO ARRASTRAR» |
| SC05-030 | 30 | 4 | Primer plano · 85mm | Empuje lento | «La cuadrilla permanece fuera del riesgo y visible al operador.» | P24 Zona de izaje | Beatriz, Silvana; Tomás al fondo | FG4 Beatriz; FG1 Silvana; G2 Tomás; P24 | — |
| SC05-031 | 31 | 4 | Plano general · 24mm | Fijo | «No pases cargas por encima de personas ni vehículos.» | P24 Zona de izaje | Tomás al fondo (fuera del cuadrante) | G2 Tomás; P24 | «TRAYECTORIA LIBRE» |
| SC05-032 | 32 | 4 | Plano medio · 35mm | Fijo | «Nadie debe subir sobre la carga ni colgarse del gancho.» | P24 Zona de izaje | Silvana | FG1 Silvana; P24 | — |
| SC06-033 | 33 | 4 | Primer plano · 85mm | Pantalla dividida, una sola imagen | «Perímetro ocupado: incorrecto. Área despejada: correcto.» | P24 Zona de izaje | Siluetas esquemáticas | P24 | «INCORRECTO» · «CORRECTO» |
| SC06-034 | 34 | 4 | Plano medio · 35mm | Fijo | «Si ves una condición insegura, tenés potestad para detener.» | P24 Zona de izaje | Silvana, Beatriz, José | FG1 Silvana; FG4 Beatriz; G5 José; P24 | «DETENÉ LA TAREA» |
| SC06-035 | 35 | 4 | Plano general · 24mm | Ascenso lento | «Planificar, verificar y comunicar protege a todo el equipo.» | P24B Zona de izaje, atardecer | Beatriz, José, Silvana; Tomás al fondo | FG4 Beatriz; G5 José; FG1 Silvana; G2 Tomás; P24B | «PLANIFICÁ» · «VERIFICÁ» · «COMUNICÁ» |

### Resumen por personaje

| Personaje | Tomas |
|---|---|
| Beatriz | 03, 05–06, 09, 20, 22, 26, 28, 30, 34–35 |
| José | 02, 05–06, 09, 13, 20, 22, 34–35 |
| Silvana | 02, 06, 09, 22, 26–27, 30, 32, 34–35 |
| Tomás | 02, 06, 30–31, 35 |
| Anónimos (solo manos) | 10–12, 14 |

### Distribución de planos

| Tipo | Cantidad | % |
|---|---:|---:|
| Plano general | 6 | 17.1% |
| Plano medio | 12 | 34.3% |
| Primer plano | 12 | 34.3% |
| Plano detalle | 5 | 14.3% |
| **Total** | **35** | **100%** |

## 6. Guía de texto sobre el video

Los frames/plates no llevan texto. Aplicar las siguientes palabras en posproducción sincronizadas con la locución; como máximo tres bloques simultáneos y al menos un segundo en pantalla.

| Toma | Tipo | Texto | Entra con la palabra | Salida |
|---:|---|---|---|---|
| 01 | KEY | ALTO RIESGO | «riesgo» | Antes del corte |
| 05 | BAN | PLAN DE IZAJE | «plan» | Al final de toma |
| 06 | LIST | SUPERVISOR · OPERADOR · SEÑALERO | roles | Antes del corte |
| 07 | KEY | BRUTA · NETA | «bruta / neta» | Al final de toma |
| 08 | NUM | > 80 % · IZAJE CRÍTICO | «ochenta por ciento» | Al final de toma |
| 10 | KEY | ANUAL · ENTE ACREDITADO | «anualmente» | Al final de toma |
| 11 | NUM | CADA 6 MESES | «cada semestre» | Al final de toma |
| 12 | STEP | ANTES DE CADA USO | «antes» | Al final de toma |
| 13 | KEY | RO-103 · MÁXIMO 6 MESES | «máximo» | Al final de toma |
| 14 | LIST | ACOPLES · TERMINACIONES | «acoples» | Al final de toma |
| 15 | LIST | IDENTIFICACIÓN · DEFORMACIÓN · DAÑO | cada concepto | Al final de toma |
| 20 | LIST | RO-75 · ATS · PLAN DE IZAJE | documentos | Al final de toma |
| 21 | NUM | ≤ 40 KM/H · ANEMÓMETRO CALIBRADO | «40» | Al final de toma |
| 23 | STEP | EXTENDIDOS · PLACAS DE APOYO | «extendé / colocá» | Al final de toma |
| 24 | KEY | CENTRO DE GRAVEDAD | «centro» | Al final de toma |
| 25 | KEY | CUADRANTE DE OPERACIÓN | «cuadrante» | Al final de toma |
| 27 | KEY | SOGA GUÍA | «sogas guía» | Al final de toma |
| 29 | ALERT | NO ARRASTRAR | «arrastrar» | Al final de toma |
| 31 | ALERT | TRAYECTORIA LIBRE | «por encima» | Al final de toma |
| 33 | SUB | INCORRECTO · CORRECTO | palabras completas | Al final de toma |
| 34 | ALERT | DETENÉ LA TAREA | «detener» | Al final de toma |
| 35 | END | PLANIFICÁ · VERIFICÁ · COMUNICÁ | palabras completas | Cierre |

## 7. Decisiones a confirmar [A CONFIRMAR]

- **HSE:** validar la ambigüedad de descarte de cables con dobleces de la página 10 antes de generar la toma 15.
- **HSE:** confirmar la lectura de la matriz de colores de la página 11; no representarla en frames ni texto hasta recibir confirmación.
- **HSE:** confirmar límite de viento, EPP por rol y referencias normativas mencionadas en el PDF.
- **Producción:** localizar el PNG P24. Si no existe, generar P24 según el documento de plates; P24B será su variante cálida.
- **Producción:** localizar S1/S2 separados si existen; mientras tanto, adjuntar hojas aprobadas de los personajes.
- **Clear:** confirmar el umbral propuesto de 5/6 de la evaluación final del guion.

## 8. Checklist de verificación

| Control | Resultado |
|---|---|
| Una fila por toma; numeración y locución iguales al guion | **OK** · 35 filas, 01–35 |
| Suma de segundos | **OK** · 35 × 4 = 140 s |
| Planos seguidos | **OK** · máximo dos iguales consecutivos |
| Distribución ±2 tomas | **OK** · general 6, medio 12, primer plano 12, detalle 5 |
| Máximo tres personajes interactuando | **OK** · Tomás queda al fondo cuando aparecen tres roles |
| Plate o sin plate | **OK con pendiente** · P24 no localizado; CG identificado en 07, 08, 15 y 21 |
| Referencias de personajes y plates | **OK con pendiente** · hojas existentes; S1/S2 separados no localizados |
| Movimiento y pantalla dividida | **OK** · cámara lenta; splits 29 y 33 como una imagen |
| Contenido sensible y errores | **OK** · no se muestra carga sobre personas; comparación esquemática |
| Texto y logos | **OK** · palabras del guion, en posproducción; sin marcas en las imágenes |
