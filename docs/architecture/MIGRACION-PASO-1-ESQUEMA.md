# Migración a PostgreSQL (Supabase) — Paso 1: esquema y relaciones

Estado al 2026-12-22. Nota de relevo para continuar el trabajo en otra máquina o en otra sesión.

## Contexto

Todo sale de FileMaker: datos a PostgreSQL en Supabase (una sola base con `tenant_id`), lógica al
backend, interfaz a React. El corte es de golpe; el desarrollo va por pasos. OData se usa solo para
migrar esquema y datos. Orden acordado:

1. Esquema de la base y sus relaciones (este documento).
2. Reestructurar tablas y nombres de atributos donde haga falta.
3. Roles y autenticación con un IdP en Supabase.

Antecedente: [SPIKE-ESPEJO-POSTGRES.md](SPIKE-ESPEJO-POSTGRES.md) (hechos medidos de OData y del espejo).

## Qué hay hecho

Todo en `repgen-backend/scripts/migracion/` (rama `spike/espejo`):

| Archivo | Qué es |
|---|---|
| `esquema.sql`, `restricciones.sql`, `campos.json` | Esquema de las 167 tablas (2,673 campos) y su mapeo por id de campo. Los genera `spike-espejo/e2-generar-esquema.py --todas`. |
| `relaciones.py` → `relaciones.json`, `relaciones.md` | 583 pares de campos unidos con `=` en las 2,973 relaciones de FileMaker. |
| `comprobar-relaciones.py` → `relaciones-comprobadas*.md` | Cada par medido contra los datos: valores distintos y huérfanos. |
| `llaves.py` → `llaves.md` | Llave propuesta por tabla según los datos. |

Resultados con los datos de `DEVELOPER` (1.24 millones de renglones):

- Llaves foráneas (0 contado como vacío): 158 limpias, 67 con huérfanos, 35 uno a uno con huérfanos,
  25 que no son llave foránea, 71 sin datos.
- Llave por tabla: 61 con llave clara, 56 sin llave clara, 50 tablas vacías.
- Quedan fuera del esquema: 30 tablas `zzz*`, 2,108 campos globales, 1,384 campos `zzz*`, 35 sumarios,
  11 cálculos y 10 contenedores (estos últimos irán a almacenamiento de archivos).

## Pendiente (requiere conocer el sistema)

1. Revisar las 56 tablas sin llave clara en `llaves.md`. Varias son limpieza de datos:
   `ventaitm` (1 id repetido), `contbanco_itm` (movimiento 5305 duplicado, ROWID 963955 y 963956),
   `venta` (14 sin `id_venta`), `contingreso_itm` (5 sin id), `barril` e `inv_cat` (2 cada una).
   Las de detalle o bitácora (`lot_instruct`, `barril_bitacora`, `user_role`) necesitan llave nueva.
2. Revisar en `relaciones-comprobadas-cero-vacio.md` las relaciones con huérfanos: cuáles son reales
   y cuáles son filtros de pantalla.
3. Sacar del esquema las credenciales de servicios que hoy viven en tablas: `0_info` (contraseña SMTP),
   `apis` (llaves de facturación y Google Maps), `api_googleworkspace` (tokens de Google) y
   `api_fmbackendacceso`. Deben ir a un almacén de secretos, no migrarse como datos. La carga actual
   sí las copió al PostgreSQL local.
4. Con eso, escribir las llaves primarias y foráneas definitivas y pasar al paso 2.

## Cómo retomar

Requisitos: Node 24, Python 3, Docker, el `.env` de `repgen-backend` (no está en git) y los XML de
FileMaker (`export20261210`, en la carpeta de Drive "XMLs para Claude").

Para revisar los pendientes 1 y 2 bastan los `.md`; no hace falta base de datos.

Para volver a medir se necesita el PostgreSQL local con los datos:

```bash
docker run -d --name migracion-pg -e POSTGRES_PASSWORD=local -p 127.0.0.1:5433:5432 postgres:17
docker exec -i migracion-pg psql -U postgres -v ON_ERROR_STOP=1 -q < scripts/migracion/esquema.sql
# No aplicar restricciones.sql antes de cargar: hay llaves duplicadas en los datos y la carga se detiene.
node scripts/spike-espejo/e2-cargar.mjs --base DEVELOPER --datos "Sistema - Data - DEVELOPER" --mapa scripts/migracion/campos.json --contenedor migracion-pg --confirmar
python scripts/migracion/comprobar-relaciones.py --cero-vacio
python scripts/migracion/llaves.py
```

La carga completa tarda unas 4 horas: `lot_instruct` (487,019 renglones) 3 horas y `barril_bitacora`
25 minutos; el resto, unos 25 minutos. Con `--tabla <tabla>` se cargan solo algunas. Correrla fuera
de horario.

Regenerar el esquema o las relaciones desde los XML:

```bash
python scripts/spike-espejo/e2-generar-esquema.py "<export>/Sistema - Data - DEVELOPER.xml" --todas --salida scripts/migracion
python scripts/migracion/relaciones.py "<export>/Sistema - Data - DEVELOPER.xml" "<export>/DEVELOPER.xml"
```

## Reglas que siguen vigentes

- `SANS` y `Primus` son solo lectura y fuera de horario; las pruebas van contra `DEVELOPER`.
- Los datos cargados son reales: se quedan en la máquina local y no se suben a ningún lado.
- No se migran contraseñas de `USER_` ni se abre el catálogo de cuentas de los XML.
- No subir a git `docs/architecture/metadata_filemaker.json` (trae el host del servidor).
- OData: pedir las tablas por id (`FMTID`), no por nombre; resolver campos por id, no por nombre.
