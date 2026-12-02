# Antes de tocar · Shot list

**Roger That × Clear Petroleum · Riesgo eléctrico, permiso de trabajo, bloqueo y etiquetado** · Versión 1.0 (27/11)
**Tomas:** 70 · **Duración:** 4:59 · **Plates:** 10 (5 nuevas)
**Basado en:** `03_AI/05_GUION/roger-that-clear-riesgo-electrico-script.md` (v1.0)
**Alcance:** shot list, props, mapa de plates y guía de texto. Los prompts de plates, frames, video, voz y música son los pasos siguientes.

**Inventario:** 21 infografías CG sin personajes · ningún plano con más de 3 personas · 4 pantallas divididas (063 a 066, cada una es una sola imagen) · tomas sensibles: 018 (electrocución), 026 y 027 (fibrilación y muerte), 030 (caída). Todas sin gore.
**Planos:** general 11 · medio 23 · primer plano 20 · detalle 16.

## 1. Orden de trabajo

1. **Plates y hojas:** las 10 plates ya están en `03_AI/00_IMAGENES/Locaciones` y las hojas de Tomás, Norma, José y Beatriz en `00_IMAGENES/Personajes`.
2. **Prompts y detalle de las plates:** `roger-that-clear-riesgo-electrico-location-plates.md`.
3. **Sheets de props (paso 4), antes de cualquier frame:** SHEET_TABLERO, SHEET_BLOQUEO, SHEET_BANCO y SHEET_CG (sección 4).
4. **Tomas maestras (★)**, aprobadas una por una: 001, 002, 059, 042, 051 y las CG 007, 009, 013 y 015.
5. **Resto de los frames** por ancla, adjuntando la maestra. Después los clips desde los frames aprobados.
6. **Texto sobre el video** en posproducción, sincronizado con la locución final.

## 2. Reglas de consistencia

- **Cast cerrado:** Tomás, Norma, José y Beatriz. La hoja manda sobre cualquier texto.
- **EPP según las hojas:** Tomás, casco azul cobalto, orejeras amarillas y guantes amarillos con almohadilla verde lima. Norma, casco blanco, tapones verdes con cordón azul y guantes negros con almohadilla verde lima. José, casco blanco, orejeras amarillas, guantes amarillo y naranja con puño gris, **sin detector**. Beatriz, casco blanco, orejeras negras y detector naranja.
- **Guantes de Norma:** de cuero (su hoja) en 001–050; **dieléctricos** en 051–062; vuelve a los de cuero en 067–070.
- **EPP por lugar:** en exteriores, completo y puesto. En P5, P15 y P16, casco a la vista y no puesto. En la 032 la mano de Tomás va desnuda y lejos de todo cable.
- **Tablero:** cerrado en 001–053; abierto en 054–062 (P18C y P18B); cerrado en 067–070. Desde la 055 el candado y la tarjeta siguen puestos hasta la 062.
- **Nadie toca el tablero sin guantes dieléctricos.** Tomás no lo toca nunca y se queda detrás de Norma o fuera de la señalización.
- **Luz:** mañana temprano, constante, cielo despejado; sin nubes en movimiento ni time lapse. La única tormenta es la 008.
- **Escala:** el aparato de bombeo mide unas tres personas de alto (`the pumping unit is about three times taller than a person`); el tablero llega a la altura de la cabeza (`the cabinet top is at head height`).
- **Aparato de bombeo quieto** de la 001 a la 069; se mueve solo en la 070.
- **Sin texto, logos ni marcas** en frames y clips: tarjetas, planillas, carteles, pizarras, instrumentos y pantallas en blanco.

## 3. Lugares ancla y tomas maestras

| Ancla | Lugar | Maestra ★ | Geografía que fija | Tomas |
|---|---|---|---|---|
| A | Tablero cerrado junto al aparato de bombeo (P18B, P18D) | 002 | Tomás y Norma a un paso del tablero; el equipo detrás | 002–006, 012, 023, 027, 035–038, 053, 067–069 |
| B | Tablero abierto y zona señalizada (P18C, P18B) | 059 | Norma adentro de la señalización, Tomás afuera | 054–059, 061, 062 |
| C | Rincón de seguridad y escritorio (P5, P16) | 042 | José junto a la mesa; Norma y Tomás frente a él; Beatriz entra por el costado | 042–050, 060 |
| D | Banco de trabajo (P15) | 051 | Banco bajo la luz lateral; Norma detrás del banco | 019, 032, 034, 039–041, 051, 052, 064, 066 |
| E | Infografías: E1 cable (007), E2 tanques (009), E3 gabinete en corte (013), E4 silueta (015) | 007, 009, 013, 015 | Fondo petróleo oscuro, corriente como luz ámbar | 007, 009–011, 013–018, 020–022, 024–026, 028–031, 033 |
| F | Yacimiento desde arriba (P1B) | 001 | El tablero junto al equipo y las dos figuras | 001, 070 |

Fuera de ancla: 008 (P25), 063 (P10A) y 065 (P21C).

### Ajustes respecto del guion

| Tomas | Decía el guion | Queda | Motivo |
|---|---|---|---|
| 038, 059, 070 | Drone | Dolly out | La serie usa drone solo a pedido o al abrir en P1 |
| 017 | Órbita lenta | Travelling lateral | Movimiento permitido |
| 004 | Solo la cerradura | Suma el hombro desenfocado de Tomás | Peligro y persona en el mismo cuadro |
| 005, 012, 023, 027, 068 | Primer plano del personaje | Con el borde del tablero en cuadro | Peligro y persona en el mismo cuadro |
| 032 | Una mano desnuda | La mano de Tomás | Identidad definida para generar |
| 008 | Meseta sin plate asignada | Plate nueva P25 | Fondo propio |

