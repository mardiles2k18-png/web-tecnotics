# Estado actual

**Turno:** Claude
**Última actualización:** 2026-11-26

## En qué estamos

El proyecto se replantea: `tecnotics-platform` pasa de ser la página tecnotics.cl
a ser la **central de un estudio web y publicitario** (un repositorio por cada
página de cliente). Propuesta escrita en
`docs/planes/2026-11-26-estudio-web-diseno.md`, **esperando aprobación del usuario**.

## Próximos pasos

1. Usuario: aprobar o ajustar la propuesta y responder sus 3 preguntas abiertas.
2. Hacer privado el repositorio (hoy es público).
3. Separar tecnotics.cl a `web-tecnotics` sin cortar la página (ver sección 9 de la propuesta).
4. Armar la central: carpetas, método, plantillas, registro de clientes y skills nuevas.
5. Construir el grafo con `/graphify .`.

## Bloqueos o dudas abiertas

- Cada push a `main` de este repositorio publica y reinicia tecnotics.cl en
  Hetzner (`.github/workflows/deploy.yml`). Se resuelve en el paso 3.
