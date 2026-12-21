#!/usr/bin/env python3
"""Build dist/data/place_county_crosswalk.csv: every US town / city / village / CDP -> the county (or counties) it lies in.

Sources (U.S. Census Bureau 2020 geographic codes):
  * Place-by-county files  (incorporated places + census designated places)
      https://www2.census.gov/geo/docs/reference/codes2020/place_by_cou/
  * County-subdivision files (only functioning minor civil divisions: towns / townships, classes T1, T5, T9;
    these are the "towns" of New England, NY, NJ, PA, MI, WI, MN, ...). CCDs and unorganized territories are skipped.
Connecticut: the Census 2020 files use the 8 historical counties, so each CT town is also linked to its
2022 planning region using dist/data/ct_crosswalk.csv (the page's lookup lists both).

Output columns: name, state_fips, type, county_fips (";"-separated when a place spans several counties).
Run from the repo root:  python scripts/build_place_crosswalk.py
"""
import csv, io, re, sys, urllib.request
from collections import OrderedDict

BASE = 'https://www2.census.gov/geo/docs/reference/codes2020/'
UA = {'User-Agent': 'measles-resources-build/1.0'}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read().decode('utf-8-sig', 'replace')


def listing(path):
    html = get(BASE + path)
    return sorted(set(re.findall(r'href="(st\d\d_[^"]+\.txt)"', html)))


def rows(txt):
    return csv.DictReader(io.StringIO(txt), delimiter='|')


def main():
    places = OrderedDict()   # (state, base-name key, type) -> dict
    def add(st, name, typ, county):
        key = (st, name.lower(), typ)
        d = places.setdefault(key, {'name': name, 'st': st, 'type': typ, 'counties': []})
        if county not in d['counties']:
            d['counties'].append(county)

    for f in listing('place_by_cou/'):
        for r in rows(get(BASE + 'place_by_cou/' + f)):
            if r['FUNCSTAT'] not in ('A', 'S', 'F', 'N', 'C', 'I', 'B', 'E', 'G'):
                continue
            typ = 'CDP' if r['TYPE'].startswith('CENSUS') else 'place'
            add(r['STATEFP'], r['PLACENAME'], typ, r['STATEFP'] + r['COUNTYFP'])

    for f in listing('cousub/'):
        for r in rows(get(BASE + 'cousub/' + f)):
            if r['CLASSFP'] not in ('T1', 'T5', 'T9'):
                continue
            nm = r['COUSUBNAME']
            if nm.lower().startswith('county subdivisions not defined'):
                continue
            # a town that is also an incorporated place of the same name (e.g. "Boston city") is already in
            # `places`; only add when the name is new for that state+county.
            add(r['STATEFP'], nm, 'town', r['STATEFP'] + r['COUNTYFP'])

    # Connecticut: add planning-region codes next to the historical county code.
    ct = {}
    with open('dist/data/ct_crosswalk.csv', newline='', encoding='utf-8') as fh:
        for r in csv.DictReader(fh):
            for t in r['towns'].split(';'):
                ct.setdefault(t.strip().lower(), set()).add(r['planning_region_fips_2022'])

    out = []
    for d in places.values():
        cs = list(d['counties'])
        if d['st'] == '09':
            base = re.sub(r'\s+(town|city|borough|CDP)$', '', d['name'], flags=re.I).lower()
            cs += sorted(ct.get(base, []))
        out.append((d['name'], d['st'], d['type'], ';'.join(cs)))
    rank = {'place': 0, 'town': 1, 'CDP': 2}   # prefer the governing unit over a same-name CDP
    strip = lambda n: re.sub(r'\s+(city|town|village|borough|township|CDP|municipality)$', '', n, flags=re.I).lower()
    out.sort(key=lambda x: (x[1], strip(x[0]), rank[x[2]], x[0].lower()))

    # a "town" subdivision duplicating a "place" of the same name+counties adds nothing
    seen, final = set(), []
    for n, st, t, c in out:
        k = (st, strip(n), c)
        if k in seen:
            continue
        seen.add(k)
        final.append((n, st, t, c))

    with open('dist/data/place_county_crosswalk.csv', 'w', newline='', encoding='utf-8') as fh:
        w = csv.writer(fh, lineterminator='\n')
        w.writerow(['name', 'state_fips', 'type', 'county_fips'])
        w.writerows(final)
    print(len(final), 'places written')


if __name__ == '__main__':
    sys.exit(main())
