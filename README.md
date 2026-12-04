# avdhoot505.github.io

Personal developer portfolio — plain HTML/CSS/JS, no build step, hosted on GitHub Pages.

## Edit content
Everything lives in **`data.js`** (name, roles, about, skills, experience, education, projects, contact links).
Public GitHub repos are pulled in automatically under the **GitHub** filter.
To add a resume button, drop `resume.pdf` here and set `resumeUrl: "resume.pdf"`.

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Publish
1. Create a **public** repo named exactly `avdhoot505.github.io`.
2. Push these files to its `main` branch.
3. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Site goes live at https://avdhoot505.github.io in a minute or two.

## LinkedIn banner
`linkedin-banner/` holds the 1584×396 LinkedIn background image (`linkedin-banner.png`) and its source (`banner.html`).
To change the text, edit `banner.html` and re-render it:
```bash
cd linkedin-banner && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1584,396 --virtual-time-budget=4000 --screenshot="$PWD/linkedin-banner.png" "file://$PWD/banner.html"
```
