# PopHIVE measles resources page

**Live page: https://pophive.github.io/measles_resources/**

Served by GitHub Pages from the root of the `main` branch. Every push to `main` redeploys the page within a minute or two. `.nojekyll` tells Pages to serve the files as they are, without a Jekyll build.

A single static page, `index.html`, with:

1. A prominent link to the [Yale VMoC Measles Special Reports](https://speakerdeck.com/ysph_vmoc), plus a "Latest report" link read from the VMoC manifest.
2. Links to the AAP's December 2026 guidance on an early MMR dose ("Dose 0") for some infants 6–11 months: the [AAP News article](https://publications.aap.org/aapnews/news/36886) and the [Red Book Emerging Issue Brief](https://publications.aap.org/redbook/resources/36740/).
3. A state and county map of measles cases from the Johns Hopkins University Measles Tracking Team (JHU rows of the PopHIVE/Ingest measles bundle) for the most recent 4-week period. A week selector shows earlier weeks.
4. A county map of kindergarten MMR coverage (Washington Post data, from the PopHIVE/Ingest childhood immunization bundle).
5. A county map of MMR coverage among young children from state immunization registries (PopHIVE/state_iis_scrapers).

The page fetches most data from GitHub each time it opens, so it updates when the source repos update. Wisconsin is the exception (see below): its data come from a small file built by an R script. The page is hosted on GitHub Pages (above); `index.html` and the `data/` folder also work on any other static host, or when opened directly from disk.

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
| VMoC report list, for the "Latest report" link | `PopHIVE/VMOC_Measles/main/raw/manifest.csv` |
| Kindergarten MMR coverage | `PopHIVE/Ingest/main/data/bundle_childhood_immunizations/dist/wapo_vax_counties.parquet` |
| Registry (IIS) MMR coverage | `PopHIVE/state_iis_scrapers/main/data/iis_<state>/standard/*.csv.gz`, one file per state (list in `IIS` in the script) |
| County boundaries | `us-atlas@3.0.1/counties-albers-10m.json` (jsDelivr) |
| Wisconsin kindergarten and registry MMR | `data/wisconsin_mmr.js`, a local file built by `scripts/build_wisconsin.R` |

Libraries: d3 7.9.0, topojson-client 3.1.0, hyparquet 1.33.1 (for reading parquet in the browser).

## How the case map is colored

The bundle's JHU rows are weekly new laboratory-confirmed cases per state (`measles_state.parquet`) and per county (`measles_county.parquet`), by the date health departments reported them, for weeks ending Saturday (from January 2025). Every state or county that has reported a case has a row for every week, 0 when it had none. For the selected week T:

- **Past week** = cases in week T
- **Past 4 weeks** = cases in weeks T, T−7, T−14, and T−21 days
- **Since Jan 2025** = all cases from the first week of the series through T

| Color | Default rule |
|---|---|
| Red | Entire state turns red when the state has 50 or more cases in the past 4 weeks |
| Yellow | Counties with 3 or more cases in the past 4 weeks, in states below the red threshold |
| Blue | Counties with 0–2 cases in the past 4 weeks, in states below the red threshold (including counties not in the JHU data) |

A two-handle slider above the map moves the thresholds: the left handle sets the county yellow threshold, and the right handle sets the state red threshold. The map, counts, headline and table colors update as it moves, and "Reset to 3 and 50" restores the defaults. The handles snap to the values in `THR_STEPS` (1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000), which are finer at the low end because most county counts are small. The handles can't cross: yellow always starts at least one step below red. To change the defaults, edit `THR_DEFAULT`; both values must be in `THR_STEPS`.

The first 3 weeks of the county series (Jan 18–Feb 1, 2025) are left out of the week selector so every listed week has a full 4-week window. A week ending today or later is labeled "in progress".

The JHU ingest (`PopHIVE/Ingest/data/measles_jhu/ingest.R`) includes cases reported without a county in the state totals (`measles_state.parquet`). In the county file (`measles_county.parquet`), cases reported for a multi-county health district or region are placed in one county, usually the largest, and most cases reported without a county are omitted from county-level counts.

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

## Known gaps

- Connecticut data use the 2022 planning regions (09110–09190). The county boundary file has the old 8 counties, so Connecticut is blank on the kindergarten map, and its county-level JHU cases (1 case so far, in 09170) don't show on the case map unless Connecticut's state total reaches the state-level red threshold.
