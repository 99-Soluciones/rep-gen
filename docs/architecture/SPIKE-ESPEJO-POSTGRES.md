# Spike: espejo de FileMaker en PostgreSQL

Fecha: 2026-12-17 · Estado: plan, sin ejecutar

## Objetivo

Decidir con mediciones si los reportes de RepGen pueden leer de un espejo en
PostgreSQL (una sola BD, `tenant_id` en cada tabla) en lugar de la Data API.
FileMaker sigue siendo la fuente de verdad; el espejo es de solo lectura.

**Tiempo máximo: 2 semanas.** Si un experimento se atora más de un día, se
anota el bloqueo y se sigue: un bloqueo también es un resultado.

## Qué se sabe ya

Del export `export20261210` (`Sistema - Data - DEVELOPER.xml`) y del equipo:

- FileMaker Server **26.0.3.309**: hay webhooks de OData.
- 167 tablas base activas. De 6,601 campos, 2,744 son globales (no se copian).
- Los 183 campos que usan los reportes son **normales almacenados**: el espejo
  copia lo mismo que hoy lee la Data API, sin recalcular.
- Solo `VENTA_` y `CLIENTE_` tienen fecha de modificación automática.
- Los `__id_*` los generan los scripts, son únicos por tenant (no entre
  tenants) y FileMaker no lo valida.
- Los `__idu_*` existentes son los primeros 8 caracteres de un UUID: no sirven
  solos como llave global.
- Los campos se renombran entre exports (1,392 en dos semanas); el id del campo
  no cambia.

## Alcance

**Un reporte: Cuentas por cobrar.** Tiene datos dorados, dos layouts, portales
y la lógica más delicada (saldo reconstruido a fecha de corte). Si este cuadra,
los demás son más simples.

Tablas base que toca (a confirmar en E1 con el grafo de `DEVELOPER.xml`):

| Tabla base | Para qué | Llave legacy |
|---|---|---|
| `VENTA_` | facturas | `__id_venta` |
| `contIngreso.ITM` | pagos de la venta y aplicaciones del abono | `__idu_ingreso_itm` |
| `contBanco.ITM` | movimientos de banco | `__id_bancoITM` |
| `contBANCO` | nombre y cuenta contable del banco | `_id_banco` |
| `contINGRESO` | ingreso del cliente | `__id_ingreso` |
| `contEGRESO` | egreso al cliente | `__id_egreso` |
| `contEgreso.ITM` | aplicaciones del cargo | `__idu_egreso_itm` |
| `CLIENTE_` | datos del cliente | `___id_cliente` |
| `cliente.classify1`–`4` | clasificaciones | `_idu_classifyN` |
| `USER_` | reps de venta y cobranza | `_id_userRec` |

**Fuera del spike:** escrituras, los demás reportes, cambios de autenticación,
despliegue a producción, Redis o colas, y cualquier cambio en los archivos de
producción.

## Dos fases, dos fuentes

| Fase | Fuente | Qué se hace | Por qué ahí |
|---|---|---|---|
| 1 | Archivo `DEVELOPER` | E1, E2, E3, E4, E5, E7 | Su esquema es el del XML analizado y se puede escribir sin riesgo (webhooks, registros de prueba) |
| 2 | **SANS**, solo lectura | E2 y E3 con datos reales, E6 | Volumen, calidad de datos y casos de negocio reales |

Lo que `DEVELOPER` no valida y por eso existe la fase 2: tiempos con volumen
real, llaves duplicadas o renglones huérfanos de un cliente, y casos de CxC
que no existan en los datos de desarrollo.

En E6, `DEVELOPER` y SANS cargados en la misma BD son los dos tenants: no
hace falta un tercer archivo.

## Reglas

1. **SANS es solo lectura y fuera de horario.** Dar de alta webhooks y
   editar registros de prueba se hace únicamente en `DEVELOPER`.
2. La BD de prueba tendrá datos reales de SANS: acceso solo para quien hace
   el spike; se borra al terminar.
3. Código en la rama `spike/espejo`, en `repgen-backend/scripts/spike-espejo/`.
   No se fusiona; lo que se conserva es la tabla de resultados de este
   documento.
