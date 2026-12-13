# PopHIVE measles resources page

**Live page: https://pophive.github.io/measles_resources/**

Served by GitHub Pages from the root of the `main` branch. Every push to `main` redeploys the page within a minute or two. `.nojekyll` tells Pages to serve the files as they are, without a Jekyll build.

A single static page, `index.html`, with:

1. A prominent link to the [Yale VMoC Measles Special Reports](https://speakerdeck.com/ysph_vmoc), plus a "Latest report" link read from the VMoC manifest.
2. Links to the AAP's December 2026 guidance on an early MMR dose ("Dose 0") for some infants 6–11 months: the [AAP News article](https://publications.aap.org/aapnews/news/36886) and the [Red Book Emerging Issue Brief](https://publications.aap.org/redbook/resources/36740/).
3. A state-level map of measles activity and early-MMR public health advisories. States with 50 or more cases in the past 4 weeks (from the [Johns Hopkins U.S. Measles Tracker](https://publichealth.jhu.edu/ivac/measles-tracker) state series) or a cited state or local early-MMR advisory receive a clickable caution icon that filters the table below to show the state total, live [Yale VMoC](https://speakerdeck.com/ysph_vmoc) situation brief, statewide guidance, and counties of concern.
4. A county map of kindergarten MMR coverage (Washington Post data, from the PopHIVE/Ingest childhood immunization bundle).
5. A county map of MMR coverage among young children from state immunization registries (PopHIVE/state_iis_scrapers).

The page fetches most data from GitHub each time it opens, so it updates when the source repos update. Curated state and county early-MMR health advisories live in `data/health_alerts.js` (mirrored in `data/health_alerts.csv`), and Wisconsin's vaccination coverage comes from a small file built by an R script (see below). The page is hosted on GitHub Pages (above); `index.html` and the `data/` folder also work on any other static host, or when opened over a local static server.

## Wisconsin (Wisconsin DHS data)

For Wisconsin, both coverage maps use Wisconsin DHS data:

| Map | Source | Measure |
|---|---|---|
| Kindergarten (replaces the Washington Post values) | [School Immunization Assessment Data, P-01892](https://www.dhs.wisconsin.gov/publications/p01892.xlsx), sheet "By County" | "Kindergarten: % Met Minimum MMR Requirements" (2 doses), latest school year (2025–26). Pepin County is reported as ">95"; it is plotted at 95% and labeled ">95%". |
| Registry (IIS) | [Child and Adolescent Vaccine Data](https://www.dhs.wisconsin.gov/immunization/child-adolescent-vaccine-data.htm), county data CSV | 24-month-olds with 1+ dose of MMR ("MMR (1)"), latest year (2025) |

The DHS server doesn't allow browser pages to fetch its files (no CORS headers), so `scripts/build_wisconsin.R` downloads both files and writes `data/wisconsin_mmr.js`, which the page loads. It also writes `data/wisconsin_mmr.csv`, the same values in a form that's easy to check. Both DHS sources update about once a year. To refresh, run from this folder:

```sh
Rscript scripts/build_wisconsin.R
```

It needs the readxl and jsonlite packages, maps county names to FIPS with `PopHIVE/Ingest/resources/all_fips.csv.gz`, and stops with an error if a county name doesn't match. If `data/wisconsin_mmr.js` is missing, the page falls back to the Washington Post kindergarten values for Wisconsin and shows no Wisconsin registry data.

The `iis_wi` source in PopHIVE/state_iis_scrapers scrapes the DHS *adult* vaccine page, so it has no childhood MMR. Adding the child county CSV and P-01892 there (as `iis_wi` and a new `schoolvax_wi`) would let the page read Wisconsin from GitHub like the other states and drop this script.

## Data loaded at page view

| What | URL |
|---|---|
| JHU county cases (weekly new cases, weeks ending Saturday) | `PopHIVE/Ingest/main/data/bundle_measles/dist/measles_county.parquet`, rows with `source == "jhu_measles_cases"` |
| JHU state cases (weekly new cases, weeks ending Saturday) | `PopHIVE/Ingest/main/data/bundle_measles/dist/measles_state.parquet`, rows with `source == "jhu_measles_cases"` |
| VMoC report list, for the "Latest report" link and week matching | `PopHIVE/VMOC_Measles/main/raw/manifest.csv` |
| VMoC extracted report text, for state situation briefs | `PopHIVE/VMOC_Measles/main/data/json/reports/<report_id>.json` |
| Curated state and county early-MMR health advisories | `data/health_alerts.js` (also saved as `data/health_alerts.csv` for review) |
| Kindergarten MMR coverage | `PopHIVE/Ingest/main/data/bundle_childhood_immunizations/dist/wapo_vax_counties.parquet` |
| Connecticut planning-region ↔ county crosswalk | `data/ct_crosswalk.csv` (2020 Census town-population weights embedded in `index.html`) |
| Registry (IIS) MMR coverage | `PopHIVE/state_iis_scrapers/main/data/iis_<state>/standard/*.csv.gz`, one file per state (list in `IIS` in the script) |
| State and county boundaries | `us-atlas@3.0.1/counties-albers-10m.json` (jsDelivr) |
| Wisconsin kindergarten and registry MMR | `data/wisconsin_mmr.js`, a local file built by `scripts/build_wisconsin.R` |

Libraries: d3 7.9.0, topojson-client 3.1.0, hyparquet 1.33.1 (for reading parquet in the browser).

## How the state caution map and table work

Case counts come from the [Johns Hopkins University U.S. Measles Tracker](https://publichealth.jhu.edu/ivac/measles-tracker) (`CSSEGISandData/measles_data`), ingested as weekly new laboratory-confirmed cases per state (`measles_state.parquet`) and per county (`measles_county.parquet`) for weeks ending Saturday (from January 2025). For the selected week T:

- **Past week** = cases in week T
- **Past 4 weeks** = cases in weeks T, T−7, T−14, and T−21 days
- **Since Jan 2025** = all cases from the first week of the series through T

All states are shaded neutral gray on the map. A state receives a **clickable caution icon** when either:

1. Its 4-week state total in `measles_state.parquet` is **50 or more** (read directly from the state table, not summed from county rows), or
2. The state or any county within it has a cited early-MMR (6–11 months) public health advisory in `data/health_alerts.js`.

Clicking a state's caution icon (or its filter pill / table row) highlights the state on the map and filters the table below to display:

- The **state-level totals** (`measles_state.parquet`), any **cited statewide early-MMR guidance** (with direct primary-source citations on every claim), and the **Yale VMoC state situation brief** drawn live from `PopHIVE/VMOC_Measles`.
- Every **county of concern** in that state: all counties with **1 or more cases in the past 4 weeks** (`measles_county.parquet`) plus any county with its own cited county-level advisory (even if it reported 0 recent cases).

The first 3 weeks of the series (Jan 18–Feb 1, 2025) are left out of the week selector so every listed week has a full 4-week window. A week ending today or later is labeled "in progress".

State totals in `measles_state.parquet` include cases reported without a county. In the county series (`measles_county.parquet`), cases reported for a multi-county health district or region are placed in one county, usually the largest, and most cases reported without a county are omitted from county-level counts.

## Registry (IIS) map: which measure per state

The map uses one MMR measure per state, about age 2 (19–35 months, 24 months, 2 years, or 3 years for Oklahoma). Each state uses its latest data date. The `IIS` array in the script sets the file, column, and age filter for each state; Wisconsin comes from `data/wisconsin_mmr.js` instead (see above). Data dates range from 2019 (Montana) to 2026.

Not shown, and listed on the page:

- **Tennessee**: the ages 2–3 MMR rate has a county median of about 41%. That looks like a different denominator or method, not real coverage.
- **Washington**: `iis_infant_mmr_rate` and `iis_child_mmr_rate` hold values in the thousands to millions. This is an upstream scraper issue worth fixing in state_iis_scrapers.
- **Texas, West Virginia**: dose counts only, no rates.

Cleaning applied to both coverage maps:

- North Dakota's rates are stored as proportions, so they are multiplied by 100. The page does this automatically for any state whose maximum value is ≤ 1.5.
- Rows with `suppressed_flag == 1` are dropped.
- County values under 20% are treated as data errors and not shown. Today that removes 3 Iowa values (about 1%) and 2 Georgia kindergarten values (0% and 4%). The page reports the count.

## Connecticut planning-region to county crosswalk

Connecticut kindergarten MMR coverage in `wapo_vax_counties.parquet` is reported for Connecticut's 9 modern planning regions (`09110`–`09190`, adopted as Census county equivalents in 2022), whereas `us-atlas@3.0.1/counties-albers-10m.json` uses the 8 historical county polygons (`09001`–`09015`). Because none of Connecticut's 169 municipalities is split across either boundary set, `index.html` maps planning-region kindergarten rates onto the 8 county polygons using exact 2020 Census town-population weights (saved for reference in `data/ct_crosswalk.csv`, built from the [CTData Collaborative 2022 Crosswalk](https://github.com/CT-Data-Collaborative/2022-tract-crosswalk) and [U.S. Census Bureau subcounty population data](https://www2.census.gov/programs-surveys/popest/datasets/2020-2023/cities/totals/sub-est2023_9.csv)). Hovering any Connecticut county on the kindergarten map displays both the weighted county MMR rate and its constituent planning regions and population shares. (Connecticut's state case total is read directly from `measles_state.parquet`, and `CT_PLANNING_REGIONS` also labels any planning-region codes in `measles_county.parquet`.)
