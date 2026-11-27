# Propuesta: Tecnotics Platform como estudio web y publicitario

**Fecha:** 2026-11-26 · **Autor:** Claude (jefe de proyecto) · **Estado:** propuesta, espera aprobación del usuario

## 1. Qué cambia

Hoy `tecnotics-platform` es **una página web**: tecnotics.cl.

Mañana será **la central de un estudio**. Desde aquí Claude, Codex y Gemini
diseñan, programan, publican y mantienen páginas web para empresas, pymes y
personas. También hacen la publicidad de esas páginas para la web y las redes
sociales.

| Antes | Después |
|---|---|
| 1 repositorio = 1 página (tecnotics.cl) | 1 repositorio central + 1 repositorio por página |
| El código de tecnotics.cl vive aquí | tecnotics.cl pasa a ser un cliente más (`web-tecnotics`) |
| La memoria habla de una página | La memoria registra clientes, páginas, servidores y campañas |
| 4 roles | 6 roles, con publicista y administrador de servidores |

## 2. Cómo se organiza

### 2.1 Repositorios en GitHub (todos en la cuenta del usuario)

```
tecnotics-platform        ← LA CENTRAL (privado). Método, skills, clientes, registro.
web-tecnotics             ← código de tecnotics.cl
web-<cliente>             ← código de cada página nueva (privado)
plantilla-web             ← página base para empezar rápido cada proyecto nuevo
```

- **Nombre de cada página:** `web-<nombre-corto-del-cliente>`, por ejemplo
  `web-panaderia-lucia`.
- **La central no guarda código de páginas**, solo el registro, las decisiones,
  la identidad y la publicidad de cada cliente.
- **Todo es privado**, porque la central tendrá datos de clientes.
  Ojo: hoy `tecnotics-platform` es **público**.

### 2.2 Carpetas en el computador

```
Proyectos/tecnotics-platform/          ← se abre el chat aquí, siempre
├── AGENTS.md                          ← reglas del estudio (las 3 IAs)
├── docs/                              ← memoria del estudio (como hoy)
│   └── metodologia/                   ← el método paso a paso (sección 3)
├── clientes/
│   ├── README.md                      ← tabla de todos los clientes y páginas
│   └── <cliente>/
│       ├── ficha.md                   ← datos de la empresa y contacto
│       ├── identidad/                 ← logo, colores, tipografía, misión/visión
│       ├── web.md                     ← repositorio, dominio, servidor, estado
│       ├── bitacora.md                ← historial de cambios de ESE cliente
│       └── publicidad/<campaña>/      ← campañas y piezas para redes
├── servidores/
│   ├── README.md                      ← qué servidores hay y qué páginas tienen
│   └── hetzner-principal.md           ← cómo está armado (sin claves)
├── plantillas/                        ← cuestionarios, cotización, checklists
└── sitios/                            ← copias de trabajo de cada web-<cliente>
    └── <cliente>/                       (no se suben a la central: cada una
                                          se guarda en su propio repositorio)
```

**Por qué `sitios/` va dentro de la central:** el chat se abre siempre en el
mismo lugar. Así cualquier IA puede leer el método y el registro y, en la
misma sesión, programar la página del cliente. Esa carpeta está en
`.gitignore`: el código se sube a `web-<cliente>`, no a la central.

## 3. La metodología: 8 fases por página web

Cada fase tiene: **quién la hace**, **qué se le pregunta al usuario**, **qué
archivo deja** y **cuándo está lista**. Nunca se salta una fase. Si el
cliente ya tiene algo (por ejemplo, el logo), la fase queda "hecha por el
cliente" y se registra.

| # | Fase | Rol | Qué se le pregunta al usuario | Deja | Lista cuando |
|---|---|---|---|---|---|
| 0 | **Ingreso** | Jefe de proyecto | Nombre de la empresa, rubro, contacto, para cuándo | `clientes/<c>/ficha.md` y fila en `clientes/README.md` | El cliente existe en el registro |
| 1 | **Descubrimiento** | Jefe + Investigador | El cuestionario (sección 4), por bloques | `ficha.md` completa + revisión de la competencia | No quedan preguntas sin responder |
| 2 | **Identidad** | Diseñador | ¿Tiene logo, colores, tipografía? Si no, se elige entre 2–3 propuestas | `identidad/`: logo, paleta, tipografía, tono, misión/visión | El usuario aprueba la identidad |
| 3 | **Propuesta y alcance** | Jefe | Qué páginas, qué funciones (tienda, reservas, formulario, blog), presupuesto | `web.md` con mapa del sitio, funciones, hosting recomendado y cotización | El usuario aprueba el alcance |
| 4 | **Diseño** | Diseñador | ¿Te gusta? ¿Qué cambiarías? | Maqueta navegable de portada y página interior | El usuario aprueba la maqueta |
| 5 | **Desarrollo** | Programador | Solo textos o fotos que falten | Repositorio `web-<c>` creado desde `plantilla-web`, con la página programada | Funciona en el computador y pasa las pruebas |
| 6 | **Control de calidad** | Programador | — | Checklist llena: celular, velocidad, SEO, accesibilidad, formularios, seguridad | La checklist está 100 % en verde |
| 7 | **Publicación** | Administrador de servidores | ¿Tiene dominio? ¿Quién lo compra? | Dominio + Cloudflare + servidor + publicación automática + copia de seguridad | La página abre con https en su dominio |
| 8 | **Entrega y mantención** | Jefe | ¿Quién la administrará? | Manual corto de uso + plan de mantención en `web.md` | El cliente recibió accesos y manual |