## 4. Props críticos (descripción exacta)

**SHEET_TABLERO**
- **Tablero:** gabinete metálico blanco grisáceo, de una puerta con cerradura de cuarto de vuelta, sobre dos patas de acero galvanizado y base de hormigón; caños de cables que bajan a la base; triángulo amarillo con rayo negro, sin letras; polvo del yacimiento. Es el único tablero del yacimiento y va a la derecha del equipo (P1B y P18D).
- **Interior (abierto):** fondo claro, un seccionador principal con manija rotativa, borneras, barras con tapas y cables ordenados. Sin marcas ni rótulos legibles.
- **Reja de protección y puesta a tierra:** reja baja de acero; conductor verde y amarillo hasta una jabalina.

**SHEET_BLOQUEO**
- **Guantes dieléctricos:** goma roja lisa, sin almohadillas, largos hasta media altura del antebrazo, por encima del puño del overol. No son los de Beatriz (negros con puño rojo).
- **Candado:** cuerpo rojo y arco de acero, sin texto, colocado en la manija en posición abierta.
- **Tarjeta:** naranja, con borde a rayas negras y amarillas, campos en blanco, ojal y precinto; unos 15 × 8 cm. El «PELIGRO · NO OPERAR» se agrega en posproducción.
- **Verificador:** instrumento de mano genérico con dos puntas aisladas, pantalla en blanco.
- **Puesta a tierra y cortocircuito:** tres pinzas unidas por cables gruesos con funda transparente y un cuarto cable a tierra.
- **Señalización:** cuatro conos naranjas, cadena plástica roja y blanca, cartel en blanco.

**SHEET_BANCO**
- Cable con recubrimiento entero, cable con el extremo pelado, cable emparchado con cinta, alicate de mangos aislados, enchufe y tomacorriente, adaptadores múltiples, alargue, interruptor diferencial en panel de muestra, lámpara portátil de trabajo, caja de herramientas, planilla de permiso en portapapeles con casilleros vacíos y registro de bloqueo en blanco. Todo genérico y desconectado.

**SHEET_CG**
- Fondo petróleo oscuro; silueta humana translúcida, neutra, sin rostro ni rasgos; la corriente es una línea de luz ámbar; órganos esquemáticos, sin sangre. Cable en corte, dos tanques transparentes con caño y válvula, gabinete en corte, motor genérico. Sin letras ni números.

**Escenario fijo (sale de las plates):** aparato de bombeo, torre y tráileres de P1B y P18D.

## 5. Mapa de plates

| Código | Lugar | Tomas | Nueva / reutilizada |
|---|---|---|---|
| P1B | Yacimiento al amanecer, drone, con el tablero reubicado | 001, 070 (2) | **Nueva** (variante de P1): tablero a la derecha del equipo |
| P5 | Rincón de seguridad del container | 042, 044, 045, 046, 047, 048, 049, 050 (8) | Biblioteca: copiar (pedir carteles en blanco) |
| P10A | Comedor, mañana | 063 (1) | Biblioteca: copiar |
| P15 | Banco de trabajo del container | 019, 032, 034, 039, 040, 041, 051, 052, 064, 066 (10) | Biblioteca: copiar |
| P16 | Escritorio cenital | 043, 060 (2) | Biblioteca: copiar |
| P18B | Tablero junto al aparato de bombeo | 002, 003, 004, 005, 006, 012, 023, 027, 035, 036, 037, 053, 059, 062, 067, 068, 069 (17) | **Nueva** (variante de P18): el tablero de cerca no existe |
| P18C | El mismo tablero, abierto | 054, 055, 056, 057, 058, 061 (6) | **Nueva** (variante de P18B): interior abierto para las reglas 1 a 4 |
| P18D | Yacimiento a ras de suelo con el tablero reubicado | 038 (1) | **Nueva** (variante de P18): mismo cambio a ras de suelo |
| P21C | Playa de maniobras sin vehículos | 065 (1) | Copiar del proyecto Línea de Fuego |
| P25 | Meseta con tormenta lejana | 008 (1) | **Nueva**: el rayo no sale de ninguna plate existente |
| — | Sin plate (infografía CG) | 007, 009, 010, 011, 013, 014, 015, 016, 017, 018, 020, 021, 022, 024, 025, 026, 028, 029, 030, 031, 033 (21) | No se genera plate |

### Hojas de personaje

| Personaje | Archivo | Tomas |
|---|---|---|
| Tomás | `02_CHARACTER_SHEETS/Tomas.png` | 001, 002, 003, 004, 006, 012, 023, 032, 037, 038, 041, 042, 048, 053, 056, 059, 062, 067, 068, 069, 070 (21) |
| Norma | `02_CHARACTER_SHEETS/Norma.png` | 001, 002, 005, 006, 027, 036, 037, 038, 040, 041, 042, 047, 050, 051, 052, 053, 054, 055, 057, 058, 059, 060, 061, 062, 067, 069, 070 (27) |
| José | `02_CHARACTER_SHEETS/Jose.png` | 042, 043, 044, 045, 046, 049 (6) |
| Beatriz | `02_CHARACTER_SHEETS/Beatriz.png` | 046, 050 (2) |

## 6. Shot list

**Orden de referencias:** hojas de personaje → sheet de props → plate → frame maestro o anterior. En primeros planos se adjunta la misma hoja (no hay hojas de rostro separadas). ★ = toma maestra.

