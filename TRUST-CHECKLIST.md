# Trust checklist for worldsbestfreetools.online (ScamAdviser and similar scorers)

Done in code: named owner and location on About/Contact, mailto link once `OWNER.email` is set, privacy policy and terms linked in the footer, HTTPS, 301 www redirect.

Do these yourself (cannot be done from code):
1. Contact stays form-only for now (`OWNER.email` is empty in `src/data/site.mjs`, so no email is shown). Optional later: a free address such as a Gmail created for the project, or a free domain email via your registrar or Cloudflare Email Routing, then set `OWNER.email` and it appears on About and Contact automatically.
2. Turn on public WHOIS or registrar contact details if your registrar allows it (hidden WHOIS lowers scores).
3. Create profiles that link to the site: GitHub (project repo), LinkedIn, Product Hunt launch, X/Instagram/YouTube page. Add the URLs to `SAME_AS` in `src/data/site.mjs`.
4. Get a few genuine mentions: submit to free tool directories, answer relevant Quora/Reddit questions without spamming, write one dev.to post about how the tools run in-browser.
5. Ask for a re-review on scamadviser.com (search the domain, use the "Report an error / review" option) after steps 1-3 are live. Scores also rise with domain age, so keep the domain renewed for multiple years.
6. Optional: collect a few real reviews (Trustpilot or Google Business Profile) from users.

Search Console after deploy: resubmit sitemap-index.xml; URL Inspection > Request Indexing for the homepage, /about-us/ and /contact-us/; re-validate the "Crawled - currently not indexed" group only after the two bad blog posts are deleted.