Después de la fase 8, cada cambio en una página ya publicada es una
**solicitud de cambio**: se anota en `bitacora.md` del cliente, se hace, se
revisa con la checklist corta y se publica.

### 3.1 Publicidad (ciclo propio, para cualquier cliente)

| # | Paso | Deja |
|---|---|---|
| 1 | **Brief:** objetivo, público, canal (web, Instagram, Facebook, TikTok), fechas, oferta | `publicidad/<campaña>/brief.md` |
| 2 | **Concepto:** 2–3 ideas con texto principal y estilo visual; el usuario elige | `concepto.md` |
| 3 | **Piezas:** imágenes y videos en los tamaños de cada red, con textos y hashtags | `piezas/` |
| 4 | **Aprobación** del usuario | Marca en `brief.md` |
| 5 | **Publicación:** la IA prepara todo y **el usuario publica** (las IAs no publican en redes por su cuenta) | Calendario con fechas y enlaces |
| 6 | **Resultado:** alcance y mensajes recibidos, si el usuario los comparte | `resultado.md` |

Siempre se usa la identidad del cliente (`clientes/<c>/identidad/`).

**Herramienta de producción: TECNOTICS-CREATIVE-STUDIO.** Ese proyecto es una
aplicación de Windows (versión 0.2.0) que ya produce afiches en los formatos de
Instagram, Facebook, TikTok, WhatsApp y web. Su video MP4 está en desarrollo.
La central **se apoya en él, pero no se fusionan**, porque son tecnologías
distintas y cada uno avanza a su ritmo:

- **La central decide y registra:** brief, concepto, aprobación, calendario y
  dónde quedó cada pieza.
- **Creative Studio produce:** afiches y videos, a partir de la identidad del
  cliente que guarda la central.
- Lo que Creative Studio aún no hace (por ejemplo, banners para la web) lo
  hacen las IAs directamente.
- Las piezas terminadas se guardan en `clientes/<c>/publicidad/<campaña>/piezas/`.

## 4. El cuestionario del cliente

Se pregunta **por bloques, de a poco**, nunca todo junto. Lo que el usuario no
sepa queda "pendiente" y no bloquea las demás fases.

1. **Empresa:** nombre, rubro, ciudad, años, qué vende o qué servicio da, a quién le vende.
2. **Identidad:** ¿logo? (archivo), ¿colores?, ¿tipografía?, ¿misión, visión y valores?, ¿eslogan?, tono (formal, cercano, juvenil…).
3. **Objetivo de la web:** que la encuentren, vender en línea, recibir pedidos o reservas, mostrar trabajos, dar confianza.
4. **Contenido:** secciones, textos (¿los tiene o los escribimos?), fotos y videos, productos o servicios con precios.
5. **Funciones:** WhatsApp, formulario, tienda, pagos, reservas, blog, panel para editar, varios idiomas.
6. **Presencia actual:** redes sociales, Google Maps, dominio (¿tiene?, ¿cuál?), página anterior.
7. **Referentes:** 2–3 páginas que le gustan y por qué. Competidores.
8. **Negocio:** presupuesto, fecha deseada, quién la mantendrá después.

Plantilla: `plantillas/cuestionario-cliente.md`.

## 5. Servidores: dónde se publica cada página

Regla: **el tipo de página decide el lugar**. La recomendación por defecto es esta:

| Tipo de página | Dónde | Costo |
|---|---|---|
| Informativa o landing, sin panel ni base de datos | **Cloudflare Pages** | Gratis |
| Con panel, base de datos o tienda (como tecnotics.cl) | **El servidor Hetzner actual**, compartido entre varias páginas: cada una con su servicio, su base de datos y su dominio en Caddy | Ya pagado (~US$ 21/mes), se reparte |
| Mucho tráfico o datos delicados | Servidor Hetzner **propio** para ese cliente | Desde ~US$ 5–20/mes, se cobra al cliente |

No se recomienda Vercel: su plan gratis no permite uso comercial.

En `servidores/` queda cómo está armado cada servidor. Además hay
procedimientos paso a paso para: agregar una página nueva, renovar, respaldar,
restaurar y revisar que todo esté bien. **Nunca se guardan claves ni
contraseñas en los repositorios.** Esas van en los "secretos" de GitHub o en
el servidor.

## 6. El equipo (skills)