#### SC00 · Antes de tocar

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC00-01 | 1 | 4 | Plano general · 24mm | Drone, descenso lento | «Amanece en el yacimiento, y un aparato de bombeo está detenido.» | P1B Yacimiento al amanecer, drone, con el tablero reubicado · ancla F ★ | Tomás, Norma (figuras chicas) | Hoja Tomás + Hoja Norma; SHEET_TABLERO; Plate P1B | — |
| SC00-02 | 2 | 5 | Plano medio · 50mm | Steadicam suave | «Tomás tiene veinte años. Norma, electricista autorizada, viene a revisar el tablero.» | P18B Tablero junto al aparato de bombeo · ancla A ★ | Tomás, Norma | Hoja Tomás + Hoja Norma; SHEET_TABLERO; Plate P18B | — |
| SC00-03 | 3 | 4 | Primer plano · 85mm | Dolly in lento | «A simple vista, ese tablero parece apagado y tranquilo.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás | Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | — |
| SC00-04 | 4 | 4 | Plano detalle · 100mm macro | Fijo | «No hace ruido, no huele, no se mueve nada.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás (hombro desenfocado) | Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | — |
| SC00-05 | 5 | 3 | Primer plano · 85mm | Fijo | «Pero puede tener tensión. Y puede matarte.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma | Hoja Norma; SHEET_TABLERO; Plate P18B; Frame 002 | — |
| SC00-06 | 6 | 5 | Plano medio · 50mm | Travelling lateral | «Antes de tocar, los dos se detienen. Hay mucho que no se ve.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | ALERT «ANTES DE TOCAR» |

#### SC01 · La corriente que no se ve

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC01-07 | 7 | 5 | Plano general · — (CG) | Travelling por el cable | «La electricidad es el movimiento de cargas a través de un conductor.» | Sin plate (infografía CG) · ancla E1 ★ | — | SHEET_CG | KEY «ELECTRICIDAD» |
| SC01-08 | 8 | 4 | Plano general · 24mm | Fijo (cámara lenta en edit) | «En un rayo, millones de voltios cruzan el aire en milisegundos.» | P25 Meseta con tormenta lejana | — | Plate P25 | — |
| SC01-09 | 9 | 4 | Plano detalle · — (CG) | Fijo | «Imaginá agua entre dos tanques: la corriente es como el caudal.» | Sin plate (infografía CG) · ancla E2 ★ | — | SHEET_CG | KEY «CORRIENTE = CAUDAL» |
| SC01-10 | 10 | 5 | Primer plano · — (CG) | Empuje lento | «La resistencia es como un caño angosto que le dificulta el paso.» | Sin plate (infografía CG) · ancla E2 | — | SHEET_CG; Frame 009 | KEY «RESISTENCIA» |
| SC01-11 | 11 | 4 | Plano medio · — (CG) | Travelling | «La intensidad se mide en amperios: más corriente, más electrones.» | Sin plate (infografía CG) · ancla E1 | — | SHEET_CG; Frame 007 y 009 | KEY «INTENSIDAD» · NUM «AMPERIOS (A)» |
| SC01-12 | 12 | 5 | Primer plano · 85mm | Fijo | «Y tus sentidos no te avisan: no la ves ni la escuchás.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás | Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | LIST «NO SE VE» · LIST «NO SE OYE» |
| SC01-13 | 13 | 5 | Plano detalle · — (CG) | Empuje macro | «No tiene olor: solo en un cortocircuito el aire se descompone y aparece ozono.» | Sin plate (infografía CG) · ancla E3 ★ | — | SHEET_CG | KEY «OZONO» |
| SC01-14 | 14 | 5 | Plano medio · — (CG) | Dolly in | «Y tu cuerpo puede actuar como circuito entre dos puntos con distinta tensión.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | ALERT «TU CUERPO ES CONDUCTOR» |

#### SC02 · Cómo llega al cuerpo

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC02-15 | 15 | 5 | Plano medio · — (CG) | Fijo | «Riesgo eléctrico es la posibilidad de que la corriente atraviese tu cuerpo.» | Sin plate (infografía CG) · ancla E4 ★ | — | SHEET_CG | KEY «RIESGO ELÉCTRICO» |
| SC02-16 | 16 | 4 | Plano detalle · — (CG) | Fijo (cámara lenta en edit) | «También es riesgo un cortocircuito o un arco eléctrico.» | Sin plate (infografía CG) · ancla E3 | — | SHEET_CG; Frame 013 | — |
| SC02-17 | 17 | 5 | Plano general · — (CG) | Travelling lateral | «Pasa si sos conductor, formás parte del circuito y hay diferencia de potencial.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «1 CONDUCTOR» · LIST «2 CIRCUITO» · LIST «3 DIFERENCIA DE POTENCIAL» |
| SC02-18 | 18 | 4 | Primer plano · — (CG) | Fijo | «Si recibís una descarga, es electrización. Si te mata, es electrocución.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «ELECTRIZACIÓN» · LIST «ELECTROCUCIÓN» |
| SC02-19 | 19 | 4 | Plano detalle · 100mm macro | Empuje lento | «Contacto directo: tocar una parte conductora desnuda o sin aislar.» | P15 Banco de trabajo del container · ancla D | — | SHEET_BANCO + SHEET_CG; Plate P15; Frame 051 | KEY «CONTACTO DIRECTO» |
| SC02-20 | 20 | 5 | Plano medio · — (CG) | Fijo | «Contacto indirecto: tocar un equipo que quedó con tensión por una falla.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | KEY «CONTACTO INDIRECTO» |
| SC02-21 | 21 | 4 | Plano medio · — (CG) | Fijo (cámara lenta en edit) | «Arco eléctrico: una descarga que salta a través del aire.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | KEY «ARCO ELÉCTRICO» |
| SC02-22 | 22 | 4 | Plano detalle · — (CG) | Dolly in | «Y las sobrecargas pueden provocar un incendio o una explosión.» | Sin plate (infografía CG) · ancla E3 | — | SHEET_CG; Frame 013 | LIST «INCENDIO» · LIST «EXPLOSIÓN» |
| SC02-23 | 23 | 4 | Primer plano · 85mm | Fijo | «Directo, indirecto, arco o incendio: reconocé el riesgo antes de acercarte.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás | Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | — |

