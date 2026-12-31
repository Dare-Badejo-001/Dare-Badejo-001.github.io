# dare-badejo-001.github.io

Personal site of Dare Badejo, built with [Astro](https://astro.build).

```
npm install
npm run dev      # preview while editing
npm run check    # type check
npm run build    # build into dist/
npm run cv       # rebuild the CV PDF after changing the data files (needs Google Chrome)
```

## Where to edit

| To change | Edit |
|---|---|
| Publications, talks, jobs, projects, case studies, skills, awards | `src/data/*.json` |
| Essays | `src/content/writing/*.md` |
| Page text | `src/pages/*.astro` |
| Models on the home page | `src/scripts/models.js` |
| Colors and layout | `src/styles/site.css` |

## Contact address

The Email link appears only when `PUBLIC_CONTACT_EMAIL` is set. Locally, put it in a `.env` file, which
git ignores. For the live site, add it on GitHub under Settings, Secrets and variables, Actions, Variables.

## Publishing

Pushing to `main` builds and publishes the site. In Settings, Pages, the source must be "GitHub Actions".
