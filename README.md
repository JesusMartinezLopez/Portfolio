# Portfolio profesional de Jesús Martínez López

Portfolio en español de Jesús Martínez López, Full Stack & AI Developer en Albacete. La portada reúne proyectos, especialidades y trayectoria. Los cinco casos de estudio documentan el producto en producción, los ejercicios formativos y el proyecto personal en desarrollo.

## Stack y requisitos

- Node.js 24 recomendado para instalar y desplegar. Las dependencias de desarrollo incluyen Node.js 24.22.3, que npm utiliza para ejecutar los scripts del proyecto.
- npm y el archivo de bloqueo versionado.
- Next.js App Router, React, TypeScript estricto y Tailwind CSS 4.
- Motion for React, CSS y SVG para las animaciones y diagramas. Geist Sans y Geist Mono se sirven localmente. Lucide y Simple Icons aportan la iconografía.

## Desarrollo local

```bash
npm ci
npm run dev
```

La aplicación de desarrollo se abre en [localhost:3000](http://localhost:3000). Para ejecutar la compilación de producción en local:

```bash
npm run build
npm start
```

Si actualizas una copia que ya tenía el servidor de desarrollo abierto, detenlo con `Ctrl+C`, ejecuta `npm ci` y vuelve a iniciar `npm run dev`. Puedes comprobar la versión local con `npm exec --offline -- node --version`.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `app/` | Rutas, layout, metadatos, sitemap, robots, imagen social y hojas de estilos. |
| `components/layout/` | Navegación responsive y pie de página. |
| `components/sections/` | Secciones de la portada. |
| `components/hero/`, `components/visuals/` | Red tecnológica, banda de logotipos y diagramas. |
| `components/projects/` | Filtros, tarjetas, visualizaciones y plantilla del caso de estudio. |
| `data/` | Datos profesionales, tecnológicos y de proyectos. |
| `hooks/`, `lib/` | Detección de sección activa y configuración SEO. |
| `public/cv/` | CV descargable. |
| `tests/` | Pruebas de navegador y accesibilidad automatizada. |

El contenido se renderiza con Server Components. Los filtros, la navegación activa, el control de animaciones, el revelado al desplazarse y el portapapeles usan componentes cliente. Las cinco rutas de proyectos se prerenderizan desde el mismo catálogo.

## Actualización del contenido

- **Datos personales y redes.** Edita `data/portfolio.ts` para cambiar el correo, la ubicación, la disponibilidad y los perfiles. Usa una cadena vacía para ocultar el enlace de una red hasta disponer de su URL.
- **CV.** Sustituye el PDF de `public/cv/`. Si cambia el nombre del archivo, actualiza `portfolio.cv` y la expectativa de nombre en la prueba de descarga.
- **Proyectos.** Modifica `data/projects.ts`. Usa un slug único, asigna una categoría y el estado real, elige una representación visual y añade la URL externa cuando esté disponible. La ruta, los metadatos y el sitemap se generan desde esos datos.
- **Tecnologías.** Actualiza `data/technologies.ts` para cambiar la banda o las categorías. Amplía el registro de `components/ui/TechnologyIcon.tsx` cuando haya un logotipo disponible.
- **Trayectoria.** Edita la experiencia, formación y certificaciones en `data/profile.ts`.
- **Diseño.** Ajusta los tokens de color, dimensiones y tipografía en `app/globals.css`, las secciones en `app/sections.css` y las visualizaciones de proyectos en `app/projects.css`.

## Despliegue

1. Importa el repositorio en un host de Next.js, como Vercel, y elige Node.js 24. En un VPS, instala Node.js y ejecuta la aplicación con un gestor de procesos y un proxy HTTPS.
2. Configura `SITE_URL` con el origen definitivo, incluido `https://`. En local puedes copiar `.env.example` a `.env.local`.
3. Ejecuta `npm ci` y `npm run build`. En un servidor Node, inicia con `npm start`. En Vercel se usa la detección del framework.
4. Comprueba el dominio, las rutas de proyectos, el PDF y `/sitemap.xml` después del despliegue. Con `SITE_URL` también se emiten los enlaces canónicos y las URL absolutas de las tarjetas sociales.

El contacto utiliza el cliente de correo y la API de portapapeles. Para copiar el correo en producción se requiere HTTPS. El proyecto funciona sin base de datos, claves API ni servicios de analítica.

## Pruebas

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
npm audit
```

Playwright prueba la compilación de producción en el puerto 3100. Cubre rutas, filtros, navegación por teclado, menú móvil, descarga del PDF, portapapeles, pausa y movimiento reducido, metadatos y ocho anchos de pantalla. Axe revisa la portada y el caso de Proxifix en dos tamaños. Para usar Chrome instalado, establece `PLAYWRIGHT_CHANNEL=chrome`. Para guardar capturas, establece `PORTFOLIO_SCREENSHOTS` con una carpeta de salida.

## Configuración pendiente

- Establecer `SITE_URL` cuando se confirme el dominio. El sitemap local se entrega vacío hasta que exista un origen público.
- Incorporar capturas verificadas si se facilitan. Los gráficos actuales están rotulados como representaciones conceptuales.
- Verificar el estado operativo de las valoraciones de Proxifix antes de describirlas como una funcionalidad disponible.
