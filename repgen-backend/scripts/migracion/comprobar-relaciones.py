"""Migración, paso 1: comprueba contra los datos las llaves foráneas candidatas de relaciones.json.

Por cada par de campos mide, en el PostgreSQL local ya cargado (e2-cargar.mjs --mapa campos.json):
valores no vacíos y distintos de cada lado, y cuántos renglones de un lado no encuentran su valor
en el otro (huérfanos), siempre dentro del mismo tenant. El padre es el lado que no repite valores.

Uso:  python comprobar-relaciones.py [--contenedor migracion-pg] [--cero-vacio]
Escribe relaciones-comprobadas.md junto a este script.
--cero-vacio: cuenta el 0 como vacío (el sistema usa 0 como "ninguno", p. ej. banco 0 = no bancarizado)
y escribe relaciones-comprobadas-cero-vacio.md.
"""
import json
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).parent
# Comparación como texto: une Number con Text (FileMaker lo permite) y 5 con 5.0.
PREVIO = """
SET jit = off;
CREATE FUNCTION pg_temp.t(numeric) RETURNS text LANGUAGE sql AS 'SELECT trim_scale($1)::text';
CREATE FUNCTION pg_temp.t(text) RETURNS text LANGUAGE sql AS 'SELECT nullif(btrim($1), '''')';
CREATE FUNCTION pg_temp.t(anyelement) RETURNS text LANGUAGE sql AS 'SELECT $1::text';
"""


def veredicto(na, da, nb, db, a_sin_b, b_sin_a):
    """Qué dicen los números de un par a/b (n: no vacíos, d: distintos)."""
    if not na or not nb:
        return 'sin datos'
    unico_a, unico_b = na == da, nb == db
    if unico_a and unico_b:
        return 'uno a uno' + ('' if not (a_sin_b or b_sin_a) else ' con huérfanos')
    if not unico_a and not unico_b:
        return 'ningún lado es único: no es llave foránea'
    huerfanos = a_sin_b if unico_b else b_sin_a  # los del lado hijo
    return f"padre {'b' if unico_b else 'a'}, " + ('sin huérfanos' if not huerfanos else f'{huerfanos} huérfanos')


def main(contenedor, cero_vacio=False):
    mapa = json.loads((AQUI / 'campos.json').read_text(encoding='utf-8'))
    columna = {(m['tabla_base'], c['fm_id']): (tabla, c['columna']) for tabla, m in mapa.items() for c in m['columnas']}
    pares = [(s, columna.get((s['padre']['tabla'], s['padre']['campo_id'])), columna.get((s['hijo']['tabla'], s['hijo']['campo_id'])))
             for s in json.loads((AQUI / 'relaciones.json').read_text(encoding='utf-8'))]
    pares = [p for p in pares if p[1] and p[2]]  # fuera: campos que no se migran (zzz, etc.)

    def lado(x, y):  # no vacíos, distintos y huérfanos de x respecto de y
        (tx, cx), (ty, cy) = x, y
        return (f'(SELECT count(pg_temp.t("{cx}")) FROM espejo."{tx}"), (SELECT count(DISTINCT (tenant_id, pg_temp.t("{cx}"))) FROM espejo."{tx}" WHERE pg_temp.t("{cx}") IS NOT NULL), '
                # OFFSET 0: deja el valor ya calculado como columna, para que PostgreSQL una por hash y no renglón por renglón.
                f'(SELECT count(*) FROM (SELECT tenant_id, pg_temp.t("{cx}") v FROM espejo."{tx}" OFFSET 0) x WHERE x.v IS NOT NULL AND NOT EXISTS '
                f'(SELECT 1 FROM (SELECT tenant_id, pg_temp.t("{cy}") v FROM espejo."{ty}" OFFSET 0) y WHERE y.tenant_id = x.tenant_id AND y.v = x.v))')

    def columnas(a, b):  # mismo orden que los parámetros de veredicto()
        na, da, a_sin_b = lado(a, b).split(', (SELECT', 2)
        nb, db, b_sin_a = lado(b, a).split(', (SELECT', 2)
        return f'{na}, (SELECT{da}, {nb}, (SELECT{db}, (SELECT{a_sin_b}, (SELECT{b_sin_a}'

    previo = PREVIO.replace('trim_scale($1)::text', "nullif(trim_scale($1)::text, ''0'')") if cero_vacio else PREVIO
    sql = previo + '\n'.join(f'SELECT {i}, {columnas(a, b)};' for i, (_, a, b) in enumerate(pares))
    r = subprocess.run(['docker', 'exec', '-i', contenedor, 'psql', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt', '-F', ','],
                       input=sql, capture_output=True, text=True, encoding='utf-8')
    if r.returncode:
        sys.exit(r.stderr)
    filas, cuenta = [], {}
    for linea in r.stdout.split():
        i, *n = map(int, linea.split(','))
        s, (ta, ca), (tb, cb) = pares[i]
        v = veredicto(*n)
        cuenta[v.split(',')[0].split(':')[0]] = cuenta.get(v.split(',')[0].split(':')[0], 0) + 1
        filas.append(f"| {ta}.{ca} | {tb}.{cb} | {n[0]} / {n[1]} | {n[2]} / {n[3]} | {n[4]} | {n[5]} | {s['unico_criterio']} | {v} |")
    (AQUI / f"relaciones-comprobadas{'-cero-vacio' if cero_vacio else ''}.md").write_text(
        '# Llaves foráneas candidatas, comprobadas contra los datos\n\nGenerado por comprobar-relaciones.py. n / d: valores no vacíos / distintos.\n\n'
        '| a | b | a: n / d | b: n / d | a sin b | b sin a | Relaciones como único criterio | Veredicto |\n|---|---|---|---|---|---|---|---|\n' + '\n'.join(filas) + '\n',
        encoding='utf-8')
    print(f'{len(filas)} pares comprobados:', ', '.join(f'{k}: {v}' for k, v in sorted(cuenta.items(), key=lambda x: -x[1])))


if __name__ == '__main__':
    assert veredicto(10, 10, 50, 8, 0, 3) == 'padre a, 3 huérfanos'
    assert veredicto(50, 8, 10, 10, 0, 0) == 'padre b, sin huérfanos'
    assert veredicto(5, 3, 5, 3, 0, 0).startswith('ningún lado')
    assert veredicto(0, 0, 5, 5, 0, 0) == 'sin datos'
    sys.stdout.reconfigure(encoding='utf-8')
    main(sys.argv[sys.argv.index('--contenedor') + 1] if '--contenedor' in sys.argv else 'migracion-pg', '--cero-vacio' in sys.argv)
