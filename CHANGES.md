# Changes (copy these files over your repo, same paths, then deploy)

1. vercel.json - added ONE rule at the top: www.worldsbestfreetools.online -> https://worldsbestfreetools.online (301). Your 111 other redirects are untouched.
2. src/pages/privacy-policy.astro - AdSense-ready: new section "12. Advertising and Google AdSense" (Google cookies, opt-out links, "How Google uses data" link, consent note), ad row in the third-party table, removed the false "AI service used by the paraphrasing tool" line, updated date.
3. src/pages/terms-and-conditions.astro - removed the claim that the paraphrasing tool sends data to a server (it runs in the browser).
4. astro.config.mjs - removed lastmod:new Date(). It stamped every URL with the build time on each deploy, which makes Google distrust lastmod.
5. src/pages/[lang]/[slug].astro - translated tool pages now show: a category breadcrumb (also in BreadcrumbList schema) and a "Related tools" block (6 tools with translated names and descriptions).
6. src/i18n/*.mjs (10 files) - added related_h (the localized "Related tools" heading).

Measured on a local build: translated tool pages grew (Hindi median 222 -> 359 words, Spanish 196 -> 318, Portuguese 150 -> 255, Indonesian 136 -> 225, Arabic 123 -> 209, German 140 -> 229, Russian 130 -> 215), median inbound internal links 7 -> 13, 0 canonical mismatches, 0 invalid JSON-LD, 0 orphan pages, sitemap still 1,130 URLs.

## 2026-12-04 (Search Console "Alternative page with proper canonical tag")
1. src/pages/index.astro - removed the WebSite SearchAction (Google crawled the literal /?q={search_term_string} URL; sitelinks search box is retired).
2. vercel.json - added 44 redirects so /<lang>/category/<short>/ (es, hi, pt-br, id, ar, de, ja, zh-cn, zh-tw, ru) 301s to /<lang>/category/<name>-tools/. English short-category and www redirects were already present.

3. src/layouts/Base.astro - added Google Tag Manager container GTM-T3Q9DNTR (head script + noscript after <body>).
4. src/layouts/Base.astro - localized nav/footer category links now point to the English category page when that language has no translated category page (fixes 74 broken 404 links).
5. src/scripts/sentences.mjs + engines.js - Word Counter sentence count now ignores abbreviation periods (Sr., Dra., Prof., Av., e.g., initials, numbers); test: npm test (scripts/test-sentences.mjs).
6. src/scripts/engines.js - Base64 and file-tool status messages ("Done", "Not valid Base64") now translated for es, hi, pt-br, id, ar, de, ja, zh-cn, zh-tw, ru.
7. src/scripts/ui-i18n.mjs (+ hook in engines.js mount) - tool widget interface text (labels, buttons, results, currency names via Intl) translated on localized pages for 134 common strings x 10 languages. Remaining English strings: scripts/ui-strings-todo.json. Add entries to the D table in ui-i18n.mjs.
