# My data projects website

A one-page portfolio. Every project file is shown on the site itself:
Excel workbooks become searchable, sortable tables, Jupyter notebooks show their code and output,
PDFs show page by page, and Tableau Public dashboards embed live.

## What's in this folder

| File / folder | What it is | Do you edit it? |
|---|---|---|
| `projects.js` | Your name, intro, links and every project | **Yes, this is the only file you edit** |
| `files/` | The project files people can view and download | Yes, add files here |
| `index.html`, `app.js` | The design and the viewers | No |
| `data/cities.json` | Data behind the capstone's interactive charts | No |

## Update the site

1. Open `projects.js`.
2. To change your intro or add your email / LinkedIn / GitHub, edit the `profile` part at the top.
   The `apps`, `certification` and `music` parts right below it fill the Apps, Certification and Music tabs.
3. To add a project, copy the commented example block at the bottom, remove the `/*` and `*/` around it, and fill it in.
4. Put the project's files (for example `My_Workbook.xlsx`) in the `files` folder and point to them as `files/My_Workbook.xlsx`.
5. Save. On GitHub, your site updates about a minute after you commit.

## Add your Tableau story as a live embed

1. In Tableau Desktop or Tableau Public: **File → Save to Tableau Public**.
2. Open it on public.tableau.com, click **Share**, copy the link.
3. In `projects.js`, paste it into `url: ""` on the line with `type: "tableau"`.

## Preview on your own computer

From inside this folder, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. (Opening `index.html` by double-clicking won't load the files.)

## If an update doesn't show up
Browsers keep a saved copy of the site for a few minutes. Press Cmd + Shift + R (Ctrl + Shift + R on Windows) to reload it.
If you edit `projects.js` yourself, also change the number after `projects.js?v=` in `index.html` (any new number works) so visitors get the new version right away.
