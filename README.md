# 0xaudiovice.com

Static site on GitHub Pages (CNAME 0xaudiovice.com, DNS at Porkbun). Checklist: ~/Server/STANDARDS.md on nclab.

Generated output: do not edit pages or data here by hand, and do not push single folders such as /rankings/. The build source is kept outside this repository. Rolling back: revert the launch commit.

## Growth
- North Star: weekly sign-ins to open used prices. KPIs: visit to sign-in rate, shares, sign-ins by source (utm_source), returning visitors.
- GA4: property "0xaudiovice.com", stream "0xAudioVice web", ID G-4BTGPPTB9F. Event data retention 14 months.
- Events: generate_lead {method}, sign_up, login, used_price_open {item_id}, share {method, content_type}, click_outbound {link_domain, link_url}. Key events: sign_up, share, click_outbound.
- UTM: utm_source = x | instagram | youtube | tiktok | referral | email; utm_medium = social | video | share | email; utm_campaign = short slug.

## Standards (2026-12-25 relaunch)
- Analytics: done (GA4 with Consent Mode v2, EEA/UK/CH denied by default).
- SEO: done (canonical, OG image per set, JSON-LD, robots, sitemap, 404; one page per set, price band and list).
- Security: gap. GitHub Pages cannot send headers; pages carry a meta Content-Security-Policy. Cloudflare Pages would close this.
- Privacy: done (/privacy/, linked in the footer).
- Monitoring: done (UptimeRobot).
- Audience: email sign-in opens used prices; share button on every list and set page.
- Used prices are never in this repository. They load from the database for signed-in readers only.
