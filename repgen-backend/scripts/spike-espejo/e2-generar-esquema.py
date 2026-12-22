"""Spike del espejo, E2: genera el esquema de PostgreSQL desde el XML de FileMaker.
Plan: docs/architecture/SPIKE-ESPEJO-POSTGRES.md

Lee el XML del archivo de datos (Guardar como XML) y escribe, junto a este script:
  esquema.sql        tablas del espejo (fase laxa: sin llaves foráneas ni NOT NULL).
  restricciones.sql  unicidad de id y de la llave legacy; aplicar DESPUÉS de la carga
                     y del reporte de calidad (FileMaker no valida esas llaves).
  campos.json        por tabla: ocurrencia OData, llave y columna <- id y nombre del
                     campo en FileMaker. Lo usa la carga y la detección de renombres (E7).

Entran solo campos normales, no globales, de una repetición y que no son contenedor.
Quedan fuera los `zzz*` (obsoletos) y los campos sensibles de USER_.

E7, renombres entre exports: con --revisar no escribe nada; compara campos.json (por id
de campo) con el XML de un export más nuevo y lista los campos del espejo que cambiaron
de nombre o de tipo, dejaron de ser copiables o desaparecieron. Sale con código 1 si hay
alguno: correrlo al subir el export semanal, antes de que rompa la sincronización.

Uso (desde repgen-backend, solo biblioteca estándar):
  python scripts/spike-espejo/e2-generar-esquema.py "<export>/Sistema - Data - DEVELOPER.xml"
  python scripts/spike-espejo/e2-generar-esquema.py "<export nuevo>/Sistema - Data - DEVELOPER.xml" --revisar
  python scripts/spike-espejo/e2-generar-esquema.py "<export>/Sistema - Data - DEVELOPER.xml" --todas --salida scripts/migracion
Opciones: --salida <carpeta> (dónde escribir al generar) y --mapa <campos.json> (contra cuál revisar).
--todas: en vez de las 16 tablas del spike, todas las tablas base del archivo de datos salvo las
`zzz*` (obsoletas). La ocurrencia es la tabla base (se lee con e2-cargar.mjs --datos) y la llave
legacy queda vacía donde no se conoce: se decide con los datos.
"""
import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

# tabla base -> (ocurrencia OData, llave legacy). Confirmado con el grafo de DEVELOPER.xml.
TABLAS = {
    'VENTA_': ('VENTA_|', '__id_venta'),
    'contINGRESO': ('contINGRESO_|', '__id_ingreso'),
    'contIngreso.ITM': ('contIngreso.ITM|', '__idu_ingreso_itm'),
    'contBANCO': ('contBANCO_|', '_id_banco'),
    'contBanco.ITM': ('contBanco.ITM', '__id_bancoITM'),
    'contEGRESO': ('contEGRESO_|', '__id_egreso'),
    'contEgreso.ITM': ('contEgreso.ITM|', '__idu_egreso_itm'),
    'CLIENTE_': ('CLIENTE_|', '___id_cliente'),
    'cliente.classify1': ('cliente.classify1', '_idu_classify1'),
    'cliente.classify2': ('cliente.classify2', '_idu_classify2'),
    'cliente.classify3': ('cliente.classify3', '_idu_classify3'),
    'cliente.classify4': ('cliente.classify4', '_idu_classify4'),
    'USER_': ('USER_|', '_id_userRec'),
    # Los reps de venta y cobranza llegan a USER_ pasando por estas tablas.
    # rep.COMP_ entra porque el layout de Bancos busca ahí al rep de cobranza.
    'rep.VENT_': ('repVENT_', '__id_repVent'),
    'rep.COBRANZA': ('repCOBRANZA', '_id_repCobranza'),
    'rep.COMP_': ('repCOMP', '__id_repComp'),
}
# Hora -> interval: en FileMaker un campo de hora es una duración y admite más de 24 h ("28:00:00").
TIPOS = {'Text': 'text', 'Number': 'numeric', 'Date': 'date', 'Time': 'interval', 'Timestamp': 'timestamp'}
FIJAS = {'id', 'tenant_id', 'fm_rowid', 'fm_rowmodid', 'sincronizado_en'}
SENSIBLE = re.compile(r'pass|psw|pwd|clave|contrase|token|secret', re.I)


def nombre_sql(nombre):
    return re.sub(r'[^a-z0-9]+', '_', nombre.lower()).strip('_')


