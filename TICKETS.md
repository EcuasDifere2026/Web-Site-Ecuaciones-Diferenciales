# Tickets: experiencia del estudiante

Revisión del código de `main` (11/12/2026), solo el lado del estudiante (`/`, `/exams`, `/exam/:id`).
Prioridad: **P1** molesta a casi todos los estudiantes · **P2** mejora clara · **P3** detalle.
Tamaño: S (< 1 h) · M (medio día) · L (1 día o más).

| # | Ticket | Prioridad | Tamaño |
|---|--------|-----------|--------|
| 1 | Los filtros se pierden al volver de un examen | P1 | S |
| 2 | La lista abre en 2026 · II aunque no tenga exámenes | P1 | M |
| 3 | Una URL que no existe muestra la página en blanco | P1 | S |
| 4 | No se sabe qué periodos tienen exámenes | P2 | M |
| 5 | Botón "Reintentar" cuando falla la carga | P2 | S |
| 6 | El título de la pestaña es siempre el mismo | P2 | S |
| 7 | En el celular no hay "Volver" arriba en el examen | P2 | S |
| 8 | Pasar al examen anterior o siguiente del mismo periodo | P2 | M |
| 9 | Zoom y número de página en el visor de PDF | P2 | L |
| 10 | La descripción del sitio todavía promete "paso a paso" | P3 | S |
| 11 | "Descargar" en la lista baja la solución sin avisar | P3 | S |
| 12 | Los años están escritos a mano en el código | P3 | S |
| 13 | Dos enlaces iguales por fila en la lista | P3 | S |
| 14 | Textos pendientes del pie de página | P3 | S |

---

## 1. Los filtros se pierden al volver de un examen · P1 · S

**Qué pasa:** en `/exams` el estudiante elige, por ejemplo, 2024 · Semestre I y abre un examen. Al volver (con "Volver a exámenes", "Volver" del menú o el botón atrás del navegador) la lista vuelve a 2026 · II y los filtros avanzados se borran. Para revisar varios exámenes del mismo periodo tiene que elegirlo cada vez.

**Por qué:** año, semestre, examen y tipo viven en `useState` dentro de `pages/BrowseExams.jsx`, y se reinician cada vez que la página se monta.

**Propuesta:** guardar los filtros en la URL (`/exams?anio=2024&semestre=I&examen=...`) con `useSearchParams`. Los enlaces "Volver" del examen llevan al periodo de ese examen. De paso, el estudiante puede compartir el enlace de un periodo.

**Listo cuando:** abrir un examen y volver deja el mismo periodo y los mismos filtros, con cualquiera de las tres formas de volver.

## 2. La lista abre en 2026 · II aunque no tenga exámenes · P1 · M

**Qué pasa:** `/exams` siempre arranca en 2026 · Semestre II (escrito a mano en `BrowseExams.jsx`). Si ese periodo no tiene exámenes, lo primero que ve el estudiante es "Aún no hay exámenes cargados para este periodo", y parece que el sitio está vacío.

**Propuesta:** consultar qué periodos tienen exámenes publicados y abrir por defecto el más reciente que tenga alguno. Si la URL ya trae un periodo (ticket 1), se respeta ese.

**Listo cuando:** entrar a `/exams` sin parámetros siempre muestra exámenes, mientras haya al menos uno publicado.

## 3. Una URL que no existe muestra la página en blanco · P1 · S

**Qué pasa:** `App.jsx` no tiene ruta comodín. Una URL mal escrita o un enlace viejo (por ejemplo `/examenes` o rutas del sitio anterior) muestra una página totalmente en blanco, sin menú ni forma de salir.

**Propuesta:** agregar `<Route path="*">` con una página "Página no encontrada" que reutilice el diseño de "Examen no encontrado" de `ExamPage.jsx` y lleve a `/exams`.

**Listo cuando:** cualquier ruta desconocida muestra el menú, un mensaje claro y un botón a los exámenes.

## 4. No se sabe qué periodos tienen exámenes · P2 · M

**Qué pasa:** los botones de año y semestre se ven iguales tengan o no exámenes. El estudiante tiene que probar periodo por periodo hasta encontrar uno con contenido.

**Propuesta:** con la misma consulta del ticket 2, mostrar en cada botón cuántos exámenes hay (por ejemplo "2024 · 5") y atenuar los periodos vacíos. Cuando un periodo está vacío, el mensaje sugiere el periodo más cercano que sí tenga, con un enlace.

**Listo cuando:** antes de hacer clic se ve qué periodos tienen exámenes.

## 5. Botón "Reintentar" cuando falla la carga · P2 · S

**Qué pasa:** si falla la conexión, la lista (`ExamTypeList.jsx`) y el examen (`ExamPage.jsx`) dicen "Revisa tu conexión e inténtalo de nuevo", pero no hay botón para intentarlo. La única salida es recargar la página, que en el celular además reinicia los filtros (ticket 1).

**Propuesta:** botón "Reintentar" que repita la consulta.

**Listo cuando:** con la red cortada y luego restablecida, "Reintentar" carga los datos sin recargar la página.

## 6. El título de la pestaña es siempre el mismo · P2 · S

