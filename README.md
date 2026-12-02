# Toma Uno

Editor de guiones de cine y televisión que funciona en el navegador y se instala como app (PWA) en Mac, Windows, iPhone, iPad y Android.

**Abrir la app:** https://danichinglan.github.io/toma-uno/

## Qué incluye
- Formato estándar: Courier 12, encabezado, acción, personaje, paréntesis, diálogo, transición y plano.
- Enter y Tab para cambiar de elemento; atajos ⌘1–⌘7 y muchos más (⌘/ muestra la lista).
- Autocompletado de personajes, lugares, momentos del día y transiciones.
- Navegador de escenas con reordenación arrastrando, números de escena y cortes de página.
- Portada, buscar y reemplazar, fuente y tamaño, resaltado de personajes por colores.
- Exporta a PDF, Final Draft (.fdx), Fountain y texto; abre .fdx y .fountain.
- Separatas por escenas e informes de escenas, personajes y localizaciones (PDF y CSV).
- Funciona sin conexión una vez abierta.

## Instalar
- **Chrome / Edge (Mac o Windows):** botón «Instalar» de la barra de direcciones o del propio Toma Uno.
- **Safari en Mac:** Archivo › Añadir al Dock.
- **iPhone / iPad:** Safari › Compartir › Añadir a pantalla de inicio.
- **Android:** Chrome › Instalar app.

## Dónde se guardan los guiones
El borrador en curso se guarda automáticamente en el navegador de cada dispositivo. Para tener una copia, usa **Guardar (⌘S)**: genera un archivo .fdx. En Chrome eliges la carpeta y los siguientes ⌘S sobrescriben ese mismo archivo; en Safari se descarga en Descargas. Ningún guion se sube a internet.

## Publicar en GitHub Pages
1. Sube estos archivos a la raíz de un repositorio público.
2. En el repositorio: **Settings › Pages › Build and deployment › Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
3. En un minuto la app estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Al publicar cambios, sube también una nueva `VERSION` en `sw.js` para que los dispositivos instalados se actualicen.