def columna(campo, usadas):
    nombre = nombre_sql(campo['name']) or 'campo'
    # PostgreSQL corta los identificadores a 63 caracteres; el id de campo desempata.
    if nombre in usadas or nombre in FIJAS or len(nombre) > 63:
        sufijo = f"_f{campo['id']}"
        nombre = nombre[:63 - len(sufijo)] + sufijo
    usadas.add(nombre)
    return nombre


def leer_campos(xml, todas=False):
    """tabla base -> lista de campos {id, name, dt, ft, global, rep}."""
    tablas = {}
    for evento, el in ET.iterparse(xml, events=('start', 'end')):
        if el.tag == 'AccountsCatalog':  # cuentas: no se leen
            if evento == 'end':
                el.clear()
            continue
        if evento == 'end' and el.tag == 'FieldCatalog':
            base = el.find('BaseTableReference')
            if base is not None and (todas or base.get('name') in TABLAS):
                tablas[base.get('name')] = [
                    {
                        'id': int(f.get('id')), 'name': f.get('name'), 'dt': f.get('datatype'), 'ft': f.get('fieldtype'),
                        'global': almacen.get('global') == 'True',
                        'rep': almacen.get('maxRepetitions', '1'),
                    }
                    # Solo hijos directos (hay <Field> anidados); los sumarios no traen <Storage>.
                    for f in el.findall('ObjectList/Field')
                    for almacen in [getattr(f.find('Storage'), 'attrib', {})]
                ]
            el.clear()
    return tablas


def entra(base, campo):
    """¿El campo se copia al espejo?"""
    return (
        campo['ft'] == 'Normal' and not campo['global'] and campo['rep'] == '1' and campo['dt'] in TIPOS
        and not campo['name'].startswith('zzz') and not (base == 'USER_' and SENSIBLE.search(campo['name']))
    )


def revisar(mapa, campos_xml):
    """Compara el mapeo del espejo con los campos de un export. Devuelve (rompen, nuevos) como listas de texto."""
    rompen, nuevos = [], []
    for tabla, m in mapa.items():
        base = m['tabla_base']
        if base not in campos_xml:
            rompen.append(f'{base}: la tabla ya no está en el export')
            continue
        por_id = {c['id']: c for c in campos_xml[base]}
        for col in m['columnas']:
            campo = por_id.pop(col['fm_id'], None)
            donde = f"{base} · campo {col['fm_id']} (espejo.{tabla}.{col['columna']})"
            if campo is None:
                rompen.append(f"{donde}: DESAPARECIÓ `{col['fm_nombre']}`")
                continue
            if campo['name'] != col['fm_nombre']:
                rompen.append(f"{donde}: RENOMBRADO `{col['fm_nombre']}` -> `{campo['name']}`")
            if not entra(base, campo):
                rompen.append(f"{donde}: YA NO SE COPIA `{campo['name']}` (tipo {campo['ft']}/{campo['dt']}, global {campo['global']}, repeticiones {campo['rep']})")
            elif TIPOS[campo['dt']] != col['tipo']:
                rompen.append(f"{donde}: TIPO `{campo['name']}` {col['tipo']} -> {TIPOS[campo['dt']]}")
        nuevos += [f"{base} · campo {c['id']}: `{c['name']}` ({c['dt']})" for c in por_id.values() if entra(base, c)]
    return rompen, nuevos