4. No se tocan los mappers ni `__golden__/`.

## Preparación (día 1)

- [ ] Habilitar OData en la Admin Console.
- [ ] Cuenta con el privilegio extendido `fmodata` en `DEVELOPER`.
- [ ] Cuenta de **solo lectura** con `fmodata` en SANS. Es el único cambio en
      un archivo de producción; si la cuenta de API actual ya sirve, se reusa.
- [ ] Confirmar si los datos de `DEVELOPER` están anonimizados.
- [ ] PostgreSQL local en Docker.
- [ ] URL pública para recibir webhooks (túnel) y confirmar que el servidor
      FileMaker puede salir a ella.

## Experimentos

E1–E5 y E7 corren en `DEVELOPER` (fase 1). La fase 2 repite E2 y E3 contra
SANS y hace E6.

### E1. Leer las tablas por OData (día 2)

- Sacar de `DEVELOPER.xml` las ocurrencias de tabla y relaciones de los layouts
  `apiExport_CxC_Facturas` y `apiExport_CxC_Bancos`, y confirmar la tabla de
  arriba.
- Pedir `$metadata` y 100 registros de cada tabla.
- **Registrar:** si los nombres con `.` y `|` se pueden consultar o hacen falta
  ocurrencias con nombre simple; cómo llegan números, fechas, timestamps y
  vacíos; si `ROWID` y `ROWMODID` se pueden pedir; tamaño de página y
  `@odata.nextLink`; latencia.
- **Éxito:** las tablas se leen completas y los valores coinciden con lo que
  se ve en FileMaker.

**Avance 2026-12-17** (documento de servicio de `DEVELOPER`, solo nombres):

- OData responde y lista 3,064 ocurrencias; 3,030 tienen `.` o `|` en el nombre.
- Las tablas del alcance aparecen como ocurrencia ancla: `VENTA_|`,
  `contINGRESO_|`, `contIngreso.ITM|`, `contBANCO_|`, `contBanco.ITM`,
  `contEGRESO_|`, `contEgreso.ITM|`, `CLIENTE_|`, `cliente.classify1`–`4`,
  `USER_|`. Falta confirmar con el grafo que cada una apunta a su tabla base.
- `VENTA_%7C?$top=1` responde: las ocurrencias con `|` se consultan
  codificando el nombre; no hacen falta ocurrencias `od_*` para leer.
- Sin `$select` llegan todos los campos, incluidos globales (`g*`) y `zzz*`:
  el sync debe pedir siempre `$select` con la lista de campos del espejo.
- Tipos: números como número JSON, fechas `AAAA-MM-DD`, timestamps con `Z`,
  vacíos como `null`. Falta confirmar si la `Z` es UTC real o la hora local
  del servidor etiquetada como UTC.
- El `@id` del registro salió `VENTA_%7C('')`: OData parece usar como llave
  `cfdi_UID` (único campo con validación de unicidad), vacío en ventas sin
  timbrar. La segunda consulta lo respalda: las ventas timbradas traen llave
  de 13 hexadecimales (`VENTA_%7C('6b219622399bd')`). No sirve como llave del
  sync; usar `ROWID`.
- `$select`, `$orderby` y `$top` funcionan, y `ROWID`/`ROWMODID` se pueden
  pedir (llegan como número). La red de seguridad de E5 es viable.
- `Log_Modified_Time` llegó `2026-12-17T11:17:52Z` en registros modificados
  ese mismo día: apunta a hora local etiquetada como UTC. Guardar como
  `timestamp` sin zona hasta confirmarlo.
- El primer registro tiene `__id_venta = 0` y sin cliente: anotar para el
  reporte de calidad de datos de E2.

### E2. Esquema y carga inicial (día 3 en `DEVELOPER`, día 8 en SANS)

- Un script genera el DDL de esas tablas desde el XML: solo campos normales no
  globales, **mapeados por id de campo**, sin llaves foráneas ni `NOT NULL`
  (fase laxa).
- Cada tabla lleva: `id uuid` (UUID v5 de tenant + tabla + llave legacy),
  `tenant_id`, la llave legacy con `UNIQUE (tenant_id, llave)`, `fm_rowid`,
  `fm_rowmodid` y `sincronizado_en`.
