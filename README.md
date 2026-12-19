# Haybridge Careers and Opportunities

A simple careers website: jobs, apprenticeships, college courses, university courses, open days and local labour market information (Worcestershire and Dudley). It runs free on GitHub Pages.

## Files

- `index.html` – the site itself (pages, layout, labour market information)
- `data/opportunities.js` – **the list of opportunities. This is the only file you need to edit week to week.**

## Put it on GitHub Pages (once)

1. Sign in at github.com and click **New repository**. Name it, e.g. `haybridge-careers`, set it to **Public**, and create it.
2. Click **Add file → Upload files**, drag in `index.html`, `README.md` and the `data` folder, then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/haybridge-careers/`.

## Add an opportunity

1. Open `data/opportunities.js` on GitHub and click the pencil (edit) icon.
2. Copy an existing `{ ... },` block, paste it at the top of the list and change the details.
3. Click **Commit changes**. The site updates within a minute or two.

Past events move to the "Past opportunities" list on their own, so nothing needs deleting.

## Update the labour market information

The figures are written into `index.html` in the "The local job market" section, with their sources and the date they were checked. Refresh them once a year.