#### SC03 · Lo que le hace a tu cuerpo

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC03-24 | 24 | 4 | Plano detalle · — (CG) | Fijo | «Con siete miliamperios, el cuerpo ya puede reaccionar por reflejo.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | NUM «7 mA» · KEY «REFLEJOS» |
| SC03-25 | 25 | 4 | Plano medio · — (CG) | Fijo | «Entre diez y quince, los músculos se agarrotan y te inmovilizan.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | NUM «10–15 mA» · KEY «TETANIZACIÓN» |
| SC03-26 | 26 | 4 | Primer plano · — (CG) | Empuje lento | «A treinta miliamperios aparece la fibrilación ventricular, en décimas de segundo.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | NUM «30 mA» · KEY «FIBRILACIÓN VENTRICULAR» |
| SC03-27 | 27 | 3 | Primer plano · 85mm | Fijo | «Es la principal causa de muerte.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma | Hoja Norma; SHEET_TABLERO; Plate P18B; Frame 002 | ALERT «PRINCIPAL CAUSA DE MUERTE» |
| SC03-28 | 28 | 4 | Plano medio · — (CG) | Fijo | «Según su recorrido, puede causar asfixia o paro cardiorrespiratorio.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «ASFIXIA» · LIST «PARO CARDIORRESPIRATORIO» |
| SC03-29 | 29 | 5 | Primer plano · — (CG) | Travelling vertical | «Después pueden aparecer quemaduras internas o superficiales y problemas cardíacos o renales.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «QUEMADURAS» · LIST «CORAZÓN» · LIST «RIÑONES» |
| SC03-30 | 30 | 5 | Plano general · — (CG) | Fijo (cámara lenta en edit) | «Y la reacción involuntaria puede causar caídas, golpes o proyección de partículas.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «CAÍDAS» · LIST «GOLPES» · LIST «PARTÍCULAS» |
| SC03-31 | 31 | 5 | Plano medio · — (CG) | Fijo | «Cuánto daño hace depende de la intensidad y del tiempo de contacto.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | LIST «INTENSIDAD» · LIST «TIEMPO» |
| SC03-32 | 32 | 5 | Primer plano · 85mm | Fijo | «La piel húmeda o lastimada resiste menos, así que el peligro crece.» | P15 Banco de trabajo del container · ancla D | Tomás (mano) | Hoja Tomás; SHEET_BANCO; Plate P15; Frame 051 | ALERT «PIEL HÚMEDA O LESIONADA = MÁS PELIGRO» |
| SC03-33 | 33 | 5 | Plano medio · — (CG) | Travelling lateral | «Y del recorrido: más órganos vitales en el camino, más peligro.» | Sin plate (infografía CG) · ancla E4 | — | SHEET_CG; Frame 015 | KEY «TRAYECTORIA» |

#### SC04 · Barreras antes del contacto

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC04-34 | 34 | 4 | Plano detalle · 100mm macro | Travelling corto | «Primera barrera, el aislamiento: cables recubiertos, herramientas aisladas y enchufes protegidos.» | P15 Banco de trabajo del container · ancla D | — | SHEET_BANCO; Plate P15; Frame 051 | KEY «AISLAMIENTO» |
| SC04-35 | 35 | 5 | Plano detalle · 100mm macro | Travelling vertical hacia abajo | «La puesta a tierra deriva la corriente de falla desde las partes metálicas.» | P18B Tablero junto al aparato de bombeo · ancla A | — | SHEET_TABLERO + SHEET_BANCO; Plate P18B; Frame 002 | KEY «PUESTA A TIERRA» |
| SC04-36 | 36 | 4 | Plano medio · 50mm | Fijo | «La equipotencialidad une esas partes y evita diferencias peligrosas.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma | Hoja Norma; SHEET_TABLERO; Plate P18B; Frame 002 | KEY «EQUIPOTENCIALIDAD» |
| SC04-37 | 37 | 5 | Plano medio · 50mm | Steadicam suave | «Tapas, gabinetes cerrados y rejas ponen una barrera entre vos y la tensión.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás, Norma | Hoja Tomás + Hoja Norma; SHEET_TABLERO; Plate P18B; Frame 002 | KEY «BARRERAS Y ENVOLVENTES» |
| SC04-38 | 38 | 5 | Plano general · 24mm | Dolly out | «La instalación va alta o fuera de alcance. Respetá las distancias de seguridad.» | P18D Yacimiento a ras de suelo con el tablero reubicado · ancla A | Tomás, Norma | Hoja Tomás + Hoja Norma; Plate P18D; Frame 002 | KEY «ALEJAMIENTO» |
| SC04-39 | 39 | 4 | Plano detalle · 100mm macro | Fijo | «El interruptor diferencial corta la corriente automáticamente cuando detecta una fuga.» | P15 Banco de trabajo del container · ancla D | — | SHEET_BANCO; Plate P15; Frame 051 | KEY «INTERRUPTOR DIFERENCIAL» |
| SC04-40 | 40 | 5 | Primer plano · 85mm | Handheld leve | «Otra opción es la baja tensión de seguridad: doce o veinticuatro voltios.» | P15 Banco de trabajo del container · ancla D | Norma | Hoja Norma; SHEET_BANCO; Plate P15; Frame 051 | KEY «BAJA TENSIÓN» · NUM «12–24 V» |
| SC04-41 | 41 | 4 | Plano medio · 35mm | Travelling lateral | «Y todo se revisa periódicamente, para detectar fallas a tiempo.» | P15 Banco de trabajo del container · ancla D | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_BANCO; Plate P15; Frame 051 | KEY «MANTENIMIENTO PERIÓDICO» |