- Cargar el archivo completo, paginado.
- Reporte de calidad: llaves duplicadas, llaves vacías, renglones sin su
  encabezado.
- En SANS, antes de cargar: comparar su `$metadata` con el de `DEVELOPER`.

**Avance 2026-12-17:**

- Esquema generado desde el XML: 13 tablas, 466 columnas
  (`scripts/spike-espejo/e2-generar-esquema.py`). La llave primaria es
  `(tenant_id, fm_rowid)`; la unicidad de `id` y de la llave legacy va en
  `restricciones.sql`, para aplicarla después del reporte de calidad.
- Los 466 campos existen en OData (`e2-cargar.mjs --solo-probar`). Ese mismo
  modo sirve en SANS en lugar de comparar el `$metadata` completo.
- IIS responde 404 a consultas de más de ~2,000 caracteres: el `$select` de
  `VENTA_` y `CLIENTE_` se reparte en 4 peticiones unidas por `ROWID`.
- En `$select` la coma va sin codificar; con `%2C` el servidor toma la lista
  como un solo campo.
- Falta: correr la carga (requiere PostgreSQL en Docker) y el reporte de calidad.
  Si a producción le faltan campos o renombres, se anota cuáles.
- **Registrar:** filas por tabla, tiempo total, CPU y memoria del servidor
  durante la carga, hallazgos de calidad. Los tiempos y la calidad que cuentan
  son los de SANS.
- **Éxito:** carga completa sin saturar el servidor; se sabe cuántos
  duplicados hay (idealmente ninguno).

### E3. Paridad del reporte (días 4–5 en `DEVELOPER`, día 9 en SANS) — el experimento que decide

- Una consulta SQL arma registros con la **misma forma que la Data API**
  (`fieldData` + `portalData`, con los nombres de `receivables.fields.ts`) y se
  los pasa al `cleanData` actual, sin modificarlo.
- Con la misma fecha de corte y a la misma hora, comparar la salida del
  endpoint actual contra la del espejo, fila por fila. Repetir con corte = hoy
  y con dos cortes pasados.
- Medir el tiempo del reporte por las dos vías.
- Primero en `DEVELOPER`, para depurar la consulta; después en SANS, que es
  la comparación que vale. En SANS el espejo no se actualiza solo: comparar
  justo después de la carga, fuera de horario, para que nada cambie en medio.
- **Éxito:** cero diferencias, o cada diferencia explicada (por ejemplo, un
  filtro de portal del layout que el SQL no replica).
- **Si falla:** identificar qué aporta el layout que no está en las tablas
  (filtros u orden de portal, relaciones con más de un criterio).

**Avance 2026-12-17** (`scripts/spike-espejo/e3-paridad.mjs`):

- El script lee el reporte por la Data API y por el espejo, pasa los dos por el
  mismo `cleanData` y compara fila por fila. Falta correr la comparación contra
  la Data API; del lado del espejo ya responde.
- El espejo arma el reporte en 0.5 s (corte 2026-11-30: 1,537 facturas, 388
  movimientos, 1,905 filas). Hay que apagar JIT (`SET jit = off`): con JIT
  PostgreSQL tarda ~8 s compilando la consulta.
- El alcance creció a 16 tablas: los reps llegan a `USER_` pasando por
  `rep.VENT_`, `rep.COBRANZA` y `rep.COMP_`.
- En el layout de Bancos el rep de cobranza del cliente se busca en `rep.COMP_`
  (`_id_repCobranza = __id_repComp`), no en `rep.COBRANZA` como en Facturas. El
  espejo lo replica para comparar igual; revisar en FileMaker si es un error.

### E4. Webhooks (día 6)

Dar de alta webhooks en `DEVELOPER` para las tablas del spike y guardar cada aviso
tal como llega. Provocar cada caso:

