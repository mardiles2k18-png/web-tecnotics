# Graph Report - web-tecnotics  (2026-12-10)

## Corpus Check
- 57 files · ~13,545 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .bat 2, .cmd 2)

## Summary
- 340 nodes · 573 edges · 30 communities (18 shown, 12 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `29a56693`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- tienda/page.tsx
- actions.ts
- package.json
- compilerOptions
- with
- digitalcode.ts
- web-tecnotics — instrucciones para los agentes
- sync-prices.yml
- Tecnotics Platform - Manual Maestro v0.1
- web-tecnotics
- Roadmap
- tienda/page.tsx
- Arquitectura inicial
- web-tecnotics
- Identidad visual Tecnotics
- Estado actual
- allowBuilds
- Bitácora de sesiones
- Decisiones
- next.config.mjs
- CLAUDE.md
- diseno/README.md
- ideas/README.md
- investigacion/README.md
- planes/README.md
- guardar.sh
- postcss.config.mjs
- visits/route.ts

## God Nodes (most connected - your core abstractions)
1. `getDb()` - 20 edges
2. `next` - 19 edges
3. `requireAdmin()` - 16 edges
4. `compilerOptions` - 16 edges
5. `web-tecnotics — instrucciones para los agentes` - 12 edges
6. `loginAction()` - 11 edges
7. `AdminFlash()` - 11 edges
8. `Footer()` - 10 edges
9. `Header()` - 9 edges
10. `SectionHeading()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `MonitorSistemaPage()` --calls--> `StockBadge()`  [EXTRACTED]
  src/app/tienda/monitor-de-sistema/page.tsx → src/components/StockBadge.tsx
- `MonitorSistemaPage()` --calls--> `getProduct()`  [EXTRACTED]
  src/app/tienda/monitor-de-sistema/page.tsx → src/lib/store.ts
- `TiendaPage()` --calls--> `Footer()`  [EXTRACTED]
  src/app/tienda/page.tsx → src/components/Footer.tsx
- `TiendaPage()` --calls--> `Header()`  [EXTRACTED]
  src/app/tienda/page.tsx → src/components/Header.tsx
- `TiendaPage()` --calls--> `SectionHeading()`  [EXTRACTED]
  src/app/tienda/page.tsx → src/components/SectionHeading.tsx

## Import Cycles
- None detected.

## Communities (30 total, 12 thin omitted)

### Community 0 - "tienda/page.tsx"
Cohesion: 0.09
Nodes (30): lucide-react, next, localBusinessSchema, metadata, contactCards, HomePage(), promises, metadata (+22 more)

### Community 1 - "actions.ts"
Cohesion: 0.10
Nodes (48): changePasswordAction(), go(), loginAction(), logoutAction(), registerSaleAction(), saveProductAction(), text(), voidSaleAction() (+40 more)

### Community 2 - "package.json"
Cohesion: 0.05
Nodes (47): dependencies, cheerio@^1.2.0, framer-motion@^11.5.4, lucide-react@^0.468.0, next@^15.0.3, pg@^8.13.1, react@^19.0.0, react-dom@^19.0.0 (+39 more)

### Community 3 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 4 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, workflow_dispatch (+8 more)

### Community 5 - "digitalcode.ts"
Cohesion: 0.20
Nodes (15): dynamic, GET(), isAuthorized(), maxDuration, runtime, CATEGORY_OVERRIDES, extractTotalPages(), fetchHtml() (+7 more)

### Community 6 - "web-tecnotics — instrucciones para los agentes"
Cohesion: 0.11
Nodes (17): Agentes del equipo, Al cerrar la sesión ("cerramos sesión"), Al empezar una sesión ("vamos a web-tecnotics" o "ponte al día"), Cómo hablar con el usuario, Datos técnicos, Delegar por consola con el nivel elegido (Simon_plus), Encargos de Simon, Equipo (roles) (+9 more)

### Community 7 - "sync-prices.yml"
Cohesion: 0.17
Nodes (11): jobs, sync, name, on, schedule, workflow_dispatch, cron, name (+3 more)

### Community 8 - "Tecnotics Platform - Manual Maestro v0.1"
Cohesion: 0.25
Nodes (7): Identidad, Modulos futuros, Objetivo general, Publico objetivo, Tecnotics Platform - Manual Maestro v0.1, Version 0.1, Vision

### Community 9 - "web-tecnotics"
Cohesion: 0.29
Nodes (6): Alcance, De qué se trata, Objetivo de la primera versión, Reparto de trabajo entre agentes, Tecnologías, web-tecnotics

### Community 10 - "Roadmap"
Cohesion: 0.29
Nodes (6): Roadmap, v0.1 - Fundacion, v0.2 - Contenido y captacion, v0.3 - Operacion interna, v0.4 - Gestion avanzada, v0.5 - Diferenciadores

### Community 11 - "tienda/page.tsx"
Cohesion: 0.15
Nodes (18): categoryIcon, dynamic, getCoverColorClass(), getEditionLabel(), getFamilyLabel(), getProductBlurb(), getProducts(), metadata (+10 more)

### Community 12 - "Arquitectura inicial"
Cohesion: 0.33
Nodes (5): Arquitectura inicial, Capas, Principios, Rutas futuras sugeridas, Rutas v0.1

### Community 13 - "web-tecnotics"
Cohesion: 0.33
Nodes (5): Comandos, Estructura inicial, Licencia, Stack, web-tecnotics

### Community 14 - "Identidad visual Tecnotics"
Cohesion: 0.40
Nodes (4): Assets oficiales, Identidad visual Tecnotics, Paleta inicial, Uso actual

### Community 15 - "Estado actual"
Cohesion: 0.40
Nodes (4): Bloqueos o dudas abiertas, En qué estamos, Estado actual, Próximos pasos

### Community 16 - "allowBuilds"
Cohesion: 0.50
Nodes (3): allowBuilds, sharp, unrs-resolver

### Community 29 - "visits/route.ts"
Cohesion: 0.33
Nodes (6): redis@^6.2.1, redis, dynamic, GET(), getClient(), runtime

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `tienda/page.tsx` to `actions.ts`, `package.json`, `digitalcode.ts`, `tienda/page.tsx`, `visits/route.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `tienda/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09468599033816426 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `tienda/page.tsx` to `package.json`, `tienda/page.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10403272939801286 - nodes in this community are weakly interconnected._
- **Why does `getDb()` connect `actions.ts` to `tienda/page.tsx`, `digitalcode.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.050980392156862744 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._