#### SC05 · El permiso de trabajo

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC05-42 | 42 | 5 | Plano general · 24mm | Dolly in | «Antes de intervenir, el trabajo necesita un permiso: una barrera de control.» | P5 Rincón de seguridad del container · ancla C ★ | José, Norma, Tomás | Hoja José + Hoja Norma + Hoja Tomás; SHEET_BANCO; Plate P5 | BAN «PERMISO DE TRABAJO» · SUB «PO-23» |
| SC05-43 | 43 | 4 | Plano detalle · 100mm macro | Cenital | «Ahí se define la tarea y se identifican sus peligros.» | P16 Escritorio cenital · ancla C | José (manos) | Hoja José; SHEET_BANCO; Plate P16; Frame 042 | LIST «TAREA» · LIST «PELIGROS» |
| SC05-44 | 44 | 4 | Primer plano · 85mm | Fijo | «También las medidas de seguridad y quién responde por cada cosa.» | P5 Rincón de seguridad del container · ancla C | José | Hoja José; SHEET_BANCO; Plate P5; Frame 042 | LIST «MEDIDAS» · LIST «RESPONSABLES» |
| SC05-45 | 45 | 4 | Plano medio · 35mm | Fijo | «José es el solicitante: coordina los trabajos y pide el permiso.» | P5 Rincón de seguridad del container · ancla C | José | Hoja José; SHEET_BANCO; Plate P5; Frame 042 | SUB «SOLICITANTE» |
| SC05-46 | 46 | 4 | Plano medio · 35mm | Travelling lateral | «Beatriz autoriza: responde por la instalación y comprueba las condiciones.» | P5 Rincón de seguridad del container · ancla C | Beatriz, José | Hoja Beatriz + Hoja José; SHEET_BANCO; Plate P5; Frame 042 | SUB «AUTORIZANTE» |
| SC05-47 | 47 | 4 | Primer plano · 85mm | Fijo | «Norma es la ejecutante: la empleada autorizada responsable de la tarea.» | P5 Rincón de seguridad del container · ancla C | Norma | Hoja Norma; Plate P5; Frame 042 | SUB «EMPLEADO AUTORIZADO» |
| SC05-48 | 48 | 4 | Primer plano · 85mm | Fijo | «Y Tomás participa: apoya a Norma, bajo su responsabilidad.» | P5 Rincón de seguridad del container · ancla C | Tomás | Hoja Tomás; Plate P5; Frame 042 | SUB «PARTICIPANTE» |
| SC05-49 | 49 | 5 | Plano medio · 35mm | Dolly out | «Hay permisos en frío, en altura, eléctricos, radiactivos y de espacios confinados.» | P5 Rincón de seguridad del container · ancla C | José | Hoja José; Plate P5; Frame 042 | LIST «FRÍO» · LIST «ALTURA» · LIST «ELÉCTRICO» · LIST «RADIACTIVO» · LIST «ESPACIOS CONFINADOS» |
| SC05-50 | 50 | 4 | Plano medio · 35mm | Fijo | «Recién con la aprobación de Beatriz, el trabajo puede ejecutarse.» | P5 Rincón de seguridad del container · ancla C | Beatriz, Norma | Hoja Beatriz + Hoja Norma; SHEET_BANCO; Plate P5; Frame 042 | KEY «APROBADO» |

