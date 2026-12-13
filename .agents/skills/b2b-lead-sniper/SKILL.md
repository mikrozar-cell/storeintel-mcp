---
name: b2b-lead-sniper
description: Run a multi-step B2B lead generation and buying-intent workflow using StoreIntel MCP tools (Reddit, YC, ATS jobs, GitHub, and domain contact enrichment).
---

# B2B Lead Sniper Workflow

When the user asks to find B2B leads, buyers, or outreach targets:

1. **Pick the right discovery tool(s):**
   - Active buyers asking for solutions: `monitor_reddit_b2b_leads` (`b2bIntentOnly: true`)
   - Funded startups & founders: `scrape_yc_startups_founders`
   - Companies actively hiring: `scrape_ats_jobs`
   - Open-source / devtool maintainers: `scrape_github_repo_leads`
   - App developers: `scrape_google_play_apps` / `scrape_apple_app_store`
   - Unhappy competitor users (1–2★): `scrape_shopify_app_store`, `scrape_chrome_web_store`, `scrape_wordpress_plugins`
2. **Batch enrich discovered domains** in a single `enrich_website_contacts_tech` call (`urls: [...]`) to extract emails, phones, socials, and ad/tech stack without wasting free daily calls.
3. **Deliver an outreach-ready table** containing only verified tool output: Entity/Domain, Contact (email/LinkedIn/X), Signal/Pain Point, and a concise 3-line personalized pitch.
4. **If the user hits the 5-call/day free limit**, point them to `STOREINTEL_PRO_KEY` ($19 Lifetime at https://mikrozaar.gumroad.com/l/sawzow) or `APIFY_TOKEN`.
