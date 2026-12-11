# =============================================================================
# Wisconsin county MMR coverage for the measles resources page
#
# Wisconsin DHS files can't be read by a browser page (the server sends no CORS
# headers), so this script downloads them, keeps the county MMR measures, and writes:
#   data/wisconsin_mmr.js   loaded by index.html (works from disk and on any static host)
#   data/wisconsin_mmr.csv  the same values, for checking
#
# Sources (both update about once a year):
#   Kindergarten: Wisconsin School Immunization Assessment Data, P-01892
#     https://www.dhs.wisconsin.gov/publications/p01892.xlsx
#     Sheet "By County", column "Kindergarten: % Met Minimum MMR Requirements" (2 doses)
#   Registry (IIS): Child and Adolescent Vaccine Data, county data CSV
#     https://www.dhs.wisconsin.gov/immunization/child-adolescent-vaccine-data.htm
#     Children, "24-month olds", vaccine "MMR (1)"
#
# Run from the measles_resources folder:
#   Rscript scripts/build_wisconsin.R
# =============================================================================

suppressPackageStartupMessages({
  library(readxl)
  library(jsonlite)
})

KG_URL   <- "https://www.dhs.wisconsin.gov/publications/p01892.xlsx"
IIS_URL  <- "https://www.dhs.wisconsin.gov/immunization/county-immunization-data.csv"
IIS_PAGE <- "https://www.dhs.wisconsin.gov/immunization/child-adolescent-vaccine-data.htm"
FIPS_URL <- "https://raw.githubusercontent.com/PopHIVE/Ingest/main/resources/all_fips.csv.gz"

if (!file.exists("index.html")) stop("Run this script from the measles_resources folder.")
dir.create("data", showWarnings = FALSE)
tmp <- tempfile("wi_")
dir.create(tmp)

download <- function(url) {
  dest <- file.path(tmp, basename(url))
  download.file(url, dest, mode = "wb", quiet = TRUE, method = "libcurl",
                headers = c("User-Agent" = "Mozilla/5.0 (PopHIVE measles resources)"))
  dest
}

# -----------------------------------------------------------------------------
# County name -> 5-digit FIPS, from the PopHIVE/Ingest lookup
# -----------------------------------------------------------------------------
fips <- read.delim(gzfile(download(FIPS_URL)), colClasses = "character")
fips <- fips[substr(fips$geography, 1, 2) == "55" & nchar(fips$geography) == 5, ]

name_key <- function(x) {
  x <- tolower(trimws(x))
  x <- sub(" county$", "", x)
  x <- sub("^saint ", "st ", x)
  gsub("[^a-z]", "", x) # "St. Croix" / "Saint Croix" -> "stcroix"; "Fond Du Lac" -> "fonddulac"
}
fips_by_name <- setNames(fips$geography, name_key(fips$geography_name))

to_fips <- function(county, what) {
  g <- unname(fips_by_name[name_key(county)])
  unmatched <- unique(county[is.na(g)])
  if (length(unmatched)) stop(what, ": no FIPS match for ", paste(unmatched, collapse = ", "))
  g
}

# Percent text such as "86", "86.10%", ">95" or "N/A" -> number, plus a label when censored
parse_pct <- function(x) {
  x <- trimws(as.character(x))
  value <- suppressWarnings(as.numeric(gsub("[^0-9.]", "", x)))
  value[!grepl("[0-9]", x)] <- NA
  censored <- !is.na(value) & grepl("^[<>]", x)
  label <- ifelse(censored, paste0(substr(x, 1, 1), value, "%"), NA_character_)
  list(value = value, label = label)
}

drop_non_counties <- function(d) {
  d[!is.na(d$county) & nzchar(trimws(d$county)) &
      !tolower(trimws(d$county)) %in% c("statewide", "wisconsin", "total", "unknown"), ]
}

# -----------------------------------------------------------------------------
# 1. Kindergarten: school immunization assessment, by county
# -----------------------------------------------------------------------------
kg_col <- "Kindergarten: % Met Minimum MMR Requirements"
kg_raw <- read_excel(download(KG_URL), sheet = "By County")
missing_cols <- setdiff(c("County", "School Year", kg_col), names(kg_raw))
if (length(missing_cols)) stop("Kindergarten file is missing columns: ", paste(missing_cols, collapse = ", "))