| Caso | ¿Llega? | Retraso | ¿Qué trae? |
|---|---|---|---|
| Editar un registro desde la interfaz | Sí (solo desde el archivo de datos) | Segundos, sin medir aún | `PATCH` con `@odata.id` (incluye `ROWID`) y los campos del `select` |
| Crear un registro (banco desde la interfaz, venta desde WebDirect) | Sí | Segundos, sin medir aún | `POST` y enseguida `PATCH`; a los ~5 s llega un segundo `POST` del mismo registro |
| Cambio hecho por un script (p. ej. aplicar un pago) | Sí, de todas las tablas que tocó | Llegan en tandas cada ~10–20 s | Un aviso por registro: `PATCH` en venta, ingreso, movimiento, cliente y rep. de cobranza; `POST` de la aplicación nueva (`ROWMODID` 0) |
| Cambio por script programado del servidor | Sí | ~12 s (programado 12:50:00, aviso 12:50:12) | Un solo `PATCH` con los 35 bancos; un script que no cambia registros no avisa |
| Importación | Sí | Segundos, sin medir | Un solo `POST` con los 4 registros importados (`ROWMODID` 0) |
| Replace Field Contents | Sí | Segundos, sin medir | Un solo `PATCH` con los 31 bancos en `value` |
| Borrar un registro | Sí | Segundos, sin medir aún | `DELETE` con solo `{"ROWID": n}`, sin los campos del `select` |
| Borrar varios | Sí, los 5 | Tandas cada ~10 s | `DELETE` con varios `{"ROWID": n}` en `value` (llegaron en dos avisos: 2 y 3) |
| Endpoint apagado 10 minutos | Sí, al volver; no se perdió ningún registro | Empiezan a llegar en segundos tras levantar el receptor | Lo acumulado, con el valor actual de cada registro y muchas repeticiones (un cliente llegó 17 veces) |
| Reinicio del servidor FileMaker | Sí; los 16 webhooks siguen registrados y activos | 4 s tras levantar el receptor | Los cambios hechos con el receptor apagado antes del reinicio: un `PATCH` con los 3 bancos editados, con su `ROWMODID` actual |

También: cómo se autentica que el aviso viene del servidor.

**Éxito:** se conoce el comportamiento de cada caso. Lo que no llegue lo cubre
E5.

**Avance 2026-12-18:**

- El webhook debe registrarse en el archivo donde vive la tabla
  (`Sistema - Data - DEVELOPER`), no en el de interfaz. En `DEVELOPER` el alta se
  acepta y `Webhook.Invoke` entrega, pero las ediciones reales no disparan nada.
- En el archivo de datos, `tableName` es el nombre de la tabla base (`contBANCO`).
  Ese archivo publica 271 ocurrencias por OData contra 3,064 del de interfaz:
  conviene que la carga del espejo también lea de ahí.
- El aviso llega con el método HTTP del cambio (`PATCH` al editar), agente
  `FileMaker/26.0` y las cabeceras de `endpointHeaders`; el secreto compartido
  sirve para autenticarlo. No trae el valor anterior.
- El `select` define qué campos viajan, no qué cambios disparan: una
  edición de un campo fuera del `select` avisó igual.
- El método indica el cambio: `POST` crear, `PATCH` editar, `DELETE` borrar.
  `Webhook.Invoke` también llega como `POST`. Los avisos pueden repetirse, así
  que el consumidor debe ser idempotente (releer el registro por `ROWID`).
- Un aviso puede traer varios registros en `value` (cambios de la misma tabla
  agrupados). Trae el estado actual, no el de cada cambio: tras el apagón todas
  las repeticiones llevaban el mismo `ROWMODID`.
- Tras un apagón FileMaker reenvía durante ~40 s en rondas cada ~7 s hasta
  vaciar la cola (`pendingOperations` en `Webhook.GetAll`); `failedAttempts`
  se quedó en 0.
- En `VENTA_` el `@odata.id` llega como `VENTA_('')` porque su llave OData es
  `cfdi_UID`. El `select` acepta `ROWID` y `ROWMODID`, así que se piden
  explícitos en todos los webhooks.
- Entrar por WebDirect edita el registro del usuario en `USER_`: cada sesión
  genera avisos de esa tabla sin que nadie cambie datos.

### E5. Red de seguridad sin webhooks (día 7)

- Traer solo `ROWID` + `ROWMODID` de cada tabla, comparar contra el espejo y
  volver a pedir lo que cambió; los `ROWID` que ya no están son borrados.
