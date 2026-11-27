# Tecnotics Platform

**Creado:** 2026-11-26 · **Repositorio:** https://github.com/mardiles2k18-png/tecnotics-platform (privado)

## De qué se trata

Plataforma web oficial de Tecnotics: sitio corporativo, ecommerce, sistema de clientes, órdenes de trabajo, laboratorio arcade e integración con IA.

## Objetivo de la primera versión

Por definir en la primera sesión

## Alcance

- Incluye: (por definir)
- No incluye: (por definir)

## Tecnologías

Next.js, React, TypeScript, Tailwind CSS, PostgreSQL. Hosting real: servidor
propio en Hetzner (no Vercel; ver "Dónde está publicado").

## Dónde está publicado

- **Dominio:** https://tecnotics.cl. Los DNS están en **Cloudflare** (nameservers
  `mckenzie` y `mike.ns.cloudflare.com`), que también hace de proxy/CDN.
- **Servidor:** **Hetzner Cloud** (Alemania), proyecto "Default" de la cuenta de
  Tecnotics. Costo aproximado: US$ 21 al mes, cobrado a tarjeta de crédito
  (factura de octubre 2026: US$ 21,09).
- **Cómo se sirve:** Cloudflare → **Caddy** (proxy inverso en el servidor) →
  Next.js (`next start`, puerto 3000).
- **Tareas automáticas:** GitHub Actions (`.github/workflows/sync-prices.yml`)
  llama a `https://tecnotics.cl/api/cron/sync-prices` cada 6 horas para
  actualizar los precios de licencias.
- **Pendiente de documentar:** tipo de servidor en Hetzner, cómo se despliega una
  versión nueva, dónde vive la base de datos (`DATABASE_URL`) y quién tiene acceso.

## Reparto de trabajo entre agentes

Por defecto los dos pueden hacer cualquier tarea, por turnos. Si conviene
especializarlos, escríbelo aquí (por ejemplo: Claude diseña y revisa, Codex
implementa y prueba).
