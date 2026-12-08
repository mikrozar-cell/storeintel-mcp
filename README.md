# StoreIntel MCP Server (15 B2B Lead Generation, E-Commerce, App Store & SEO Scrapers)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP Compatible](https://img.shields.io/badge/MCP-Compatible-10b981.svg)](https://modelcontextprotocol.io)
[![Apify Store](https://img.shields.io/badge/Apify-15%20Actors-ff9013.svg)](https://apify.com/storeintel)

Give **Claude Desktop, Cursor, Windsurf, Cline, and n8n** instant access to **15 fast, browserless B2B lead generation, e-commerce, app store, social buying-intent, and technical SEO scrapers** powered by [StoreIntel Labs on Apify](https://apify.com/storeintel).

---

## Included Tools (15 Live Apify Scrapers + Catalog)

| MCP Tool | Category | What It Extracts | Apify Store |
| :--- | :--- | :--- | :--- |
| `enrich_website_contacts_tech` | B2B Leads | Emails (incl. Cloudflare-protected), phones, 9 socials, 50+ tech-stack & ad pixels | [View Actor](https://apify.com/storeintel/website-email-phone-socials-tech-scraper) |
| `scrape_shopify_woocommerce_stores` | E-Commerce | Products, prices, exact stock, store emails, socials & tech stack | [View Actor](https://apify.com/storeintel/ecommerce-store-intelligence-scraper) |
| `monitor_reddit_b2b_leads` | Buying Intent | Reddit posts & comments with 0–100 B2B buying-intent score & links | [View Actor](https://apify.com/storeintel/reddit-posts-comments-lead-scraper) |
| `scrape_etsy_shops` | E-Commerce | Etsy shop listings, prices, currencies, images & descriptions | [View Actor](https://apify.com/storeintel/etsy-shop-listings-price-scraper) |
| `audit_website_technical_seo` | SEO & Agency | 0–100 Technical SEO Score, meta/H1, canonical, JSON-LD, robots.txt, sitemap.xml, TTFB | [View Actor](https://apify.com/storeintel/website-technical-seo-audit-scraper) |
| `scrape_google_play_apps` | App Store | Android apps, installs, ratings & verified developer emails/websites | [View Actor](https://apify.com/storeintel/google-play-apps-developer-leads-scraper) |
| `scrape_apple_app_store` | App Store | iOS apps, ratings, pricing, developer websites & enriched emails/LinkedIn | [View Actor](https://apify.com/storeintel/apple-app-store-apps-developer-leads-scraper) |
| `scrape_github_repo_leads` | Dev Leads | GitHub repos by stars/language + maintainer emails, X/Twitter & websites | [View Actor](https://apify.com/storeintel/github-repos-developers-leads-scraper) |
| `scrape_yc_startups_founders` | Startup / VC | YC startup profiles, batches & Founder LinkedIn/X B2B leads | [View Actor](https://apify.com/storeintel/y-combinator-startups-founders-scraper) |
| `scrape_ats_jobs` | Hiring Intel | Greenhouse, Lever & Ashby job boards, salary bands & tech stack | [View Actor](https://apify.com/storeintel/greenhouse-lever-ashby-jobs-scraper) |
| `scrape_skool_communities` | Creators | Skool communities, member counts, estimated MRR & creator socials | [View Actor](https://apify.com/storeintel/skool-community-creator-leads-scraper) |
| `scrape_substack_newsletters` | Sponsors | Substack newsletters, creator contacts & recent posts | [View Actor](https://apify.com/storeintel/substack-newsletter-leads-posts-scraper) |
| `scrape_shopify_app_store` | Churn Leads | Shopify App Store apps, pricing & 1–2★ churn reviews | [View Actor](https://apify.com/storeintel/shopify-app-store-scraper) |
| `scrape_chrome_web_store` | Churn Leads | Chrome extensions, active users, developer contacts & churn reviews | [View Actor](https://apify.com/storeintel/chrome-web-store-scraper) |
| `scrape_wordpress_plugins` | Churn Leads | WordPress.org plugins, active installs & 1–2★ churn reviews | [View Actor](https://apify.com/storeintel/wordpress-plugin-directory-scraper) |
| `list_storeintel_actors` | Catalog | Lists all 15 StoreIntel tools and Apify Store links | — |

---

## Quick Setup (Claude Desktop / Cursor / Windsurf)

1. Get your free Apify API token (`$5/month` free credits included) at [console.apify.com/account/integrations](https://console.apify.com/account/integrations).
2. Add `storeintel-mcp` to your MCP configuration (`claude_desktop_config.json` or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "storeintel": {
      "command": "npx",
      "args": ["-y", "github:mikrozar-cell/storeintel-mcp"],
      "env": {
        "APIFY_TOKEN": "apify_api_YOUR_TOKEN_HERE"
      }
    }
  }
}
```

---

## Example Prompts in Claude / Cursor

- *"Enrich `stripe.com`, `resend.com`, and `linear.app` with business emails, LinkedIn URLs, tech stack, and run a technical SEO audit on each."*
- *"Monitor `r/SaaS` and `r/shopify` for B2B posts with high buying intent (`b2bIntentOnly: true`)."*
- *"Find top `shopify pos` apps on Google Play Store and Apple App Store with verified developer emails and websites."*
- *"Find top GitHub `n8n workflow` repositories with >50 stars and extract maintainer emails and X handles."*
- *"Monitor Etsy shops `CaitlynMinimalist` and `PlannerKate1` for their latest product listings and prices."*

---

## License

MIT © [StoreIntel Labs](https://apify.com/storeintel)
