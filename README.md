# Hoops English

App para aprender inglés leyendo sobre la NBA, pensada para un niño de 10 años en una tableta.
Funciona como app instalable (PWA): se añade a la pantalla de inicio, guarda el avance en el propio dispositivo y funciona sin conexión.

## Instalar en la tableta

1. Abre la web del repositorio publicada en GitHub Pages.
2. **Android (Chrome):** menú ⋮ → «Instalar aplicación» o «Añadir a pantalla de inicio».
   **iPad (Safari):** botón Compartir → «Añadir a pantalla de inicio».
3. Ábrela siempre desde ese icono. En iPad, el icono y Safari guardan cada uno su propio avance.

El avance no sale del dispositivo. Para pasarlo a otra tableta: Zona de adultos → Copia del progreso → Exportar / Importar.

## Cómo llega el contenido nuevo

- Todo el contenido semanal está en `packs.json`. La app lo descarga al abrirse; no hace falta tocar `index.html`.
- Una tarea programada de Claude prepara cada domingo un pack nuevo, lo valida y lo sube a este repositorio.
- Antes de subir nada: `node tools/validate_packs.js` (usa el mismo motor que la app y sale con error si algo no cuadra).
- Se conservan como mucho los 26 packs más recientes.

Normas del contenido: textos originales (como mucho una cita breve por lectura), sin imágenes, enlaces solo a `https://www.nba.com/`, temas aptos para un niño.

## Cambiar el código de la app

El código está en `src/`. Después de cambiarlo: `python3 tools/build.py` (regenera `index.html` y `sw.js`) y `node tools/validate_packs.js`.

| Archivo | Qué es |
|---|---|
| `src/content.js` | Contenido base: jugadores, expresiones, lecturas, trucos |
| `src/engine.js` | Motor: repaso espaciado, ejercicios, validación de packs |
| `src/app.js` | Interfaz |
| `src/style.css`, `src/fonts.css` | Estilos y fuentes (alojadas aquí, sin Google Fonts) |
| `src/sw.template.js` | Service worker: sin conexión y contenido al día |
| `packs.json` | Contenido semanal |

Fuentes: Big Shoulders Display y Nunito, con licencia SIL Open Font License (ver `fonts/`).