| Rol | Estado | Para qué |
|---|---|---|
| Jefe de proyecto | existe, se amplía | Lleva las fases, el registro de clientes y las cotizaciones |
| Programador y analista | existe | Construye cada `web-<c>` |
| Diseñador gráfico | existe, se amplía | Identidad de clientes, maquetas y piezas publicitarias |
| Investigador | existe | Competencia, referentes, mejores opciones de hosting |
| **Publicista** | **nuevo** | Campañas, textos que venden, formatos por red, calendario |
| **Administrador de servidores** | **nuevo** | Hetzner, Caddy, Cloudflare, dominios, copias de seguridad, monitoreo |

Procedimientos nuevos (skills que se activan con una frase):

| Skill | Se activa con | Hace |
|---|---|---|
| `nueva-web` | "vamos a crear una página para X" | Fases 0–3: ficha, cuestionario, identidad, alcance |
| `trabajar-en-web` | "hoy trabajamos en la página X" | Lee el registro del cliente, clona o actualiza `sitios/X` y retoma donde quedó |
| `identidad-cliente` | fase 2 | Arma la identidad de un cliente (como `marca-tecnotics`, pero para cualquiera) |
| `control-de-calidad` | fase 6 o antes de publicar | Pasa la checklist |
| `publicar-web` | fase 7 | Dominio, Cloudflare, servidor, publicación automática |
| `campana-publicitaria` | "hagamos publicidad para X" | El ciclo de publicidad (sección 3.1) |

Además se agregan skills externas de código abierto que hagan falta (por
ejemplo, SEO). El investigador las busca y se registran en `FUENTES.md`.

## 7. Frases para empezar un chat

| El usuario dice | La IA hace |
|---|---|
| "Ponte al día" | Lo de hoy: lee el estado y la bitácora y propone qué hacer |
| "Vamos a crear una página para *Panadería Lucía*" | `nueva-web`: crea el cliente y empieza el cuestionario |
| "Hoy trabajamos en la página de *Panadería Lucía*" | `trabajar-en-web`: retoma la fase en que quedó |
| "Hagamos publicidad para *X*" | `campana-publicitaria` |
| "Revisa el servidor" | Administrador: estado, espacio, copias, certificados |
| "¿Cómo vamos?" | Tabla de clientes con fase y próximo paso |
| "Cerramos sesión" | Lo de hoy, más la bitácora del cliente y su registro |

## 8. El registro (lo que pidió el usuario)

- `clientes/README.md`: una fila por página, con cliente, repositorio,
  dominio, servidor, fase y última modificación.
- `clientes/<c>/bitacora.md`: cada creación o cambio de esa página, con fecha,
  IA, qué se hizo y en qué commit de `web-<c>`.
- `docs/BITACORA.md`: el resumen de cada sesión del estudio (como hoy).
- Graphify indexa la central: clientes, método, servidores y publicidad.
  Así, preguntar "¿qué páginas están en el servidor Hetzner?" se responde
  solo con el registro.

## 9. Cómo llegamos ahí (orden de trabajo)

1. **Hacer privado** `tecnotics-platform`. Necesita aprobación del usuario.
2. **Separar tecnotics.cl** a su repositorio `web-tecnotics` sin cortar la
   página:
   - Renombrar este repositorio a `web-tecnotics`. GitHub redirige el nombre
     viejo, y se conservan la publicación automática y sus claves.
   - Ajustar en el servidor la dirección del repositorio, usando la misma
     publicación automática.
   - Recién entonces crear la nueva central `tecnotics-platform` con la memoria
     y las skills. Ahí la central deja de reiniciar tecnotics.cl con cada
     cambio de documentos.
   - Verificar que tecnotics.cl sigue funcionando.
3. **Armar la central:** carpetas, método, plantillas y registro, con
   tecnotics como primer cliente.
4. **Crear las skills nuevas** y los 2 roles nuevos, para Claude, Codex y Gemini.
5. **Crear `plantilla-web`** a partir de lo mejor de tecnotics.cl.
6. **Documentar el servidor Hetzner** en `servidores/`.
7. **Construir el grafo** con `/graphify .`.
8. **Probar el método con un cliente real o de prueba.**

Los pasos 1, 2 y 6 tocan cosas en producción. Se hacen con cuidado, en una
sesión dedicada, y verificando la página al final.

## 10. Decisiones tomadas en esta propuesta

- Una central + un repositorio por página, todos privados y en la cuenta del usuario.
- tecnotics.cl pasa a ser un cliente más.
- Las IAs preparan la publicidad; el usuario la publica.
- Hosting según el tipo de página (sección 5), con el servidor Hetzner actual como base.
- Las copias de trabajo de las páginas viven en `sitios/`, sin subirse a la central.

## 11. Respuestas del usuario (2026-11-26)

1. **Acceso a Hetzner:** sí, el usuario tiene acceso al servidor.
2. **Cotizaciones:** sí, cuando se necesiten. Son opcionales en la fase 3 y se
   hacen con `plantillas/cotizacion.md`. Se guardan en `clientes/<c>/cotizaciones/`.
3. **Publicidad:** el usuario pidió la recomendación de Claude. La central se
   apoya en TECNOTICS-CREATIVE-STUDIO como herramienta de producción, sin
   fusionarlos (ver sección 3.1).