- Medir el tiempo de esa comparación y el de una recarga completa. Repetir la
  medición en SANS el día 8 (es solo lectura).
- **Éxito:** hay un mecanismo que corrige el espejo sin depender de los
  webhooks y cabe en una ventana nocturna.

**Avance 2026-12-18:** el mecanismo es `e2-cargar.mjs --diferencial`. Probado en
`contbanco` contra `DEVELOPER`: detectó los 35 bancos cambiados por las pruebas
de E4 y borró una fila sobrante puesta a propósito en el espejo (2.5 s); la
segunda pasada dio 0 cambios. OData acepta `$filter=ROWID in (…)`, así que los
cambiados se piden de 30 en 30. Falta la medición con las 16 tablas.

### E6. Dos tenants en la misma BD (día 9)

- Con `DEVELOPER` y SANS ya cargados en las mismas tablas, cada uno con su
  `tenant_id`.
- Confirmar que los ids legacy repetidos no chocan y que el reporte de cada
  tenant no cambia.
- Activar RLS por `tenant_id` y probar que una consulta sin tenant no devuelve
  nada y que un tenant no ve filas del otro.
- **Éxito:** aislamiento demostrado con una prueba, no asumido.

**Avance 2026-12-18:** la prueba es `e6-aislamiento.mjs`. Ensayada en local con
`developer` y una copia suya como segundo tenant (ya borrada), que es el peor
caso: todas las llaves legacy y todos los `ROWID` repetidos. Con RLS activo, el
rol de lectura no ve nada sin tenant y cada tenant ve solo sus 106,711 filas;
el reporte de `developer` dio las mismas 1,906 filas con y sin el otro tenant.
La prueba falla, como debe, si los dos tenants comparten algún `id`. Falta
repetirla con SANS.

### E7. Renombres entre exports (día 7)

- Script que toma el mapeo del espejo (por id de campo) y el
  `fingerprints.json` del export más reciente (`FM_XML_DIR`) y lista los campos
  mapeados que cambiaron de nombre, de tipo o desaparecieron.
- Probarlo con `export20261207` → `export20261210` (debe marcar los tres
  renombres de `VENTA_`).
- **Éxito:** un renombre se detecta al subir el export semanal, antes de que
  rompa la sincronización.

**Avance 2026-12-18:** es `e2-generar-esquema.py --revisar`. Lee el XML del
archivo de datos en vez de `fingerprints.json`, porque este no guarda el tipo
del campo. Con el mapeo generado desde `export20261207` contra `export20261210`
marcó 7 renombres: los tres de `VENTA_` (campos 105, 112 y 113) y cuatro de
`contEgreso.ITM` (26 a 29), los mismos que lista el CSV de renombres del export.
Contra el mapeo actual da 0 y sale con código 0.

## Corrida en SANS (fase 2)

> **Cambio 2026-12-18:** el tenant real de la fase 2 es SANS, no Primus. RepGen
> todavía no lee el reporte de Primus (sus layouts conservan los nombres de campo
> anteriores), así que ahí no se podría medir la paridad; en SANS sí funciona.

Todo desde `repgen-backend`, fuera del horario de SANS. Los archivos son
`SANS` (interfaz, el que usa la Data API) y `Sistema - Data - SANS` (datos).
Ningún paso escribe en FileMaker.

**Nombres de campo.** En `DEVELOPER` los `|` y `.` de los campos ya son `_`; en
SANS muchos siguen con el nombre anterior (396 de los 585 campos del espejo
cambiaron desde `export20261203`). Los ids de campo son los mismos, así que la
carga usa `--datos`: lee del archivo de datos y toma de su `$metadata` el nombre
actual de cada campo por id. Las columnas del espejo no cambian. Probado en
`DEVELOPER` con el mapeo de nombres viejos: resolvió los 396 y la prueba pasó.

Antes de empezar:

- La cuenta de `FM_ODATA_USERNAME` necesita `fmodata` en `Sistema - Data - SANS`
  (solo lectura) y, para el paso 2, en `SANS`. La de `FM_USERNAME` ya debe poder leer los layouts
  `apiExport_CxC_*` de SANS.
