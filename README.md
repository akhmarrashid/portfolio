# Portfolio

My portfolio site, at https://portfolio-v1-azure-nine.vercel.app. It is one static page plus one Vercel function, with no build step.

| File | What it does |
|---|---|
| `index.html` | The page. The project list in it is the fallback shown before, or without, the live data |
| `style.css` | Light and dark themes. The reason for each design choice is noted at the top |
| `app.js` | Theme toggle, and loads the live project list |
| `api/projects.js` | Lists my GitHub repos tagged `portfolio` and caches the result for an hour |

## How the Work section updates itself

1. Add the **`portfolio`** topic to a repo (on GitHub, open the repo, click the gear next to About, then Topics).
2. Optional: add a `portfolio.json` to the repo root for a fuller write-up:

   ```json
   {
     "title": "MenuLokal",
     "summary": "One or two sentences a shop owner would understand.",
     "highlights": ["Up to four concrete things it does"],
     "stack": ["Laravel", "Vue 3"],
     "status": "In development",
     "order": 3
   }
   ```

   Without the file, the site uses the repo description and topics.
3. Push. The site picks up the change within an hour, with no redeploy.

- "Updated" shows the date of the last commit that wasn't a `portfolio.json` change. Start those commit messages with "portfolio.json".
- Private repos never get a source link. To link a live version, set the repo's **Website** field.
- To change the order, change `order` (lower numbers show first).
- When the project list changes a lot, update the fallback list in `index.html` too.

## Deploy

One-time setup:

1. Create a GitHub **fine-grained token**: GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Set Repository access to *All repositories*, and Permissions to **Contents: Read-only** (Metadata read-only is added automatically).
2. In Vercel → this project → Settings → Environment Variables, add `GITHUB_TOKEN` with that token for Production and Preview.
3. Redeploy once so the function picks up the token.

After that, pushing to `main` deploys the live site, and pushing any other branch gives a preview URL.

## Run it locally

Install the Vercel CLI, then run it with your token:

```bash
npm i -g vercel
```

```bash
vercel dev
```
