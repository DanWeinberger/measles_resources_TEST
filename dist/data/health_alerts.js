// Curated state and county health alerts / early-MMR (6-11 months) guidance.
// Every assertion and date carries an explicit `citations` array of `{label, url}` primary sources.
// `status`: "confirmed" for user-provided entries; "draft" for newly researched entries pending review.
window.HEALTH_ALERTS = {
  updated: "2026-12-12",
  alerts: [
    {
      id: "ut-state",
      level: "state",
      state_fips: "49",
      state_name: "Utah",
      geography: "49",
      jurisdiction: "Utah (statewide)",
      title: "Utah DHHS Measles Provider Guidance",
      url: "https://epi.utah.gov/measles-providers/#early-vaccination-guidance",
      date: "2026-06-25",
      date_label: "Last updated 6/25/26 on website",
      status: "confirmed",
      claims: [
        {
          text: "On Dec. 10, 2025, Utah DHHS cited evidence of unrecognized community spread in many parts of the state and encouraged clinicians to \"discuss\" the risks and benefits of an early, extra MMR dose with parents of infants 6–12 months.",
          citations: [
            {label: "Utah DHHS clinician update, 12/10/25 (archived by Utah AFP)", url: "https://utahafp.org/12-10-25-updated-measles-and-mmr-information/"}
          ]
        },
        {
          text: "As updated June 25, 2026, the live Utah DHHS provider page covers infants under 1 year who live in or plan to travel to Utah, stating that because local community spread is currently low, clinicians could consider delaying an extra MMR dose for infants under 12 months not traveling to areas with community spread (while noting an early, extra dose remains allowable at 6+ months).",
          citations: [
            {label: "Utah DHHS Early Vaccination Guidance (updated 6/25/26)", url: "https://epi.utah.gov/measles-providers/#early-vaccination-guidance"}
          ]
        }
      ]
    },
    {
      id: "ny-tompkins",
      level: "county",
      state_fips: "36",
      state_name: "New York",
      geography: "36109",
      county_name: "Tompkins",
      jurisdiction: "Tompkins County, NY",
      title: "Tompkins County Whole Health press release",
      url: "https://www.tompkinscountyny.gov/All-Departments/Whole-Health/Whole-Health-Press-Room/2026-11-November/MMR-at-6-months",
      date: "2026-11-06",
      date_label: "Published 11/6/26",
      status: "confirmed",
      claims: [
        {
          text: "Advises families to vaccinate infants ages 6–11 months with an early \"dose zero\" MMR vaccine (followed by the routine two-dose series at 12 months and 4 years), citing measles cases in neighboring counties.",
          citations: [
            {label: "Tompkins County Whole Health (11/6/26)", url: "https://www.tompkinscountyny.gov/All-Departments/Whole-Health/Whole-Health-Press-Room/2026-11-November/MMR-at-6-months"}
          ]
        }
      ]
    },
    {
      id: "wi-state",
      level: "state",
      state_fips: "55",
      state_name: "Wisconsin",
      geography: "55",
      jurisdiction: "Wisconsin (outbreak-affected communities)",
      title: "Wisconsin DHS Health Alert #73",
      url: "https://content.govdelivery.com/accounts/WIDHS/bulletins/430f534",
      date: "2026-11-03",
      date_label: "Issued 11/3/26",
      status: "confirmed",
      claims: [
        {
          text: "Recommends one early MMR dose for infants 6–11 months who are significantly likely to be exposed (living with a case or quarantined contact, regular contact or close-knit network ties to an outbreak-affected community, or residing in a jurisdiction determined to have generalized community spread); does not count toward the routine 2-dose series starting at 12 months.",
          citations: [
            {label: "Wisconsin DHS Health Alert #73 (11/3/26)", url: "https://content.govdelivery.com/accounts/WIDHS/bulletins/430f534"}
          ]
        },
        {
          text: "States that giving MMR before 12 months is not recommended for every child in Wisconsin or for every child in any one county, and advises shared decision-making if a family requests an early dose outside high-risk criteria.",
          citations: [
            {label: "Wisconsin DHS Health Alert #73 (11/3/26)", url: "https://content.govdelivery.com/accounts/WIDHS/bulletins/430f534"},
            {label: "WI DHS Measles Outbreak page (revised 12/11/26)", url: "https://www.dhs.wisconsin.gov/outbreaks/measles.htm"}
          ]
        }
      ]
    },
    {
      id: "pa-state",
      level: "state",
      state_fips: "42",
      state_name: "Pennsylvania",
      geography: "42",
      jurisdiction: "Pennsylvania (sustained-transmission counties)",
      title: "PA DOH Health Update 2026-PAHAN-838 (PDF)",
      url: "https://www.pa.gov/content/dam/copapwp-pagov/en/health/documents/topics/documents/2026%20HAN/2026-838-08-24-upd-update%20measles.pdf",
      date: "2026-12-09",
      date_label: "PA-HAN 8/24/26; reiterated 12/9/26",
      status: "confirmed",
      claims: [
        {
          text: "Recommends one supplementary early MMR dose (\"Dose Zero\") for infants 6 through 11 months living in or traveling to counties with active sustained community transmission of measles, followed by two routine doses starting at 12–15 months.",
          citations: [
            {label: "2026-PAHAN-838-08-24-UPD (8/24/26 PDF)", url: "https://www.pa.gov/content/dam/copapwp-pagov/en/health/documents/topics/documents/2026%20HAN/2026-838-08-24-upd-update%20measles.pdf"}
          ]
        },
        {
          text: "Reaffirmed Dec. 9, 2026 for infants 6 through 11 months who live in or travel to counties flagged for sustained community transmission on the PA DOH measles dashboard.",
          citations: [
            {label: "PA DOH Statewide Update (12/9/26)", url: "https://www.pa.gov/agencies/health/newsroom/pa-department-of-health-provides-statewide-update-on-measles-out23"},
            {label: "PA DOH Measles Dashboard", url: "https://www.pa.gov/agencies/health/diseases-conditions/infectious-disease/measles"}
          ]
        }
      ]
    },
    {
      id: "in-state",
      level: "state",
      state_fips: "18",
      state_name: "Indiana",
      geography: "18",
      jurisdiction: "Indiana (sustained-spread outbreak areas)",
      title: "Indiana DOH Measles Outbreak Playbook (PDF)",
      url: "https://www.in.gov/health/idepd/files/IDOH%20Measles%20Playbook%20-%20November%202026.pdf",
      date: "2026-11-01",
      date_label: "Published Nov. 2026",
      status: "confirmed",
      claims: [
        {
          text: "Notes that in areas with sustained community spread during an outbreak, CDC recommendations include discussing one \"zero dose\" MMR for infants 6–11 months with their family doctor (with 2 routine doses still required starting at 12 months and at least 28 days after the zero dose).",
          citations: [
            {label: "IDOH Measles Outbreak Playbook (Nov. 2026 PDF)", url: "https://www.in.gov/health/idepd/files/IDOH%20Measles%20Playbook%20-%20November%202026.pdf"},
            {label: "IDOH Measles Resource Page", url: "https://www.in.gov/health/idepd/diseases-and-conditions-resource-page/measles"}
          ]
        }
      ]
    },
    {
      id: "oh-state",
      level: "state",
      state_fips: "39",
      state_name: "Ohio",
      geography: "39",
      jurisdiction: "Ohio (outbreak areas)",
      title: "Ohio DOH Measles OPHCS Alert (PDF via MCMS)",
      url: "https://www.mcmsoh.org/wp-content/uploads/2026/10/BID-VPD-Measles-OPHCS-Alert-Oct-2026.pdf",
      date: "2026-10-05",
      date_label: "Issued 10/5/26",
      status: "confirmed",
      claims: [
        {
          text: "Recommends an early MMR dose for children aged 6–11 months who live in or are traveling to an outbreak area (or traveling internationally), advising clinicians to weigh outbreak protection against decreased immune responses before 12 months (two routine doses are still required after age 1).",
          citations: [
            {label: "ODH OPHCS Measles Alert (10/5/26 PDF via MCMS)", url: "https://www.mcmsoh.org/wp-content/uploads/2026/10/BID-VPD-Measles-OPHCS-Alert-Oct-2026.pdf"}
          ]
        }
      ]
    },
    {
      id: "mn-state",
      level: "state",
      state_fips: "27",
      state_name: "Minnesota",
      geography: "27",
      jurisdiction: "Minnesota (community outbreak areas)",
      title: "Minnesota Dept. of Health Measles Vaccination Recommendations",
      url: "https://www.health.state.mn.us/diseases/measles/hcp/vaxrecs.html",
      date: "2026-12-11",
      date_label: "Last updated 12/11/26",
      status: "confirmed",
      claims: [
        {
          text: "Advises offering one early MMR dose (\"Dose 0\") to infants ages 6 to 11 months living in or traveling to domestic areas with measles outbreaks impacting the community at large as defined by public health officials (followed by two routine doses starting at 12 months).",
          citations: [
            {label: "MDH Measles Vaccination Recommendations (updated 12/11/26)", url: "https://www.health.state.mn.us/diseases/measles/hcp/vaxrecs.html"}
          ]
        }
      ]
    },
    {
      id: "ny-state",
      level: "state",
      state_fips: "36",
      state_name: "New York",
      geography: "36",
      jurisdiction: "New York (outbreak areas)",
      title: "NYSDOH Health Advisory: Prevention of Measles in Infants (PDF)",
      url: "https://www.health.ny.gov/diseases/communicable/measles/providers/docs/2026-11-10_health_advisory.pdf",
      date: "2026-11-10",
      date_label: "Issued 11/10/26",
      status: "confirmed",
      claims: [
        {
          text: "States that an early dose of MMR vaccine for infants aged 6–11 months who live in or are traveling to an outbreak area minimizes the risk of disease and death during measles outbreaks (supplementing NYSDOH's Aug. 21, 2026 health advisory).",
          citations: [
            {label: "NYSDOH Health Advisory (11/10/26 PDF)", url: "https://www.health.ny.gov/diseases/communicable/measles/providers/docs/2026-11-10_health_advisory.pdf"}
          ]
        }
      ]
    },
    {
      id: "ny-erie",
      level: "county",
      state_fips: "36",
      state_name: "New York",
      geography: "36029",
      county_name: "Erie",
      jurisdiction: "Erie County, NY",
      title: "Erie County DOH Health Advisory #376 (PDF)",
      url: "https://www3.erie.gov/health/sites/www3.erie.gov.health/files/2026-11/health-advisory_measles_advisory-376.pdf",
      date: "2026-11-09",
      date_label: "Issued 11/9/26",
      status: "confirmed",
      claims: [
        {
          text: "Shares NYSDOH outbreak vaccination recommendations with Erie County clinicians: in an outbreak area, infants 6–11 months should receive one early MMR dose (which does not count toward the routine two-dose series starting at 12 months).",
          citations: [
            {label: "Erie County DOH Health Advisory #376 (11/9/26 PDF)", url: "https://www3.erie.gov/health/sites/www3.erie.gov.health/files/2026-11/health-advisory_measles_advisory-376.pdf"}
          ]
        }
      ]
    },
    {
      id: "ky-state",
      level: "state",
      state_fips: "21",
      state_name: "Kentucky",
      geography: "21",
      jurisdiction: "Kentucky (active-transmission areas)",
      title: "Kentucky DPH Health Alert 2026-05 (PDF)",
      url: "https://www.chfs.ky.gov/agencies/dph/dehp/idb/Documents/KDPH_Measles_HAN_14OCT2026.pdf",
      date: "2026-10-14",
      date_label: "Issued 10/14/26",
      status: "confirmed",
      claims: [
        {
          text: "States that in areas with active measles transmission, or for infants traveling internationally or to areas with an active outbreak, an early supplementary MMR dose (\"Dose Zero\") for infants 6 through 11 months should be considered, while noting early MMR is not universally recommended for all infants in this age group statewide.",
          citations: [
            {label: "KDPH Health Alert 2026-05 (10/14/26 PDF)", url: "https://www.chfs.ky.gov/agencies/dph/dehp/idb/Documents/KDPH_Measles_HAN_14OCT2026.pdf"}
          ]
        }
      ]
    },
    {
      id: "va-state",
      level: "state",
      state_fips: "51",
      state_name: "Virginia",
      geography: "51",
      jurisdiction: "Virginia (outbreak areas)",
      title: "Virginia DOH Outbreak Vaccine Recommendations (PDF)",
      url: "https://www.vdh.virginia.gov/content/uploads/sites/3/Measles-Outbreak-Vaccine-Recommendations.pdf",
      date: "2026-12-10",
      date_label: "Updated 12/2026",
      status: "confirmed",
      claims: [
        {
          text: "Recommends one early MMR dose for babies 6–11 months old when living in or traveling to an outbreak area (or traveling internationally), followed by 2 additional MMR doses according to the routine schedule starting at 12–15 months.",
          citations: [
            {label: "VDH Measles Outbreak Vaccine Recommendations (updated 12/2026 PDF)", url: "https://www.vdh.virginia.gov/content/uploads/sites/3/Measles-Outbreak-Vaccine-Recommendations.pdf"}
          ]
        }
      ]
    }
  ]
};