- `pnpm build` (E3 usa el mapper compilado) y el contenedor `espejo-spike`
  encendido, con `DEVELOPER` ya cargado como tenant `developer`.

| # | Paso | Orden | Qué anotar |
|---|---|---|---|
| 1 | ¿SANS tiene los mismos campos? No carga nada | `node scripts/spike-espejo/e2-cargar.mjs --base SANS --datos "Sistema - Data - SANS" --solo-probar` | Campos que falten, si falla |
| 2 | Volumen y tiempo de lectura | `node scripts/spike-espejo/e1-leer-odata.mjs --base SANS --pagina 10000 --confirmar` | Filas por tabla, segundos |
| 3 | Carga completa y calidad | `node scripts/spike-espejo/e2-cargar.mjs --base SANS --datos "Sistema - Data - SANS" --confirmar` | Tiempo, duplicados, llaves vacías, huérfanos; CPU del servidor |
| 4 | Paridad, enseguida de la carga | `node scripts/spike-espejo/e3-paridad.mjs --base SANS --corte <AAAA-MM-DD> --confirmar` | Diferencias; repetir con un corte antiguo |
| 5 | Red de seguridad | `node scripts/spike-espejo/e2-cargar.mjs --base SANS --datos "Sistema - Data - SANS" --diferencial --confirmar` | Segundos de comparación, cambiados |
| 6 | Aislamiento | `node scripts/spike-espejo/e6-aislamiento.mjs --tenant developer --tenant sans` | Tabla de resultados |
| 7 | El reporte de `developer` no cambió | `node scripts/spike-espejo/e3-paridad.mjs --base DEVELOPER --corte 2026-11-30 --rep-bancos-por-compras --confirmar` | Debe seguir en paridad |
| 8 | Borrar los datos reales | `docker rm -f -v espejo-spike` | — |

**Avance 2026-12-18:** paso 1 hecho. SANS tiene los 585 campos del espejo (por
id); 367 se llaman distinto que en `DEVELOPER`. Tres tablas están vacías:
`cliente.classify2`, `3` y `4`.

Pasos 2 y 3 hechos (2026-12-18):

- Lectura de `ROWID`/`ROWMODID` de las 13 tablas de E1: 20,945 filas en ~8 s,
  completas y sin `ROWID` repetidos.
- Carga de las 16 tablas: 20,970 filas en 59 s (`venta` 25 s, por sus 4
  peticiones por página).
- Calidad: 1 llave duplicada real (`contbanco_itm.id_bancoitm` 308, `ROWID`
  consecutivos 959431/959432 con contenido distinto: el mismo patrón que el 5305
  de `DEVELOPER`); registros "cero" de relleno (movimiento 0 dos veces, venta 0
  sin cliente); 2 clientes sin llave; 4 movimientos con `id_banco = 0` (no
  bancarizados). Encabezados de ingresos y egresos sin huérfanos.

Paso 4 (2026-12-18, corte 2026-11-30): 1,566 filas en los dos lados, ninguna
de más ni de menos, y los 5 totales idénticos al centavo. Data API 41.2 s,
espejo 0.6 s. Única diferencia: `facturaRepDeCobranza` en 24 filas de bancos.
Causa: la consulta del espejo copiaba el layout de Bancos de `DEVELOPER`, que
busca al rep de cobranza en `rep.COMP_`; el layout de SANS lo busca en
`rep.COBRANZA`. Comprobado en el espejo: por `rep.COBRANZA` salen exactamente
los nombres de la Data API. **El defecto está en `DEVELOPER`** y llegará a
producción con la siguiente versión si no se corrige. La consulta ya usa
`rep.COBRANZA` por defecto (`--rep-bancos-por-compras` reproduce `DEVELOPER`);
repetido el paso: **0 diferencias en 1,566 filas** (Data API 39.7 s, espejo 0.5 s).

Paso 6 (2026-12-18): `e6-aislamiento.mjs` con `developer` y `sans` pasó en las
16 tablas. Comparten 23,062 llaves legacy y ~23,900 `ROWID` (p. ej. 3,278
ventas con el mismo `__id_venta`) sin chocar, y ningún `id` UUID se repite.

Paso 5 (2026-12-18): diferencial de SANS en 10 s para las 16 tablas; 1 registro
cambiado (`USER_`) y ningún borrado desde la carga.

