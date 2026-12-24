# Portfolio

My portfolio site, at https://akhmarrashid.vercel.app. Built with Next.js, TypeScript and Tailwind CSS, and deployed on Vercel.

| File | What it does |
|---|---|
| `app/page.tsx` | The page: its sections and their text |
| `app/globals.css` | Colours and lettering, with the reason for each design choice |
| `components/cheat-demo.tsx` | The demo: the visitor changes the total, and the "server" refuses it |
| `lib/bill.ts` | The rule behind the demo, kept apart from the screen |
| `components/zoom.tsx` | Screenshots that open large |
| `components/copy-email.tsx` | The "Copy email" button |
| `components/theme-button.tsx` | The sun and moon button that switches between light and dark |
| `lib/projects.ts` | Gets my GitHub repos tagged `portfolio`, on the server |
| `lib/fallback-projects.ts` | The saved list, shown when GitHub can't be reached |
| `lib/profile.ts` | Jobs, education, skills and links, used by the page and the resume |
| `lib/contact.ts` | The email address shown on the page and the resume |
| `app/resume/page.tsx` | The one-page resume. `public/resume.pdf` is this page printed to PDF |

The demo runs in the browser. It follows the same rule as MenuLokal, but it doesn't connect to it.

## How the Work section updates itself

1. Add the **`portfolio`** topic to a repo (on GitHub, open the repo, click the gear next to About, then Topics).
2. Optional: add a `portfolio.json` to the repo root for a fuller write-up:

   ```json
   {
     "title": "MenuLokal",
     "summary": "One or two sentences a shop owner would understand.",
     "stack": ["Laravel", "Vue 3"],
     "status": "In development",
     "order": 3
   }
   ```

   Without the file, the site uses the repo description and topics.
3. Push. No redeploy is needed. The page is cached and refreshed at most once a minute: the first visit after that can still show the old version while the new one is made, and the next visit shows the new one.

- `lib/projects.ts` also reads the date of the last commit that wasn't a `portfolio.json` change, and uses it to sort. Start those commit messages with "portfolio.json".
- Private repos never get a source link. To link a live version, set the repo's **Website** field.
- MenuLokal, CounselLink and Tabung have their screenshots in `app/page.tsx`. Their title, summary, stack and status still come from GitHub. Any other tagged repo is added to the short list below them.
- `order` sorts that short list (lower numbers show first).

## Deploy

One-time setup:

1. Create a GitHub **fine-grained token**: GitHub → Settings → Developer settings → Fine-grained tokens → Generate. Set Repository access to *All repositories*, and Permissions to **Contents: Read-only** (Metadata read-only is added automatically).
2. In Vercel → this project → Settings → Environment Variables, add `GITHUB_TOKEN` with that token for Production and Preview.

After that, pushing to `main` deploys the live site, and pushing any other branch gives a preview URL. Without the token, the site still builds and shows the saved list.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. To see live projects locally, put `GITHUB_TOKEN=your-token` in a file called `.env.local`, which Git ignores.

## Update the resume PDF

Change the facts in `lib/profile.ts`, run `npm run dev`, open http://localhost:3000/resume, and print it to PDF (A4, no headers or footers). Save it over `public/resume.pdf`.
