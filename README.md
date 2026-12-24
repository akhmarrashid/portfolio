# Portfolio

My portfolio site, at https://akhmarrashid.vercel.app. Built with Next.js, TypeScript and Tailwind CSS, and deployed on Vercel.

Visitors ask a question or pick one, and see one answer at a time. There is no AI behind the box: I wrote every answer, and the box matches the visitor's words to one of them in their browser.

| File | What it does |
|---|---|
| `lib/answers.ts` | Every question, its answer, the words that lead to it, and the matching |
| `components/ask.tsx` | The question box, the suggestions, and switching between answers |
| `app/page.tsx` | The first screen and the five big answers |
| `components/character.tsx` | My Memoji, which changes with the mood of the answer |
| `components/app-icon.tsx` | The five icons on the first screen, drawn as one set |
| `components/phone.tsx`, `components/icon.tsx` | The drawn iPhone and the icons |
| `components/cheat-demo.tsx`, `lib/bill.ts` | Change the total, and the "server" refuses it |
| `components/note-demo.tsx` | Try to open a private counselling note |
| `components/letter.tsx` | A message that opens in the visitor's own email app |
| `components/zoom.tsx` | Screenshots that open large |
| `components/glass-nav.tsx`, `components/refraction.ts` | The floating glass bars, and the way their edge bends the page behind |
| `components/name-button.tsx` | My name in the corner: the way home, with a back arrow away from it |
| `components/theme-button.tsx` | The sun and moon button |
| `app/globals.css` | Colours and lettering, with the reason for each design choice |
| `lib/projects.ts` | Gets my GitHub repos tagged `portfolio`, on the server |
| `lib/fallback-projects.ts` | The saved list, shown when GitHub can't be reached |
| `lib/profile.ts`, `lib/contact.ts` | Jobs, education, skills and links, used by the page and the resume |
| `app/resume/page.tsx` | The one-page resume. `public/resume.pdf` is this page printed to PDF |

Both demos run in the browser. They follow the same rules as my apps, but don't connect to them.

To add an answer, add one entry to `shortAnswers` in `lib/answers.ts`. Its `id` becomes its address, like `/#stack`.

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
- MenuLokal, CounselLink, Tabung and SlotSenang have their own picture, colour and one-line description in `app/page.tsx`. Their title, stack and status still come from GitHub. Any other tagged repo is added after them as text, with its summary.
- `order` sorts those other repos (lower numbers show first).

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
