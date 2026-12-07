# Pulso Abierto

Aplicación web para consultar los precios en USD de Bitcoin, Ethereum y Solana en CoinGecko. Permite filtrar la consulta, abrir el detalle de cada moneda y guardar favoritos en el navegador.

## Tecnologías

React, TypeScript, Vite, React Router, Zustand y Zod. Las pruebas se ejecutan con Vitest y Testing Library.

## Instalación y ejecución

Requiere Node.js 22.12 o posterior de la serie 22, o Node.js 24 o posterior, y pnpm. Ejecuta estos comandos desde la raíz del proyecto.

| Acción | Comando |
| --- | --- |
| Instalar dependencias | `pnpm install --frozen-lockfile` |
| Iniciar el servidor de desarrollo | `pnpm run dev` |
| Ejecutar las pruebas | `pnpm run test` |
| Generar el build de producción | `pnpm run build` |
| Comprobar el build localmente | `pnpm run preview` |

Las pruebas usan respuestas simuladas. La aplicación consulta la API pública de CoinGecko y no requiere variables de entorno. El proyecto no incluye un script de lint.

## Mejora de mantenibilidad

La ruta de detalle se escribía por separado en el enlace de cada tarjeta y en la configuración del router. Ahora ambos usan el mismo patrón, definido en `src/routes.ts`. Las tarjetas generan la URL con `generatePath`. Las pruebas pasaron antes y después del cambio. En el build también se comprobó que el enlace abre el detalle y que se puede regresar al listado.

## Despliegue en Vercel

`vercel.json` configura Vite, el comando `pnpm run build`, la carpeta de salida `dist` y la reescritura a `index.html` para abrir o recargar rutas de detalle con React Router.

[Abrir Pulso Abierto en Vercel](https://pulso-abierto-alpha-five.vercel.app/).

## Verificación final

- Fecha de verificación local: 6 de diciembre de 2026.
- Pruebas: 12 aprobadas en 3 archivos.
- Build: TypeScript y Vite completaron la compilación y generaron `dist`.
- Preview: Chrome a 1366 y 390 px. CoinGecko devolvió HTTP 200 y se mostraron las tres cotizaciones. Se comprobó la validación del formulario, el filtro de favoritos, la navegación, la recarga del detalle y la persistencia. No hubo errores bloqueantes en la consola.
- Producción: Vercel desplegó el commit `20d4d6c` desde la rama `main` de GitHub. El 6 de diciembre de 2026 se verificaron la consulta real a CoinGecko, el formulario, la navegación, la apertura directa y recarga del detalle y los favoritos en Chrome a 1366 y 390 px. La consola no registró errores durante estos recorridos.
