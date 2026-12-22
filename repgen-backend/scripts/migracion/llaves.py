"""Migración, paso 1: propone la llave de cada tabla con los datos ya cargados en el PostgreSQL local.

FileMaker no declara llaves primarias. Candidatos: campos `_id…`/`_idu…` (con cualquier número de
guiones bajos al inicio). Sirve de llave el que no tiene vacíos ni repetidos; entre varios gana el de
más guiones bajos (convención del sistema: `__id_x` llave, `_id_x` referencia) y luego `idu` sobre `id`.

Uso:  python llaves.py [--contenedor migracion-pg]     Escribe llaves.md junto a este script.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).parent


def elegir(filas, candidatos):
    """candidatos: [(nombre FileMaker, columna, no vacíos, distintos)] -> (columna o None, nota)."""
    buenos = [c for c in candidatos if c[2] == c[3] == filas]
    if buenos:
        n = max(buenos, key=lambda c: (len(c[0]) - len(c[0].lstrip('_')), c[0].lstrip('_').startswith('idu')))
        return n[1], '' if len(buenos) == 1 else f'otras únicas: {", ".join(c[1] for c in buenos if c is not n)}'
    casi = max(candidatos, key=lambda c: (c[3], c[2]), default=None)
    return None, 'sin campos _id' if not casi else f'la más cercana: {casi[1]} ({filas - casi[2]} vacíos, {casi[2] - casi[3]} repetidos)'


def main(contenedor):
    mapa = json.loads((AQUI / 'campos.json').read_text(encoding='utf-8'))
    cand = {t: [c for c in m['columnas'] if re.match(r'_+idu?(_|$)', c['fm_nombre'])] for t, m in mapa.items()}
    sql = 'SET jit = off;\n' + '\n'.join(
        f"SELECT {i}, count(*)" + ''.join(f', count("{c["columna"]}"), count(DISTINCT "{c["columna"]}")' for c in cand[t]) + f' FROM espejo."{t}";'
        for i, t in enumerate(mapa))
    r = subprocess.run(['docker', 'exec', '-i', contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt', '-F', ','],
                       input=sql, capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        sys.exit(r.stderr)
    tablas, filas_md, con, sin, vacias = list(mapa), [], 0, 0, 0
    for linea in r.stdout.split():
        i, filas, *n = map(int, linea.split(','))
        t = tablas[i]
        if not filas:
            vacias += 1
            filas_md.append(f'| {t} | 0 | | tabla vacía |')
            continue
        llave, nota = elegir(filas, [(c['fm_nombre'], c['columna'], n[2 * j], n[2 * j + 1]) for j, c in enumerate(cand[t])])
        con, sin = con + bool(llave), sin + (not llave)
        filas_md.append(f"| {t} | {filas} | {llave or '—'} | {nota} |")
    (AQUI / 'llaves.md').write_text('# Llave propuesta por tabla\n\nGenerado por llaves.py con los datos de DEVELOPER.\n\n| Tabla | Filas | Llave | Nota |\n|---|---|---|---|\n' + '\n'.join(filas_md) + '\n', encoding='utf-8')
    print(f'{con} tablas con llave, {sin} sin llave clara, {vacias} vacías')


if __name__ == '__main__':
    assert elegir(3, [('_id_a', 'id_a', 3, 3), ('__id_b', 'id_b', 3, 3)])[0] == 'id_b'
    assert elegir(3, [('__id_b', 'id_b', 3, 2)]) == (None, 'la más cercana: id_b (0 vacíos, 1 repetidos)')
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[sys.argv.index('--contenedor') + 1] if '--contenedor' in sys.argv else 'migracion-pg')
