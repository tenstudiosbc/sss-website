# Sandy State Stories Website

Official website project for Sandy State Stories by TSBC Games.

## Structure

- `index.html` — homepage
- `Pages/` — supporting pages and archive
- `Styles/` — shared and page-specific stylesheets
- `Scripts/` — navigation, shared component loading and UI interactions
- `Components/` — reusable header and footer

## Local preview

Run a static server from the repository root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. The shared header and footer load with `fetch`, so preview the site over HTTP rather than opening the HTML file directly.

Sandy State Stories is a TSBC Games project. Legacy map details are presented as an archive; current download availability is not implied.
