# Kiné Norte

Landing y marca de Kiné Norte, un consultorio **ficticio** de kinesiología y rehabilitación deportiva en Rosario. La página busca que la persona reserve su primera evaluación por WhatsApp.

Publicada en https://nahuelmosse.github.io/kine-norte/. La marca (el gato que se estira, los colores y cómo se aplica) está en https://nahuelmosse.github.io/kine-norte/marca/.

Es HTML, CSS y JavaScript sin build, en `site/`. Todas las rutas son relativas, así que funciona bajo el subpath de GitHub Pages. Se diseña desde 390 px.

## Qué es de ejemplo

- El consultorio no existe. No hay dirección, teléfono, precios ni obras sociales inventadas: la página los deriva al chat.
- Los botones de WhatsApp abren la aplicación con el mensaje escrito y sin destinatario. El número va en `data-whatsapp`, en el `<body>` de `site/index.html`.
- Las fotos y las aplicaciones de la marca están generadas con IA: no son un consultorio, pacientes ni profesionales reales.

Las tipografías son Fredoka y Rosario, con licencia SIL Open Font License (`site/assets/fonts/*-OFL.txt`).

## Tests

```sh
npm install
npx playwright install chromium
npx playwright test
```

Levantan la página con `apps/e2e/serve.mjs`, en la raíz y bajo `/kine-norte/`. Con `APP_URL` corren contra otra dirección.
