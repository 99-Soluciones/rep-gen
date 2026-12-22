"""Migración, paso 1: llaves foráneas candidatas a partir de las relaciones de FileMaker.

Las relaciones de FileMaker unen ocurrencias de tabla y muchas existen solo para filtrar
pantallas. Aquí se leen las de los XML dados (archivo de datos y de interfaz), se bajan a
tabla base y se conservan los pares de campos unidos con `=` entre campos guardados
(no globales ni cálculos sin guardar). Cada par se cuenta: en cuántas relaciones aparece y
en cuántas es el único criterio.

El padre probable de cada par es el lado cuyo campo valida unicidad o, si ninguno, el que
tiene más guiones bajos al inicio (convención del sistema: `__id_x` llave, `_id_x`
referencia). Es una propuesta: falta comprobarla contra los datos (unicidad y huérfanos).

Uso (solo biblioteca estándar; no abre el catálogo de cuentas):
  python relaciones.py "<export>/Sistema - Data - DEVELOPER.xml" "<export>/DEVELOPER.xml"
Escribe relaciones.json y relaciones.md junto a este script.
"""
import json
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path


def leer(xml):
    """(campos por tabla base, ocurrencia -> tabla base, relaciones) de un XML."""
    campos, ocurrencias, relaciones = {}, {}, []
    for evento, el in ET.iterparse(xml, events=('end',)):
        if el.tag == 'AccountsCatalog':  # cuentas: no se leen
            el.clear()
        elif el.tag == 'FieldCatalog':
            base = el.find('BaseTableReference')
            if base is not None:
                campos[base.get('name')] = {
                    int(f.get('id')): {
                        'nombre': f.get('name'), 'clase': f.get('fieldtype'), 'tipo': f.get('datatype'),
                        'global': getattr(f.find('Storage'), 'attrib', {}).get('global') == 'True',
                        'guardado': getattr(f.find('Storage'), 'attrib', {}).get('storeCalculationResults', 'True') != 'False',
                        'unico': getattr(f.find('Validation'), 'attrib', {}).get('unique') == 'True',
                    }
                    for f in el.findall('ObjectList/Field')
                }
            el.clear()
        elif el.tag == 'TableOccurrence':
            base = el.find('BaseTableSourceReference/BaseTableReference')
            if base is not None:
                ocurrencias[el.get('id')] = base.get('name')
            el.clear()
        elif el.tag == 'Relationship':
            lados = [el.find(f'{lado}/TableOccurrenceReference') for lado in ('LeftTable', 'RightTable')]
            if None not in lados:
                relaciones.append({
                    'lados': [lado.get('id') for lado in lados],
                    'criterios': [
                        (p.get('type'), int(p.find('LeftField/FieldReference').get('id')), int(p.find('RightField/FieldReference').get('id')))
                        for p in el.findall('JoinPredicateList/JoinPredicate')
                        if p.find('LeftField/FieldReference') is not None and p.find('RightField/FieldReference') is not None
                    ],
                })
            el.clear()
    return campos, ocurrencias, relaciones


def guiones(nombre):
    return len(nombre) - len(nombre.lstrip('_'))


def padre_probable(a, b):
    """0 si el padre es a, 1 si es b, None si no se distingue. a y b: dict del campo."""
    if a['unico'] != b['unico']:
        return 0 if a['unico'] else 1
    if guiones(a['nombre']) != guiones(b['nombre']):
        return 0 if guiones(a['nombre']) > guiones(b['nombre']) else 1
    return None


def main(rutas):
    campos, pares = {}, defaultdict(lambda: {'relaciones': 0, 'unico_criterio': 0})
    total = 0
    for ruta in rutas:
        c, ocurrencias, relaciones = leer(ruta)
        campos.update({t: f for t, f in c.items() if f})  # el archivo de interfaz solo trae sus propias tablas
        total += len(relaciones)
        for r in relaciones:
            ta, tb = (ocurrencias.get(i) for i in r['lados'])
            if ta not in campos or tb not in campos:
                continue
            for tipo, fa, fb in r['criterios']:
                ca, cb = campos[ta].get(fa), campos[tb].get(fb)
                if tipo != 'Equal' or not ca or not cb or (ta, fa) == (tb, fb):
                    continue
                if any(x['global'] or x['clase'] == 'Summary' or not x['guardado'] for x in (ca, cb)):
                    continue
                llave = tuple(sorted([(ta, fa), (tb, fb)]))
                pares[llave]['relaciones'] += 1
                pares[llave]['unico_criterio'] += len(r['criterios']) == 1

    salida = []
    for ((ta, fa), (tb, fb)), n in pares.items():
        ca, cb = campos[ta][fa], campos[tb][fb]
        p = padre_probable(ca, cb)
        lados = [{'tabla': ta, 'campo_id': fa, **ca}, {'tabla': tb, 'campo_id': fb, **cb}]
        if p == 1:
            lados.reverse()
        salida.append({'padre': lados[0], 'hijo': lados[1], 'padre_definido': p is not None, **n})
    salida.sort(key=lambda s: (-s['unico_criterio'], -s['relaciones'], s['hijo']['tabla']))

    aqui = Path(__file__).parent
    (aqui / 'relaciones.json').write_text(json.dumps(salida, ensure_ascii=False, indent=1), encoding='utf-8')
    filas = [
        f"| {s['hijo']['tabla']} | {s['hijo']['nombre']} | {s['padre']['tabla']} | {s['padre']['nombre']} | {s['relaciones']} | {s['unico_criterio']} | {'' if s['padre_definido'] else 'dirección dudosa'} |"
        for s in salida
    ]
    (aqui / 'relaciones.md').write_text(
        '# Llaves foráneas candidatas\n\nGenerado por relaciones.py. Propuesta sin comprobar contra los datos.\n\n'
        '| Tabla hija | Campo | Tabla padre | Campo | Relaciones | Como único criterio | Nota |\n|---|---|---|---|---|---|---|\n' + '\n'.join(filas) + '\n',
        encoding='utf-8',
    )
    fuertes = [s for s in salida if s['unico_criterio']]
    print(f'{total} relaciones leídas · {len(salida)} pares de campos unidos con = · {len(fuertes)} aparecen como único criterio '
          f"({sum(s['padre_definido'] for s in fuertes)} con padre definido)")


if __name__ == '__main__':
    _c = {'nombre': '__id_x', 'unico': False}
    assert padre_probable(_c, {'nombre': '_id_x', 'unico': False}) == 0
    assert padre_probable(_c, {'nombre': '_id_x', 'unico': True}) == 1
    assert padre_probable(_c, {'nombre': '__id_y', 'unico': False}) is None
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[1:])
