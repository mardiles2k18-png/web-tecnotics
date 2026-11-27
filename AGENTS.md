# web-tecnotics — instrucciones para los agentes

Código de **https://tecnotics.cl**. Es un cliente del estudio Tecnotics.

**La memoria, el método y el registro de cambios NO están aquí**, sino en la
central privada `tecnotics-platform`. Lo normal es trabajar con el chat abierto
en la central, que clona este repositorio en `sitios/tecnotics/`. Antes de
cambiar algo, lee en la central:

- `AGENTS.md` y `docs/metodologia/web.md`
- `clientes/tecnotics/web.md` y `clientes/tecnotics/bitacora.md`

Al terminar, anota el cambio en `clientes/tecnotics/bitacora.md` de la central.

## Reglas de este repositorio

- Commits pequeños que empiezan con `[claude]`, `[codex]` o `[gemini]`.
- **Cada push a `main` publica la página en producción** (`.github/workflows/deploy.yml`):
  compila y prueba antes de subir, y revisa https://tecnotics.cl después.
- Nunca claves ni `.env` en el repositorio.
- No reescribas el historial (`push --force`, `rebase` de lo ya subido).

## Técnica

- Next.js, React, TypeScript, Tailwind CSS, PostgreSQL (`DATABASE_URL`).
- Ejecutar: `pnpm install` y `pnpm dev` (http://localhost:3000). Compilar: `pnpm build`.
- Publicación: GitHub Actions → SSH al servidor Hetzner → `pnpm build` →
  `systemctl restart tecnotics-web`.
- Precios de licencias: `sync-prices.yml` cada 6 horas.
- Identidad visual: `docs/brand.md` (y la skill `marca-tecnotics` de la central).
- Arquitectura y roadmap: `docs/architecture.md`, `docs/roadmap.md`.