#### SC06 · Cero tensión

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC06-51 | 51 | 5 | Primer plano · 85mm | Handheld leve | «Para esta tarea, Norma revisa casco, anteojos, calzado y guantes dieléctricos.» | P15 Banco de trabajo del container · ancla D ★ | Norma | Hoja Norma; SHEET_BLOQUEO; Plate P15 | KEY «EPP» |
| SC06-52 | 52 | 5 | Plano detalle · 100mm macro | Fijo | «Cada elemento dieléctrico sirve para una tensión determinada y se ensaya periódicamente.» | P15 Banco de trabajo del container · ancla D | Norma (manos) | Hoja Norma; SHEET_BLOQUEO; Plate P15; Frame 051 | LIST «TENSIÓN DETERMINADA» · LIST «ENSAYO PERIÓDICO» |
| SC06-53 | 53 | 4 | Plano general · 24mm | Steadicam suave | «Ahora, cinco reglas de oro para trabajar sin tensión.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_TABLERO + SHEET_BLOQUEO; Plate P18B; Frame 002 | BAN «5 REGLAS DE ORO» |
| SC06-54 | 54 | 4 | Plano detalle · 100mm macro | Fijo | «Uno: cortar de forma efectiva todas las fuentes de tensión.» | P18C El mismo tablero, abierto · ancla B | Norma (manos) | Hoja Norma; SHEET_TABLERO + SHEET_BLOQUEO; Plate P18C; Frame 059 | STEP «1 · CORTE EFECTIVO» |
| SC06-55 | 55 | 4 | Plano detalle · 100mm macro | Empuje macro | «Dos: bloquear los aparatos de corte y colocar la etiqueta.» | P18C El mismo tablero, abierto · ancla B | Norma (manos) | Hoja Norma; SHEET_TABLERO + SHEET_BLOQUEO; Plate P18C; Frame 054 | STEP «2 · BLOQUEO Y ETIQUETADO» |
| SC06-56 | 56 | 3 | Primer plano · 85mm | Rack focus | «La etiqueta avisa a todos: peligro, no operar.» | P18C El mismo tablero, abierto · ancla B | Tomás | Hoja Tomás; SHEET_BLOQUEO; Plate P18C; Frame 055 | ALERT «PELIGRO · NO OPERAR» |
| SC06-57 | 57 | 4 | Plano medio · 50mm | Fijo | «Tres: verificar la ausencia de tensión. Nunca la des por hecha.» | P18C El mismo tablero, abierto · ancla B | Norma | Hoja Norma; SHEET_BLOQUEO; Plate P18C; Frame 055 | STEP «3 · VERIFICAR AUSENCIA DE TENSIÓN» |
| SC06-58 | 58 | 3 | Plano detalle · 100mm macro | Fijo | «Cuatro: poner a tierra y en cortocircuito.» | P18C El mismo tablero, abierto · ancla B | Norma (manos) | Hoja Norma; SHEET_BLOQUEO; Plate P18C; Frame 055 | STEP «4 · TIERRA Y CORTOCIRCUITO» |
| SC06-59 | 59 | 3 | Plano general · 24mm | Dolly out | «Cinco: señalizar la zona de trabajo.» | P18B Tablero junto al aparato de bombeo · ancla B ★ | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_TABLERO + SHEET_BLOQUEO; Plate P18B | STEP «5 · SEÑALIZAR LA ZONA» |
| SC06-60 | 60 | 4 | Plano detalle · 100mm macro | Cenital | «El bloqueo y etiquetado sigue su procedimiento y queda registrado.» | P16 Escritorio cenital · ancla C | Norma (manos) | Hoja Norma; SHEET_BLOQUEO + SHEET_BANCO; Plate P16; Frame 043 | SUB «PO-37 · RO-95» |
| SC06-61 | 61 | 4 | Primer plano · 85mm | Fijo | «Recién con las cinco reglas cumplidas, Norma empieza a trabajar.» | P18C El mismo tablero, abierto · ancla B | Norma | Hoja Norma; SHEET_BLOQUEO + SHEET_BANCO; Plate P18C; Frame 057 | — |
| SC06-62 | 62 | 4 | Plano medio · 50mm | Travelling lateral | «Tomás la apoya desde afuera, sin intervenir.» | P18B Tablero junto al aparato de bombeo · ancla B | Tomás, Norma | Hoja Tomás + Hoja Norma; SHEET_TABLERO + SHEET_BLOQUEO + SHEET_BANCO; Plate P18B; Frame 059 | — |

#### SC07 · Errores frecuentes y cierre

| Shot ID | Toma | Seg | Plano / lente | Cámara | Locución | Lugar | Personajes | Referencias | Texto sobre el video |
|---|---|---|---|---|---|---|---|---|---|
| SC07-63 | 63 | 4 | Plano medio · 50mm | Pantalla dividida | «Error: sumar adaptadores al tomacorriente. Correcto: evitar la sobrecarga.» | P10A Comedor, mañana | — | SHEET_BANCO; Plate P10A | ALERT «ERROR» · KEY «CORRECTO» |
| SC07-64 | 64 | 4 | Primer plano · 85mm | Pantalla dividida | «Error: emparchar un cable dañado. Correcto: revisarlo y reemplazarlo.» | P15 Banco de trabajo del container · ancla D | — | SHEET_BANCO; Plate P15; Frame 051 | ALERT «ERROR» · KEY «CORRECTO» |
| SC07-65 | 65 | 5 | Plano general · 24mm | Pantalla dividida | «Error: usar equipos con cables en charcos o estando mojado. Correcto: no usarlos.» | P21C Playa de maniobras sin vehículos | — | SHEET_BANCO; Plate P21C | ALERT «ERROR» · KEY «CORRECTO» |
| SC07-66 | 66 | 4 | Primer plano · 85mm | Pantalla dividida | «Error: anular un sistema de seguridad. Correcto: no manipularlo jamás.» | P15 Banco de trabajo del container · ancla D | — | SHEET_BANCO; Plate P15; Frame 039 | ALERT «ERROR» · KEY «CORRECTO» |
| SC07-67 | 67 | 4 | Plano medio · 50mm | Fijo | «Sin formación ni autorización, no hagas trabajos en instalaciones eléctricas.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás, Norma | Hoja Tomás + Hoja Norma; SHEET_TABLERO + SHEET_BLOQUEO; Plate P18B; Frame 002 | ALERT «FORMACIÓN Y AUTORIZACIÓN» |
| SC07-68 | 68 | 4 | Primer plano · 85mm | Dolly in lento | «Antes de empezar, considerá que todo conductor lleva corriente.» | P18B Tablero junto al aparato de bombeo · ancla A | Tomás | Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 003 | — |
| SC07-69 | 69 | 4 | Plano medio · 50mm | Fijo | «Si no lo verificaste, considerá que tiene tensión.» | P18B Tablero junto al aparato de bombeo · ancla A | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_TABLERO; Plate P18B; Frame 002 | KEY «SI NO LO VERIFICASTE, TIENE TENSIÓN» |
| SC07-70 | 70 | 4 | Plano general · 24mm | Dolly out | «Permiso, bloqueo y verificación. Así se trabaja y así se vuelve.» | P1B Yacimiento al amanecer, drone, con el tablero reubicado · ancla F | Norma, Tomás | Hoja Norma + Hoja Tomás; SHEET_TABLERO; Plate P1B; Frame 001 | END «PERMISO · BLOQUEO · VERIFICACIÓN» |

## 7. Guía de texto sobre el video

