# 0xaudiovice.com

Static site on Cloudflare (Worker `0xaudiovice`, free plan, DNS at Cloudflare, domain registered at Porkbun). Every push to main deploys to Cloudflare, and to GitHub Pages as the fallback copy. Checklist: ~/Server/STANDARDS.md on nclab.

Generated output: do not edit pages or data here by hand, and do not push single folders such as /rankings/. The build source is kept outside this repository. Rolling back: revert the launch commit.

Hosting files, never delete them in a deploy: `_headers` (security headers and caching), `_redirects`, `_worker.js`, `wrangler.jsonc`, `.assetsignore`, `.gitignore`, `CNAME`. If Cloudflare breaks, set the four A records and www to "DNS only" in Cloudflare DNS and visitors get the GitHub Pages copy.

## Growth
- North Star: weekly sign-ins to open used prices. KPIs: visit to sign-in rate, shares, sign-ins by source (utm_source), returning visitors.
- GA4: property "0xaudiovice.com", stream "0xAudioVice web", ID G-4BTGPPTB9F. Event data retention 14 months.
- Events: generate_lead {method}, sign_up, login, used_price_open {item_id}, share {method, content_type}, click_outbound {link_domain, link_url}. Key events: sign_up, share, click_outbound.
- UTM: utm_source = x | instagram | youtube | tiktok | referral | email; utm_medium = social | video | share | email; utm_campaign = short slug.

## Standards (2026-12-25 relaunch)
- Analytics: done (GA4 with Consent Mode v2, EEA/UK/CH denied by default).
- SEO: done (canonical, OG image per set, JSON-LD, robots, sitemap, 404; one page per set, price band and list).
- Security: done. Headers come from `_headers`; pages also carry a meta Content-Security-Policy.
- Privacy: done (/privacy/, linked in the footer).
- Monitoring: done (UptimeRobot).
- Audience: email sign-in opens used prices; share button on every list and set page.
- Used prices are never in this repository. They load from the database for signed-in readers only.