**Qué pasa:** todas las páginas se llaman "Estudiando ED · Ecuaciones Diferenciales TEC". Con varios exámenes abiertos en pestañas, o en el historial del navegador, no se distinguen.

**Propuesta:** poner un título por página, por ejemplo "Primer Parcial Ordinario · 2025 II · Estudiando ED" en el examen y "Exámenes · Estudiando ED" en la lista. Se puede hacer con `<title>` dentro del componente (React 19 lo admite).

**Listo cuando:** cada pestaña muestra qué examen o qué página es.

## 7. En el celular no hay "Volver" arriba en el examen · P2 · S

**Qué pasa:** en `Navbar.jsx` el botón "Volver" tiene `hidden sm:block`, así que en el celular no aparece. Dentro de un examen, el único "Volver a exámenes" está debajo de todas las páginas del PDF.

**Propuesta:** mostrar "Volver" también en el celular, aunque sea solo la flecha (con `aria-label`), o poner un enlace "← Exámenes" encima del título del examen.

**Listo cuando:** en un celular se puede volver a la lista sin bajar hasta el final del PDF.

## 8. Pasar al examen anterior o siguiente del mismo periodo · P2 · M

**Qué pasa:** para estudiar un periodo completo (por ejemplo, los tres parciales de 2024 · I), el estudiante tiene que volver a la lista entre un examen y otro.

**Propuesta:** al final del examen (junto a "Volver a exámenes"), enlaces "← Anterior" y "Siguiente →" dentro del mismo año y semestre, en el mismo orden de la lista (`byExamOrder` en `examsApi.js`).

**Listo cuando:** desde un examen se llega al siguiente del periodo con un clic.

## 9. Zoom y número de página en el visor de PDF · P2 · L

**Qué pasa:** `PdfViewer.jsx` ajusta las páginas al ancho de la pantalla. En el celular las fórmulas y subíndices quedan muy pequeños, y no hay zoom propio: el zoom con dos dedos agranda toda la página, menú incluido. Tampoco se ve en qué página va el estudiante ni cuántas faltan. Además dibuja todas las páginas de una vez, lo que en un PDF largo pesa en celulares modestos.

**Propuesta:** barra flotante con − / + (zoom del visor, con desplazamiento horizontal) e indicador "Página 2 de 5". Dibujar solo las páginas cercanas a la pantalla (`IntersectionObserver`).

**Listo cuando:** en un celular se puede leer un subíndice sin hacer zoom en todo el sitio, y siempre se ve la página actual.

## 10. La descripción del sitio todavía promete "paso a paso" · P3 · S

**Qué pasa:** el `<meta name="description">` de `index.html` dice "…con exámenes anteriores del TEC y soluciones paso a paso". El paso a paso se quitó el 27/10/2026, pero ese texto es el que muestran Google y WhatsApp al compartir el enlace.

**Propuesta:** "Exámenes anteriores de Ecuaciones Diferenciales del TEC, para ver en línea o descargar en PDF." Aprovechar para agregar etiquetas Open Graph (título, descripción e imagen) para que el enlace se vea bien al compartirlo.

## 11. "Descargar" en la lista baja la solución sin avisar · P3 · S

**Qué pasa:** en `ExamTypeList.jsx`, si un examen solo tiene la versión con solución, "Descargar" baja esa versión. El estudiante que quería practicar sin ver la respuesta se la encuentra.

**Propuesta:** en ese caso, que el enlace diga "Descargar (con solución)". Opcionalmente, una etiqueta en la fila que diga qué versiones hay ("Enunciado", "Con solución").

## 12. Los años están escritos a mano en el código · P3 · S

**Qué pasa:** `YEARS = [2023, 2024, 2025, 2026]` en `examOptions.js`. En 2027 los exámenes nuevos no van a aparecer en los filtros hasta que alguien cambie el código. El panel de administración usa la misma lista.

**Propuesta:** generar la lista desde 2023 hasta el año actual, o tomarla de los periodos que tienen exámenes (ticket 4).

## 13. Dos enlaces iguales por fila en la lista · P3 · S

**Qué pasa:** cada fila tiene dos enlaces al mismo examen: el nombre y "Ver examen". Con el teclado o con lector de pantalla, cada examen cuesta dos paradas y se anuncia dos veces.

**Propuesta:** hacer clicable toda la fila con un solo enlace y dejar "Descargar" como segunda acción. De paso, la fila completa sirve como zona de toque en el celular.

## 14. Textos pendientes del pie de página · P3 · S

**Qué pasa:** `Footer.jsx` tiene dos `TODO(copy)`: confirmar si el aviso "© 2026 Instituto Tecnológico de Costa Rica. Todos los derechos reservados." es correcto, y la línea genérica "Plataforma educativa con fines académicos · v1.0".

**Propuesta:** confirmarlo con el profesor. Si el sitio no es oficial del TEC, cambiar el aviso para no dar a entender que lo es.

---

### Fuera de tickets (mantenimiento)

- `framer-motion` y `zustand` están en `package.json` pero ningún archivo los usa. Se pueden quitar.
- El JavaScript principal pesa unos 500 KB sin comprimir (React, router y Supabase). Funciona, pero conviene vigilarlo si se agregan librerías.