Paso 7 (2026-12-18): con los dos tenants en las mismas tablas, `DEVELOPER`
sigue en paridad: 0 diferencias en 1,906 filas (Data API 46.1 s, espejo 0.7 s).
Paso 8 hecho: contenedor `espejo-spike` y su volumen borrados; no queda copia
local de los datos de SANS.

Notas:

- El paso 1 dice cuántos campos se llaman distinto y falla solo si a SANS le
  falta algún campo (por id): en ese caso, cargar las tablas que pasen
  (`--tabla`) o regenerar el esquema desde un XML de SANS.
- **Paridad (paso 4):** el lado de la Data API usa los nombres de campo del
  backend, que hoy son los de `DEVELOPER`. Si los layouts `apiExport_CxC_*` de
  SANS devuelven los nombres anteriores, ese lado sale vacío o falla, y la
  paridad solo se puede medir cuando SANS reciba los renombres. Confirmarlo
  antes de correr el paso.
- El paso 4 corre los finds del reporte por la Data API: es la lectura más
  pesada de la fase (en `DEVELOPER`, 42–48 s por corte).
- Si entre la carga y la paridad hubo movimientos en SANS, saldrán como
  diferencias: correr antes el paso 5 y comparar otra vez.
- `e6-aislamiento.mjs` deja el RLS activado. La carga y E3 entran como
  `postgres`, que se lo salta, así que siguen funcionando igual.

## Calendario

| Día | Fuente | Trabajo |
|---|---|---|
| 1 | — | Preparación |
| 2 | `DEVELOPER` | E1 |
| 3 | `DEVELOPER` | E2 |
| 4–5 | `DEVELOPER` | E3 |
| 6 | `DEVELOPER` | E4 |
| 7 | `DEVELOPER` | E5, E7 |
| 8 | SANS | E2 (carga y calidad), medición de E5 |
| 9 | SANS | E3 (paridad real), E6 |
| 10 | — | Resultados y decisión |

Los días 8 y 9 se trabajan fuera del horario de SANS.

## De resultados a decisiones

| Si el spike muestra… | Entonces… |
|---|---|
| E3 sin diferencias y más rápido que la Data API | Se aprueba el espejo; se planea reporte por reporte |
| E3 con diferencias que vienen del layout | Replicar esa regla en SQL o descartar el espejo para ese reporte |
| Llaves legacy duplicadas (E2) | Corregir en FileMaker antes de seguir; la llave del espejo pasa a `fm_rowid` mientras tanto |
| Los nombres de ocurrencia no se pueden consultar (E1) | Crear ocurrencias `od_*` con nombre simple en los 12 archivos |
| Algún caso no genera webhook (E4) | La comparación de E5 corre más seguido para esas tablas |
| Los webhooks se pierden con el endpoint caído (E4) | E5 es obligatorio y se alerta si un tenant lleva X tiempo sin sincronizar |
| `ROWID`/`ROWMODID` no están disponibles o no son confiables (E5) | Agregar fecha de modificación a las tablas del espejo |
| La carga satura el servidor (E2) | Carga nocturna y por partes |

## Resultados