kg <- data.frame(
  county = kg_raw$County,
  start_year = as.integer(substr(gsub("[^0-9]", "", kg_raw[["School Year"]]), 1, 4)),
  raw = as.character(kg_raw[[kg_col]]),
  stringsAsFactors = FALSE
)
kg <- drop_non_counties(kg)
p <- parse_pct(kg$raw)
kg$value <- p$value
kg$label <- p$label
kg <- kg[!is.na(kg$value) & !is.na(kg$start_year), ]
kg_year <- max(kg$start_year)
kg <- kg[kg$start_year == kg_year, ]
kg$geography <- to_fips(kg$county, "Kindergarten file")
kg_period <- sprintf("%d–%02d", kg_year, (kg_year + 1) %% 100)

# -----------------------------------------------------------------------------
# 2. Registry (WIR): 24-month-olds with 1+ dose of MMR, by county
# -----------------------------------------------------------------------------
iis_raw <- read.csv(download(IIS_URL), check.names = FALSE, fileEncoding = "latin1",
                    colClasses = "character")
names(iis_raw) <- trimws(gsub("^[^A-Za-z]+", "", names(iis_raw))) # drop byte-order mark
missing_cols <- setdiff(c("County", "Year", "Population", "vaccine", "Percent"), names(iis_raw))
if (length(missing_cols)) stop("Registry file is missing columns: ", paste(missing_cols, collapse = ", "))

iis <- iis_raw[trimws(iis_raw$Population) == "Children" & trimws(iis_raw$vaccine) == "MMR (1)", ]
iis <- data.frame(county = trimws(iis$County), year = as.integer(iis$Year), raw = iis$Percent,
                  stringsAsFactors = FALSE)
iis <- drop_non_counties(iis)
p <- parse_pct(iis$raw)
iis$value <- p$value
iis$label <- p$label
iis <- iis[!is.na(iis$value) & !is.na(iis$year), ]
iis_year <- max(iis$year)
iis <- iis[iis$year == iis_year, ]
iis$geography <- to_fips(iis$county, "Registry file")

# -----------------------------------------------------------------------------
# 3. Write outputs
# -----------------------------------------------------------------------------
as_values <- function(d) {
  setNames(lapply(seq_len(nrow(d)), function(i) list(v = d$value[i], label = d$label[i])), d$geography)
}

out <- list(
  built = format(Sys.Date()),
  kindergarten = list(
    source = "Wisconsin DHS School Immunization Assessment Data (P-01892)",
    url = KG_URL,
    measure = "Kindergartners meeting the 2-dose MMR requirement",
    period = kg_period,
    start_year = kg_year,
    values = as_values(kg)
  ),
  iis = list(
    source = "Wisconsin DHS Child and Adolescent Vaccine Data (Wisconsin Immunization Registry)",
    url = IIS_PAGE,
    measure = "24-month-olds with 1+ dose of MMR",
    period = as.character(iis_year),
    values = as_values(iis)
  )
)

json <- toJSON(out, auto_unbox = TRUE, na = "null", digits = NA, pretty = FALSE)
con <- file("data/wisconsin_mmr.js", open = "w", encoding = "UTF-8")
writeLines(c(
  sprintf("// Generated by scripts/build_wisconsin.R on %s. Do not edit by hand; re-run the script.", out$built),
  paste0("window.WISCONSIN_MMR = ", json, ";")
), con)
close(con)

csv <- rbind(
  data.frame(geography = kg$geography, county = kg$county, measure = out$kindergarten$measure,
             period = kg_period, value = kg$value, value_label = kg$label, source_url = KG_URL),
  data.frame(geography = iis$geography, county = iis$county, measure = out$iis$measure,
             period = as.character(iis_year), value = iis$value, value_label = iis$label, source_url = IIS_URL)
)
write.csv(csv[order(csv$measure, csv$geography), ], "data/wisconsin_mmr.csv", row.names = FALSE, na = "",
          fileEncoding = "UTF-8")

message(sprintf("Kindergarten: %d counties, %s school year, median %.1f%%", nrow(kg), kg_period, median(kg$value)))
message(sprintf("Registry: %d counties, %d, median %.1f%%", nrow(iis), iis_year, median(iis$value)))
message("Wrote data/wisconsin_mmr.js and data/wisconsin_mmr.csv")
