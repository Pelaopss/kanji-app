# Kanji: app de flashcards

App web (PWA) de uso personal para aprender a **leer** kanjis. Se usa en un
iPhone, agregada a la pantalla de inicio desde Safari, y se publica con GitHub
Pages desde la rama `main`: lo que llega a `main` queda en línea en 1 o 2 minutos.

## Con quién trabajas

- Habla español y casi no sabe programar: explica sin tecnicismos.
- La meta principal es la lectura/pronunciación; el significado es secundario.

## Archivos

HTML, CSS y JavaScript simples, sin dependencias ni compilación.

- `index.html`: todas las pantallas (inicio, estudio, final, lista, detalle).
- `style.css`: estilos.
- `app.js`: lógica (repetición espaciada, romaji, alternativas, lista, respaldo).
- `kanji-data.js`: 100 kanjis N5, formas de contar (`COUNTERS`, `MULT`) y `DECKS`.
- `words-data.js`: 100 palabras de uso diario y `WORD_DECKS`.
- `sw.js`: uso sin internet. Busca primero la versión de la red. Si agregas un
  archivo a la app, súmalo a la lista `FILES`.
- `icon-*.png`, `manifest.json`: ícono y nombre de la app.

## Decisiones tomadas

- Romaji según el kana: `jinja`, `koukousei`, `kouchou`, `hachi`, `hyaku`.
- Todo el japonés en tipografía gótica, nunca mincho.
- Orden aleatorio, mezclando nuevos y repasos.
- Kanjis y palabras son secciones aparte, cada una con su progreso.
- Las alternativas incorrectas se parecen a la correcta y nunca son otra lectura
  válida del mismo kanji. Un acierto ahí espacia el repaso 7 días como máximo.
- Solo N5 tiene contenido; N4 a N1 se muestran bloqueados.
- Solo vertical: en horizontal aparece un aviso para girar el teléfono.

## Cuidado con el progreso

El progreso vive en el `localStorage` del iPhone, clave `kanjiApp.v1` (los kanjis
se guardan por su carácter y las palabras como `w:palabra`). No cambies la clave
ni el formato sin convertir los datos antiguos en `loadState()`.

Borrar el ícono del iPhone borra el progreso. El ícono y el nombre solo se
actualizan al volver a agregar la app: antes hay que usar Ajustes → Copiar respaldo.

## Antes de publicar

Prueba en un tamaño de celular (375 × 812) que se abran todas las tarjetas, en
los dos modos, sin errores en la consola.
