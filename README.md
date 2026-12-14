# Fernando Artacho · Arquitectura e Interiorismo

Demo S0 de la propuesta de Kore: web de estudio de arquitectura en español e inglés, con portal de cliente estático incluido como vista previa del Sprint 3.

> **Demo, no producción.** Todos los datos, proyectos, clientes, documentos y precios son ficticios. El formulario valida en el navegador y simula el envío: no se manda ningún correo. El portal no tiene autenticación real.

## Cómo ejecutarlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>. La raíz redirige a `/es`.

Para probar la compilación de producción:

```bash
npm run build
npm start
```

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/es`, `/en` | Home: hero, manifiesto, índice de proyectos, antes/después, servicios, testimonio y CTA |
| `/es/proyectos`, `/en/proyectos` | Índice completo con filtros por estancia y estilo |
| `/es/proyectos/[slug]` | Ficha de proyecto: datos, galería, antes/después y siguiente proyecto (18 fichas, 9 por idioma) |
| `/es/estudio`, `/en/estudio` | Estudio, proceso de trabajo, valores y equipo |
| `/es/servicios`, `/en/servicios` | Cuatro servicios, alcance y proceso |
| `/es/contacto`, `/en/contacto` | Datos del estudio, FAQ y formulario cualificado simulado |
| `/portal` | Vista previa del portal de cliente (solo español, `noindex`) |
| `/sitemap.xml`, `/robots.txt` | SEO técnico; `/portal` excluido |

## Guion de demo (10 minutos)

1. **0:00 — Home (`/es`).** Hero editorial, manifiesto y cifras del estudio. Bajar al índice de proyectos y pasar el ratón por las filas: la imagen previa cambia. Mostrar el antes/después arrastrando el divisor.
2. **2:00 — Proyectos (`/es/proyectos`).** Filtrar por «Cocina» y por «Mediterráneo»; explicar que el contenido vive en `content/projects.ts` y que en S1 se sustituye por Sanity sin tocar el diseño.
3. **4:00 — Ficha (`/es/proyectos/piso-justicia`).** Datos del proyecto, galería y comparador antes/después. Señalar el enlace al siguiente proyecto y las migas de navegación.
4. **5:30 — Estudio y servicios.** Proceso en cuatro fases y valores. Es la parte que responde a «cómo trabajamos» sin convertirlo en una página corporativa genérica.
5. **7:00 — Contacto (`/es/contacto`).** Enviar el formulario vacío para ver la validación; rellenarlo y mostrar el estado de éxito. Recordar que el envío real (Resend + Turnstile + aviso legal) llega en S1.
6. **8:30 — Portal (`/portal`).** Fases, porcentaje de obra, fotos, documentos y aprobaciones. Aprobar una solicitud: el estado y la fecha cambian al instante. Es un mockup del S3 con datos ficticios.
7. **9:30 — Inglés y móvil.** Cambiar a `/en` (contenido traducido y `hreflang`) y abrir el menú móvil. Cerrar con el estado del proyecto y los siguientes pasos.

## Estructura

```
app/
  (site)/[locale]/…      web pública con layout raíz por idioma
  (portal)/portal/…      portal de cliente (layout raíz propio, noindex)
  globals.css            tokens de diseño Tailwind v4 (@theme)
  fonts.ts               Instrument Serif + Inter Tight
  sitemap.ts, robots.ts
components/              Header, Footer, ProjectList/Grid, BeforeAfter, ContactForm, PortalApprovals…
content/                 diccionarios ES/EN, proyectos, datos del estudio
lib/                     i18n y metadatos/SEO
public/img/              fotografías de demostración
```

## Dirección de arte

- Paleta: hueso `#F5F1EA`, papel `#FFFDF9`, tinta `#17150F`, arcilla `#A9552F`, oliva `#5C6152`, línea `#DAD3C7`.
- Tipografía: Instrument Serif para titulares; Inter Tight para interfaz y texto.
- Retícula editorial de 12 columnas, esquinas rectas, secciones numeradas y microtipografía en versalitas.
- Movimiento contenido: `IntersectionObserver` propio, sin librerías de animación.
- Imágenes locales con `next/image` (AVIF/WebP en producción) y sin dependencias de CDN en tiempo de ejecución.

## Límites conocidos (y siguiente paso)

| Ahora (S0) | Producción (S1–S3) |
| --- | --- |
| Proyectos en TypeScript | Sanity con esquemas y vista previa |
| Formulario simulado | Resend + Turnstile + doble opt-in y aviso legal |
| Portal estático en español | Supabase Auth, Storage privado y RLS por cliente |
| Textos ES/EN en diccionarios | Contenido traducido desde el CMS |
| Dominio de ejemplo `demo.fernandoartacho.es` | Dominio real, analítica sin cookies y Search Console |

## Créditos

Fotografías de [Unsplash](https://unsplash.com) para uso de demostración. Sustituir por el archivo fotográfico del estudio antes de publicar. Tipografías servidas por Google Fonts a través de `next/font`.

---

Kore · Demo S0 · Diciembre 2026
