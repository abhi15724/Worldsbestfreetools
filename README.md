# Round 2: E-E-A-T and technical fixes

Copy the files in src/ over your repo at the same paths, then deploy.
If you changed any of these files since the zip you sent me, do not overwrite them: apply the matching file in patches/ instead (git apply or by hand).

NEW  src/data/site-info.mjs   author (name, LinkedIn), "last updated" date, official-source links.
EDIT src/data/tool-content.mjs  computed examples and tool-specific tips for the template tools.
EDIT src/data/tools.mjs         shorter titles. Also includes the query-boost merge from round 1 (needs src/data/query-boost.mjs).
EDIT src/pages/[slug].astro     author line and "Last updated" under each tool title, Person schema, official sources block.
EDIT src/pages/blog/[slug].astro  real author in the byline and in BlogPosting schema.

Things to do yourself
- src/data/site-info.mjs: REVIEWED is empty on purpose. After you personally check a tool's rates or rules, add e.g. 'income-tax-calculator':'2026-12-05' and the page shows "Rules last reviewed".
- Change UPDATED in site-info.mjs whenever you change tool content.
- Check the author details in site-info.mjs (name, job title, LinkedIn) are what you want published.
- Your About page should clearly name the same person, since every tool and blog author link points to /about-us/.
