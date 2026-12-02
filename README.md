# ImpulsaWeb

Landing page hecha con Next.js y preparada para desplegarse en Cloudflare Workers mediante vinext.

## Requisitos

- Node.js 22.18 o superior
- pnpm 10.15.0
- Una cuenta de Cloudflare para el despliegue

## Desarrollo local

```bash
pnpm install
pnpm dev:vinext
```

El servidor de vinext abre en `http://localhost:3001`. Los comandos originales de Next.js (`pnpm dev` y `pnpm build`) siguen disponibles.

## Build y despliegue en Workers

```bash
pnpm build:vinext
pnpm deploy:vinext
```

El primer despliegue pedirá iniciar sesión en Cloudflare. El Worker se llama `landing-company` y está definido en `cloudflare.config.ts`. El comando de despliegue publica el sitio; ejecútalo solo cuando quieras hacerlo público.

La aplicación ya puede añadir rutas de servidor dentro de `app/api/` para procesar solicitudes desde el mismo dominio. El formulario de contacto aún usa `mailto:`; para recibir mensajes directamente hay que implementar una ruta de servidor y conectar un servicio de correo. Las credenciales se guardan como secretos del Worker, nunca en el código del navegador.

vinext está en beta. Antes de usar funciones nuevas de Next.js, comprueba su compatibilidad en la [guía de Cloudflare](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).