«Entra» es el segundo estimado dentro de la toma (2,5 palabras por segundo), con al menos 1 s en pantalla. Se corrige con la locución real. Máximo 3 bloques a la vez: en la 049 entran en dos tandas.

| Toma | Tipo | Texto | Entra con la palabra | Entra (s) | Salida |
|---|---|---|---|---|---|
| 6 | ALERT | «ANTES DE TOCAR» | Antes | 0,0 | Fin de la toma 6 |
| 7 | KEY | «ELECTRICIDAD» | electricidad | 0,4 | Fin de la toma 7 |
| 9 | KEY | «CORRIENTE = CAUDAL» | corriente | 2,4 | Fin de la toma 9 |
| 10 | KEY | «RESISTENCIA» | resistencia | 0,4 | Fin de la toma 10 |
| 11 | KEY | «INTENSIDAD» | intensidad | 0,4 | Fin de la toma 11 |
| 11 | NUM | «AMPERIOS (A)» | amperios | 2,0 | Fin de la toma 11 |
| 12 | LIST | «NO SE VE» | ves | 3,2 | Fin de la toma 12 |
| 12 | LIST | «NO SE OYE» | escuchás | 4,0 | Fin de la toma 12 |
| 13 | KEY | «OZONO» | ozono | 4,0 | Fin de la toma 13 |
| 14 | ALERT | «TU CUERPO ES CONDUCTOR» | cuerpo | 0,8 | Fin de la toma 14 |
| 15 | KEY | «RIESGO ELÉCTRICO» | Riesgo | 0,0 | Fin de la toma 15 |
| 17 | LIST | «1 CONDUCTOR» | conductor | 1,2 | Fin de la toma 17 |
| 17 | LIST | «2 CIRCUITO» | circuito | 2,8 | Fin de la toma 17 |
| 17 | LIST | «3 DIFERENCIA DE POTENCIAL» | diferencia | 4,0 | Fin de la toma 17 |
| 18 | LIST | «ELECTRIZACIÓN» | electrización | 2,0 | Fin de la toma 18 |
| 18 | LIST | «ELECTROCUCIÓN» | electrocución | 3,0 | Fin de la toma 18 |
| 19 | KEY | «CONTACTO DIRECTO» | Contacto | 0,0 | Fin de la toma 19 |
| 20 | KEY | «CONTACTO INDIRECTO» | Contacto | 0,0 | Fin de la toma 20 |
| 21 | KEY | «ARCO ELÉCTRICO» | Arco | 0,0 | Fin de la toma 21 |
| 22 | LIST | «INCENDIO» | incendio | 2,4 | Fin de la toma 22 |
| 22 | LIST | «EXPLOSIÓN» | explosión | 3,0 | Fin de la toma 22 |
| 24 | NUM | «7 mA» | siete | 0,4 | Fin de la toma 24 |
| 24 | KEY | «REFLEJOS» | reflejo | 3,0 | Fin de la toma 24 |
| 25 | NUM | «10–15 mA» | diez | 0,4 | Fin de la toma 25 |
| 25 | KEY | «TETANIZACIÓN» | agarrotan | 2,8 | Fin de la toma 25 |
| 26 | NUM | «30 mA» | treinta | 0,4 | Fin de la toma 26 |
| 26 | KEY | «FIBRILACIÓN VENTRICULAR» | fibrilación | 2,0 | Fin de la toma 26 |
| 27 | ALERT | «PRINCIPAL CAUSA DE MUERTE» | principal | 0,8 | Fin de la toma 27 |
| 28 | LIST | «ASFIXIA» | asfixia | 2,0 | Fin de la toma 28 |
| 28 | LIST | «PARO CARDIORRESPIRATORIO» | paro | 2,8 | Fin de la toma 28 |
| 29 | LIST | «QUEMADURAS» | quemaduras | 1,2 | Fin de la toma 29 |
| 29 | LIST | «CORAZÓN» | cardíacos | 3,6 | Fin de la toma 29 |
| 29 | LIST | «RIÑONES» | renales | 4,0 | Fin de la toma 29 |
| 30 | LIST | «CAÍDAS» | caídas | 2,4 | Fin de la toma 30 |
| 30 | LIST | «GOLPES» | golpes | 2,8 | Fin de la toma 30 |
| 30 | LIST | «PARTÍCULAS» | partículas | 4,0 | Fin de la toma 30 |
| 31 | LIST | «INTENSIDAD» | intensidad | 2,4 | Fin de la toma 31 |
| 31 | LIST | «TIEMPO» | tiempo | 3,6 | Fin de la toma 31 |
| 32 | ALERT | «PIEL HÚMEDA O LESIONADA = MÁS PELIGRO» | húmeda | 0,8 | Fin de la toma 32 |
| 33 | KEY | «TRAYECTORIA» | recorrido | 0,8 | Fin de la toma 33 |
| 34 | KEY | «AISLAMIENTO» | aislamiento | 1,2 | Fin de la toma 34 |
| 35 | KEY | «PUESTA A TIERRA» | puesta | 0,4 | Fin de la toma 35 |
| 36 | KEY | «EQUIPOTENCIALIDAD» | equipotencialidad | 0,4 | Fin de la toma 36 |
| 37 | KEY | «BARRERAS Y ENVOLVENTES» | Tapas | 0,0 | Fin de la toma 37 |
| 38 | KEY | «ALEJAMIENTO» | alta | 1,2 | Fin de la toma 38 |
| 39 | KEY | «INTERRUPTOR DIFERENCIAL» | interruptor | 0,4 | Fin de la toma 39 |
| 40 | KEY | «BAJA TENSIÓN» | baja | 1,6 | Fin de la toma 40 |
| 40 | NUM | «12–24 V» | doce | 3,2 | Fin de la toma 40 |
| 41 | KEY | «MANTENIMIENTO PERIÓDICO» | revisa | 1,2 | Fin de la toma 41 |
| 42 | BAN | «PERMISO DE TRABAJO» | permiso | 2,8 | Fin de la toma 42 |
| 42 | SUB | «PO-23» | barrera | 3,6 | Fin de la toma 42 |
| 43 | LIST | «TAREA» | tarea | 1,6 | Fin de la toma 43 |
| 43 | LIST | «PELIGROS» | peligros | 3,0 | Fin de la toma 43 |
| 44 | LIST | «MEDIDAS» | medidas | 0,8 | Fin de la toma 44 |
| 44 | LIST | «RESPONSABLES» | quién | 2,4 | Fin de la toma 44 |
| 45 | SUB | «SOLICITANTE» | solicitante | 1,2 | Fin de la toma 45 |
| 46 | SUB | «AUTORIZANTE» | autoriza | 0,4 | Fin de la toma 46 |
| 47 | SUB | «EMPLEADO AUTORIZADO» | empleada | 2,0 | Fin de la toma 47 |
| 48 | SUB | «PARTICIPANTE» | participa | 0,8 | Fin de la toma 48 |
| 49 | LIST | «FRÍO» | frío | 1,2 | 3,4 s (salen juntos) |
| 49 | LIST | «ALTURA» | altura | 2,0 | 3,4 s (salen juntos) |
| 49 | LIST | «ELÉCTRICO» | eléctricos | 2,4 | 3,4 s (salen juntos) |
| 49 | LIST | «RADIACTIVO» | radiactivos | 3,4 | Fin de la toma 49 |
| 49 | LIST | «ESPACIOS CONFINADOS» | espacios | 4,0 | Fin de la toma 49 |
| 50 | KEY | «APROBADO» | aprobación | 1,2 | Fin de la toma 50 |
| 51 | KEY | «EPP» | casco | 2,0 | Fin de la toma 51 |
| 52 | LIST | «TENSIÓN DETERMINADA» | tensión | 2,4 | Fin de la toma 52 |
| 52 | LIST | «ENSAYO PERIÓDICO» | ensaya | 4,0 | Fin de la toma 52 |
| 53 | BAN | «5 REGLAS DE ORO» | cinco | 0,4 | Fin de la toma 53 |
| 54 | STEP | «1 · CORTE EFECTIVO» | cortar | 0,4 | Fin de la toma 54 |
| 55 | STEP | «2 · BLOQUEO Y ETIQUETADO» | bloquear | 0,4 | Fin de la toma 55 |
| 56 | ALERT | «PELIGRO · NO OPERAR» | peligro | 2,0 | Fin de la toma 56 |
| 57 | STEP | «3 · VERIFICAR AUSENCIA DE TENSIÓN» | verificar | 0,4 | Fin de la toma 57 |
| 58 | STEP | «4 · TIERRA Y CORTOCIRCUITO» | poner | 0,4 | Fin de la toma 58 |
| 59 | STEP | «5 · SEÑALIZAR LA ZONA» | señalizar | 0,4 | Fin de la toma 59 |
| 60 | SUB | «PO-37 · RO-95» | procedimiento | 2,4 | Fin de la toma 60 |
| 63 | ALERT | «ERROR» | Error | 0,0 | Fin de la toma 63 |
| 63 | KEY | «CORRECTO» | Correcto | 2,0 | Fin de la toma 63 |
| 64 | ALERT | «ERROR» | Error | 0,0 | Fin de la toma 64 |
| 64 | KEY | «CORRECTO» | Correcto | 2,0 | Fin de la toma 64 |
| 65 | ALERT | «ERROR» | Error | 0,0 | Fin de la toma 65 |
| 65 | KEY | «CORRECTO» | Correcto | 4,0 | Fin de la toma 65 |
| 66 | ALERT | «ERROR» | Error | 0,0 | Fin de la toma 66 |
| 66 | KEY | «CORRECTO» | Correcto | 2,4 | Fin de la toma 66 |
| 67 | ALERT | «FORMACIÓN Y AUTORIZACIÓN» | formación | 0,4 | Fin de la toma 67 |
| 69 | KEY | «SI NO LO VERIFICASTE, TIENE TENSIÓN» | verificaste | 1,2 | Fin de la toma 69 |
| 70 | END | «PERMISO · BLOQUEO · VERIFICACIÓN» | Permiso | 0,0 | Fin de la toma 70 |

## 8. Decisiones [A CONFIRMAR]

1. **Guantes dieléctricos** rojos y sin sobreguante, como la foto de la lámina 13; sin protector facial ni mameluco ignífugo. `[A CONFIRMAR · HSE]`
2. **Tarjeta naranja:** en la lámina 12 es la de aislamiento eléctrico. `[A CONFIRMAR · HSE]`
3. **Tablero genérico** con triángulo de riesgo. Con fotos de un tablero real de Clear, P18B y P18C quedan fieles. `[A CONFIRMAR · Clear]`
4. **Toma 070:** el equipo vuelve a moverse sin mostrar el retiro del bloqueo. `[A CONFIRMAR · HSE]`
5. **Tomas sin drone (038, 059, 070).** Si querés los ascensos con drone, es un cambio solo de esas tomas. `[A CONFIRMAR · Roger That]`
6. **Toma 065:** charco con alargue desenchufado y sin personas. `[A CONFIRMAR · HSE]`
7. **Heredadas del guion:** duración, primeros auxilios, distancias, daño renal, tipos de permiso, título oculto del PDF, roles y umbral de aprobación.

### Verificación

```
Filas 70 · tomas en el guion 70 · 4:59
Problemas: ninguno
```