def main(xml, salida, todas=False):
    campos_xml = leer_campos(xml, todas)
    faltan = set(TABLAS) - set(campos_xml)
    assert not faltan, f'Tablas que no están en el XML: {faltan}'
    tablas = TABLAS
    if todas:
        tablas = {base: (base, TABLAS.get(base, (None, None))[1]) for base in sorted(campos_xml, key=str.lower) if not base.startswith('zzz')}
    usados = {}

    esquema = ['-- Generado por e2-generar-esquema.py. No editar a mano.', 'CREATE SCHEMA IF NOT EXISTS espejo;', '']
    restricciones = ['-- Aplicar después de la carga y del reporte de calidad.', '']
    mapa = {}
    for base, (ocurrencia, llave) in tablas.items():
        tabla = nombre_sql(base)
        assert tabla not in usados, f'{base} y {usados[tabla]} dan el mismo nombre de tabla: {tabla}'
        usados[tabla] = base
        usadas, columnas, fuera = set(), [], 0
        for campo in sorted(campos_xml[base], key=lambda c: c['id']):
            if not entra(base, campo):
                fuera += 1
                continue
            columnas.append({'columna': columna(campo, usadas), 'tipo': TIPOS[campo['dt']], 'fm_id': campo['id'], 'fm_nombre': campo['name']})
        col_llave = next((c['columna'] for c in columnas if c['fm_nombre'] == llave), None)
        assert col_llave or not llave, f'{base}: no aparece la llave {llave}'

        esquema += [
            f'-- {base} (ocurrencia OData: {ocurrencia}) · {len(columnas)} campos, {fuera} fuera',
            f'CREATE TABLE IF NOT EXISTS espejo."{tabla}" (',  # comillas: `user` es palabra reservada
            '  id uuid,  -- UUID v5 de tenant + tabla + llave legacy',
            '  tenant_id text NOT NULL,',
            '  fm_rowid bigint NOT NULL,',
            '  fm_rowmodid bigint,',
            '  sincronizado_en timestamptz NOT NULL DEFAULT now(),',
            *[f'  "{c["columna"]}" {c["tipo"]},' for c in columnas],
            '  PRIMARY KEY (tenant_id, fm_rowid)',
            ');',
            '',
        ]
        if col_llave:
            restricciones += [
                f'CREATE UNIQUE INDEX {tabla}_id_uq ON espejo."{tabla}" (id);',
                f'CREATE UNIQUE INDEX {tabla}_llave_uq ON espejo."{tabla}" (tenant_id, "{col_llave}");',
            ]
        mapa[tabla] = {'tabla_base': base, 'ocurrencia': ocurrencia, 'llave': col_llave, 'columnas': columnas}
        print(f'{base:20} -> espejo.{tabla:20} {len(columnas):4} campos, {fuera:4} fuera, llave {col_llave}')

    aqui = Path(salida)
    (aqui / 'esquema.sql').write_text('\n'.join(esquema), encoding='utf-8')
    (aqui / 'restricciones.sql').write_text('\n'.join(restricciones) + '\n', encoding='utf-8')
    (aqui / 'campos.json').write_text(json.dumps(mapa, ensure_ascii=False, indent=1), encoding='utf-8')


if __name__ == '__main__':
    # Autocomprobación mínima de los nombres de columna.
    assert nombre_sql('__id_bancoITM|v0.22.0.1') == 'id_bancoitm_v0_22_0_1'
    assert columna({'id': 7, 'name': 'ID'}, set()) == 'id_f7'
    assert len(columna({'id': 9, 'name': 'x' * 80}, set())) == 63
    _campo = {'id': 5, 'name': 'total', 'dt': 'Number', 'ft': 'Normal', 'global': False, 'rep': '1'}
    _mapa = {'t': {'tabla_base': 'T', 'columnas': [
        {'columna': 'importe', 'tipo': 'numeric', 'fm_id': 5, 'fm_nombre': 'importe'},
        {'columna': 'viejo', 'tipo': 'text', 'fm_id': 6, 'fm_nombre': 'viejo'},
    ]}}
    _rompen, _nuevos = revisar(_mapa, {'T': [_campo, {**_campo, 'id': 9, 'name': 'extra', 'dt': 'Text'}]})
    assert len(_rompen) == 2 and 'RENOMBRADO `importe` -> `total`' in _rompen[0] and 'DESAPARECIÓ `viejo`' in _rompen[1], _rompen
    assert len(_nuevos) == 1 and '`extra`' in _nuevos[0], _nuevos
    assert 'TIPO' in revisar(_mapa, {'T': [{**_campo, 'name': 'importe', 'dt': 'Text'}]})[0][0]

    aqui = Path(__file__).parent
    args = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    args.add_argument('xml')
    args.add_argument('--revisar', action='store_true')
    args.add_argument('--todas', action='store_true')
    args.add_argument('--salida', default=aqui)
    args.add_argument('--mapa', default=aqui / 'campos.json')
    o = args.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')  # la consola de Windows no trae UTF-8 por defecto
    if not o.revisar:
        main(o.xml, o.salida, o.todas)
        sys.exit(0)
    rompen, nuevos = revisar(json.loads(Path(o.mapa).read_text(encoding='utf-8')), leer_campos(o.xml))
    print(f'Campos del espejo que cambiaron: {len(rompen)}')
    print(*(f'  {r}' for r in rompen), sep='\n', end='\n' if rompen else '')
    print(f'Campos nuevos que entrarían al regenerar el esquema: {len(nuevos)}')
    print(*(f'  {n}' for n in nuevos), sep='\n', end='\n' if nuevos else '')
    sys.exit(1 if rompen else 0)
