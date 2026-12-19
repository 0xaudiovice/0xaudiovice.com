# 0xaudiovice.com

Landing page on GitHub Pages (CNAME 0xaudiovice.com, DNS at Porkbun). Checklist: ~/Server/STANDARDS.md on nclab.

## Growth
- North Star (pre-launch): weekly early-access signups. KPIs: visit to signup rate, share rate after signup, signups by source (utm_source), returning visitors.
- GA4: property "0xaudiovice.com", account 0xaudiovice@gmail.com, stream "0xAudioVice web", ID G-4BTGPPTB9F. Event data retention 14 months.
- Events: page_view (auto), sign_up {method, want}, share {method, content_type}, click_outbound {link_domain, link_url}. Mark sign_up as a key event once it first arrives.
- UTM: utm_source = x | instagram | youtube | tiktok | referral | email; utm_medium = social | video | share | email; utm_campaign = short slug.

## Standards (audit 2026-12-19)
- Analytics: done (GA4 with Consent Mode v2, EEA/UK/CH denied by default). Search Console: gap, TXT record needed at Porkbun.
- SEO basics: done (canonical, OG, JSON-LD Organization/WebSite, robots, sitemap, 404).
- Security: gap. GitHub Pages cannot send headers; move to Cloudflare Pages for CSP/HSTS.
- Privacy: done (privacy.html, footer link).
- Monitoring: gap (UptimeRobot monitor on https://0xaudiovice.com/).
- Audience capture: partial. Form plus share link after signup; list lives in Google Forms/Sheets, move to Kit before the first send; no lead magnet beyond early access.
- Growth measurement: partial. Events and UTM plan defined; weekly KPI view not built yet.
- SEO content engine: gap. Single page; programmatic IEM, brand and price-band pages from data/public JSON are the next build.
- Scale: fine for a static page (CDN). The app should stay static/CDN-first with data JSON published from nclab.

## CSP
Root pages carry a meta Content-Security-Policy with sha256 hashes of each inline script (GitHub Pages cannot send headers). Any edit to an inline script in index.html must update its hash in the meta tag, or that script stops running. Recompute: sha256 of the exact text between <script> and </script>, base64.
