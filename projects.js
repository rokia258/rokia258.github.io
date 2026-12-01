/* =====================================================================
   EDIT THIS FILE TO UPDATE YOUR WEBSITE
   ---------------------------------------------------------------------
   - Change your name, intro and links in the "profile" part.
   - Add a project by copying one { ... } block inside "projects".
   - Put the project's files in the "files" folder and point to them.
   - Leave a value as "" to hide it.

   Section types you can use inside a project's "sections" list:
     { type: "excel",    label: "...", file: "files/name.xlsx" }      -> searchable, sortable table of every sheet
     { type: "csv",      label: "...", file: "files/name.csv" }       -> same, for a .csv file
     { type: "notebook", label: "...", file: "files/name.ipynb" }     -> Jupyter notebook with code and outputs
     { type: "pdf",      label: "...", file: "files/name.pdf" }       -> PDF shown page by page
     { type: "tableau",  label: "...", url: "https://public.tableau.com/views/..." }  -> live Tableau Public embed
     { type: "image",    label: "...", file: "files/name.png", caption: "..." }
     { type: "text",     label: "...", text: `## Heading\nParagraph...\n- bullet` }
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Joseph MacDonald",
    role: "Data Analyst",
    intro:
      "I turn messy public data into clear stories that people can act on, using Excel, Python and Tableau. Below are projects you can explore right here: open the data, run through the charts and read the code.",
    email: "",        // e.g. "you@example.com"
    linkedin: "",     // e.g. "https://www.linkedin.com/in/your-name"
    github: "",       // e.g. "https://github.com/your-name"
    resume: "",       // e.g. "files/Resume.pdf"
    skills: ["Excel", "Python (pandas)", "Tableau", "Data cleaning", "Data storytelling"],
  },

  projects: [
    {
      id: "eu-heat",
      title: "Who is most at risk from Europe's rising heat?",
      kicker: "Capstone project",
      summary:
        "An analysis of projected temperature-related mortality in 854 European cities, looking for the regions and age groups most exposed to excess heat, so policymakers and the public can prepare.",
      tools: ["Excel", "Python", "Tableau"],
      stats: [
        { value: "854", label: "European cities" },
        { value: "30", label: "countries" },
        { value: "4,270", label: "rows after cleaning" },
        { value: "Milan", label: "highest average excess heat" },
      ],
      finding:
        "Southern Europe, led by Milan, Rome, Naples and Athens, faces the most excess heat, and the oldest age groups carry the greatest risk. Milan appears on both the hottest and coldest lists.",
      sections: [
        {
          type: "heat-story",
          label: "Interactive story",
          data: "data/cities.json",
          // One step per Tableau story point. view: regions | map | regionbars | topcities | grid
          // metric: heat | cold | death
          steps: [
            { title: "Four regions", view: "regions", metric: "heat",
              caption: "A breakdown of the four main EU regions tracked in the data. Each map highlights one region's cities, sized by population." },
            { title: "Where the heat is", view: "map", metric: "heat",
              caption: "Excess heat by city. Southern countries like Italy, Spain and Greece show a large increase. Hover over major cities like Rome, Naples and Madrid to see that the death rate is increasing as well." },
            { title: "Regions by age group", view: "regionbars", metric: "heat",
              caption: "Death rates are naturally higher for older age groups, but excess heat averages in the Southern and Western regions show consistent heat rise that could be contributing to mortality. Heat can also be deadly for workers aged 45 to 64, just before typical retirement age." },
            { title: "The hottest cities", view: "topcities", metric: "heat",
              caption: "Breaking down estimated excess heat for major cities, Milan, Rome, Naples and Athens lead. These cities already experience excess heat and are projected to see a continued increase." },
            { title: "Age groups at risk", view: "grid", metric: "heat",
              caption: "Across the most affected cities, older age groups stand to suffer the most health risk as temperatures rise. Milan and Rome appear again, so these areas need better heat awareness and better care for older residents." },
            { title: "The cold side", view: "grid", metric: "cold",
              caption: "Excess cold was recorded too, and it shifts which places are affected: London and Paris see high cold-related mortality. Milan appears at both extremes, a serious concern since its population faces temperature-related risk in every season." },
          ],
        },
        { type: "tableau", label: "Tableau Public", url: "" }, // paste your Tableau Public link here
        { type: "excel", label: "Excel workbook", file: "files/Capstone_Excel.xlsx" },
        { type: "notebook", label: "Python notebook", file: "files/Capstone.ipynb" },
        {
          type: "text",
          label: "Documentation",
          pdf: "files/Capstone_Documentation.pdf",
          text: `## Problem
Average heat indexes are rising across Europe, contributing to a growing number of heat-related health issues. Extended periods of extreme heat can lead to dehydration, heat exhaustion and other stress, which highlights the need for adaptation strategies and improved public health.

## Goal
Identify the populations most affected by heat exposure in the EU, focusing on:
- Children
- The elderly
- Those with pre-existing conditions (chronic illness, respiratory issues, etc.)

## Success metrics
Look at a minimum of 10 countries with populations over 1 million to find the regions most impacted, and develop a threshold to flag regions, for instance when a certain number of people are being hospitalized.

## Risks
Population and heat records. Some smaller countries may not have enough historical data to show strongly that heat is rising in their regions.

## Audience
Policymakers, who can direct funds to health institutions to prepare for climate-related health issues, and the public, who need to understand how these changes affect health so they can influence who is elected and how their tax money is spent.

## Tools
- Excel: data cleaning and organization
- Python: data cleaning and visualization
- Tableau: visualizations and storytelling

## Approach
Review the main dataset and supplement it with other research and data to test the hypothesis that rising temperatures are increasing mortality and health issues in Europe.

## Strengths and weaknesses
The main weakness is the limited scope of the dataset: it covers Europe only, so it does not give a global picture of how temperature affects health.

## Recommendation
Governments and scientists working on climate change and heat should focus on southern Europe. In Italy, Spain and Greece, rising temperatures could shrink workforces over time through excess deaths, hurting economies and communities. It is also an opportunity to invest in green solutions that create jobs and prepare for future climate crises.

## Sources
- [Projection of temperature-related mortality in 854 European cities (Zenodo)](https://zenodo.org/records/14004322)
- [Data visualized: EHM Lab projection map](https://ehm-lab.shinyapps.io/vistemphip/)
- [Article: Nature Medicine](https://www.nature.com/articles/s41591-024-03452-2)
- [Research: LSHTM EHM Lab](https://www.lshtm.ac.uk/research/centres-projects-groups/ehm-lab#research)`,
        },
      ],
      downloads: [
        { label: "Tableau workbook (.twbx)", file: "files/Capstone.twbx" },
        { label: "Excel workbook (.xlsx)", file: "files/Capstone_Excel.xlsx" },
        { label: "Jupyter notebook (.ipynb)", file: "files/Capstone.ipynb" },
        { label: "Documentation (.pdf)", file: "files/Capstone_Documentation.pdf" },
      ],
    },

    /* ---- Copy this block to add another project ----
    {
      id: "my-next-project",
      title: "Project title",
      kicker: "Excel project",
      summary: "One or two sentences about the question and what you found.",
      tools: ["Excel"],
      stats: [ { value: "12k", label: "rows analysed" } ],
      finding: "The main takeaway in one sentence.",
      sections: [
        { type: "excel", label: "Workbook", file: "files/My_Workbook.xlsx" },
      ],
      downloads: [ { label: "Workbook (.xlsx)", file: "files/My_Workbook.xlsx" } ],
    },
    ------------------------------------------------ */
  ],
};