| # | Experimento | ✅ / ⚠️ / ❌ | Medición clave | Decisión |
|---|---|---|---|---|
| E1 | Lectura por OData (`DEVELOPER`, 2026-12-17) | ✅ | 13 tablas, 106,640 filas leídas completas, 0 `ROWID` repetidos; ~1 s por página de 1,000 (solo `ROWID`,`ROWMODID`); 88 s el barrido completo. Con páginas de 10,000: `VENTA_` 16.2 s → 4.7 s y `contBanco.ITM` 24.4 s → 6.0 s (segunda lectura, parte puede ser caché) | Leer por la ocurrencia ancla con el nombre codificado; siempre `$select` y `$top`+`$skip` (no hay `@odata.nextLink` y sin `$top` corta en 10,000 sin avisar); identificar por `ROWID`, no por la llave de OData. Pendiente: zona horaria de los timestamps |
| E2 | Esquema y carga (`DEVELOPER`, 2026-12-17) | ✅ | filas: 106,640 · tiempo: 7.5 min (85 % esperando a FileMaker; `venta` sola 3.9 min por sus 4 peticiones por página) · tamaño: 46 MB · duplicados: 1 (`contbanco_itm.id_bancoitm` 5305, `ROWID` consecutivos) · llaves vacías: 14 `venta`, 5 `contingreso_itm`, 9 `user` · 6,375 `contbanco_itm` con `id_banco = 0` (movimientos no bancarizados: notas de crédito y de cargo; es convención del sistema, no huérfanos) · 22 ventas con hora de entrega ≥ 24 h | La llave primaria por `ROWID` se queda: con la llave legacy la carga habría fallado. Hora de FileMaker → `interval`. `restricciones.sql` no se puede aplicar tal cual: hay que excluir llaves vacías y resolver el duplicado. Falta repetir en SANS |
| E3 | Paridad CxC (`DEVELOPER`, 2026-12-18) | ✅ | 0 diferencias en dos cortes: 2026-11-30 (1,905 filas) y 2024-06-10 (1,387 filas), con los 5 totales idénticos al centavo · Data API 42–48 s / espejo 0.6 s | El reporte sale idéntico desde el espejo con el mismo `cleanData`. Regla que hay que respetar al traducir un layout: un campo relacionado a varios saltos muestra el registro de menor `ROWID` de todo lo relacionado (la primera corrida falló en 2 filas por eso). Apagar JIT en PostgreSQL. Falta repetir en SANS |
| E2–E3 | Carga y paridad en producción (SANS, 2026-12-18) | ✅ | 20,970 filas en 59 s; 367 campos con otro nombre resueltos por id de campo; 1 llave duplicada (`id_bancoitm` 308) · paridad: 0 diferencias en 1,566 filas, 5 totales idénticos, Data API 40 s / espejo 0.5 s | El espejo reproduce el reporte real de un tenant en producción. De paso se halló un defecto en `DEVELOPER`: el layout de Bancos toma al rep de cobranza de `rep.COMP_` |
| E4 | Webhooks (`DEVELOPER`, 2026-12-18) | ✅ | 10 de 10 casos a favor: editar, crear, borrar uno y varios, script, script programado (~12 s), importación, Replace, endpoint apagado 10 min sin pérdida y reinicio del servidor (la cola de pendientes y los webhooks sobreviven) | Los webhooks sirven como vía principal si se registran en el archivo de datos, piden `ROWID`/`ROWMODID` y el consumidor es idempotente |
| E5 | Red de seguridad (`DEVELOPER`, 2026-12-18) | ✅ | comparación: 44 s para 106,711 filas en 16 tablas (55 s con la corrección de 35 cambiados y 1 borrado) · recarga: 7.5 min (E2) | El diferencial por `ROWID`/`ROWMODID` corrige el espejo sin webhooks y cabe de sobra en una ventana nocturna; incluso podría correr cada pocos minutos. En SANS (2026-12-18): 10 s para 20,970 filas, 1 cambiado |
| E6 | Segundo tenant (`developer` + `sans`, 2026-12-18) | ✅ | Con RLS: 0 filas sin tenant, cada tenant ve solo las suyas (106,711 y 20,970) en las 16 tablas; 23,062 llaves legacy repetidas entre tenants sin choque, 0 `id` repetidos | Una sola BD con `tenant_id` + RLS aísla a los tenants; la llave `(tenant_id, fm_rowid)` y el UUID v5 por tenant evitan los choques de ids legacy |
| E7 | Renombres (`export20261207` → `export20261210`, 2026-12-18) | ✅ | 7 renombres detectados en campos del espejo (3 en `VENTA_`, 4 en `contEgreso.ITM`), 0 falsos contra el export actual; tarda segundos | Un renombre se detecta por id de campo al subir el export, con código de salida 1 para poder frenar la sincronización |

## Pendiente de decidir antes de empezar

- Quién habilita OData en el servidor y crea la cuenta de solo lectura en
  SANS.
- En qué horario se puede leer SANS sin afectar su operación.
- Si SANS está en la misma versión que `DEVELOPER` (el XML es del archivo de
  desarrollo); E2 lo comprueba con `$metadata`.
