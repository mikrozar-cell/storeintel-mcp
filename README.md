# StoreIntel MCP Server (15 B2B Lead Generation, E-Commerce, App Store & SEO Scrapers)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![MCP Compatible](https://img.shields.io/badge/MCP-Compatible-10b981.svg)](https://modelcontextprotocol.io)
[![Apify Store](https://img.shields.io/badge/Apify-15%20Actors-ff9013.svg)](https://apify.com/storeintel)
[![Zero Config](https://img.shields.io/badge/Zero--Config-5%20Free%20Calls%2FDay-0ea5e9.svg)](#zero-config-quick-setup)

Give **Claude Desktop, Cursor, Windsurf, Cline, Codex, and n8n** instant access to **15 fast, browserless B2B lead generation, e-commerce, app store, social buying-intent, and technical SEO scrapers** powered by [StoreIntel Labs on Apify](https://apify.com/storeintel).

**Works out of the box with zero API keys** (5 free daily calls via the StoreIntel Gateway) — or unlock unlimited runs with a [$19 Lifetime Pro Key](https://mikrozaar.gumroad.com/l/sawzow) or your own `APIFY_TOKEN`.

**[Playbooks (11 Ready-to-Use Workflows)](PLAYBOOKS.md)** · **[Python Starter Scripts (`examples/`)](examples/)** · **[Agent Guide (`AGENTS.md`)](AGENTS.md)** · **[Live Web SEO Audit](https://storeintel.cab2web.com/audit)** · **[15 MCP Tools](https://mikrozar-cell.github.io/b2b-ecommerce-saas-scrapers-n8n-clay/)**

<p align="center">
  <img src="assets/storeintel_mcp_demo.gif" alt="StoreIntel MCP Live Demo — Connect, Run Pure-HTTP SEO Audit, Export Verified Leads" width="900" />
</p>

---

## Zero-Config Quick Setup (No API Key Required)

Add `storeintel-mcp` to `claude_desktop_config.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "storeintel": {
      "command": "npx",
      "args": ["-y", "storeintel-mcp"]
    }
  }
}
```

### AI-Guided Onboarding (Codex / Claude Code / Cursor)

Clone the repo and open it in your AI coding agent — it reads [`AGENTS.md`](AGENTS.md) and `.agents/skills/` to configure the right workflow for you automatically:

```bash
git clone https://github.com/mikrozar-cell/storeintel-mcp.git
cd storeintel-mcp
```

### Unlimited Runs (Optional)

Add either key inside `"env"` in your MCP config:
- **`STOREINTEL_PRO_KEY`** — **$19 one-time Lifetime Key** ([Get Pro Key on Gumroad](https://mikrozaar.gumroad.com/l/sawzow)) for unlimited gateway calls.
- **`APIFY_TOKEN`** — Free `$5/month` Apify credits ([console.apify.com/account/integrations](https://console.apify.com/account/integrations)).

```json
{
  "mcpServers": {
    "storeintel": {
      "command": "npx",
      "args": ["-y", "storeintel-mcp"],
      "env": {
        "STOREINTEL_PRO_KEY": "YOUR_PRO_KEY_OR_USE_APIFY_TOKEN"
      }
    }
  }
}
```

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

## Ready-to-Use Playbooks ([`PLAYBOOKS.md`](PLAYBOOKS.md))

See [`PLAYBOOKS.md`](PLAYBOOKS.md) for 8 copy-pasteable workflows (Shopify/WooCommerce leak audits, Reddit buying-intent sniper, 1–2★ competitor churn poaching, YC/ATS hiring outreach, ASO leads, GitHub maintainer outreach).

- *"Enrich `stripe.com`, `resend.com`, and `linear.app` with business emails, LinkedIn URLs, tech stack, and run a technical SEO audit on each."*
- *"Monitor `r/SaaS` and `r/shopify` for B2B posts with high buying intent (`b2bIntentOnly: true`)."*
- *"Find top `shopify pos` apps on Google Play Store and Apple App Store with verified developer emails and websites."*
- *"Find top GitHub `n8n workflow` repositories with >50 stars and extract maintainer emails and X handles."*
- *"Monitor Etsy shops `CaitlynMinimalist` and `PlannerKate1` for their latest product listings and prices."*

---

## Enterprise Anti-Bot Unblocking (Bright Data Web Unlocker API)

When your AI agent or Python pipeline needs to extract data from strictly protected enterprise targets (**Amazon, Walmart, Target, Home Depot, Indeed, Yelp**), standard direct HTTP requests are blocked with `403 Forbidden` or CAPTCHA walls (`0%` success on Amazon, Indeed, and Yelp in our Dec 2026 benchmark).

For these targets, route requests through the **[Bright Data Web Unlocker API](https://get.brightdata.com/wdmpo)**:

| Target Category | Direct Python `httpx` | Bright Data Web Unlocker API | Avg Valid Payload |
| :--- | :--- | :--- | :--- |
| **Jobs & Local (Indeed, Yelp)** | 0% (`403`) | **100%** | `1.1+ MB` |
| **Amazon Product Pages** | 0% (`CAPTCHA`) | **62.5% (1st try) / 95%+ (1 retry)** | `1.5–3.0 MB` |
| **US E-Commerce (Walmart, Target, Home Depot)** | 75% | **87.5%** | `1.2+ MB` |
| **Overall (24 Protected Targets)** | **41.7%** | **83.3% (1st try)** | **`1.26 MB`** |

- **Get started:** Create a Web Unlocker API zone in [Bright Data](https://get.brightdata.com/rxf4r00s6asc), export `BRIGHTDATA_API_KEY`, and call `POST https://api.brightdata.com/request` (`{"zone": "your_zone", "url": "...", "format": "raw"}` — pay only for successful unlocks).
- **Raw benchmark CSV (48 live requests):** [`benchmarks/brightdata_web_unlocker_2026-12-21.csv`](benchmarks/brightdata_web_unlocker_2026-12-21.csv)
- **Full Python retry template:** See [`PLAYBOOKS.md`](PLAYBOOKS.md) (Playbook 10) and [Web Unlocker API Docs](https://docs.brightdata.com/scraping-automation/web-unlocker/introduction).

---

## Internet-Scale Tech-Stack & Domain Discovery (Netlas.io REST API)

Need to discover fresh e-commerce stores, SaaS apps, or regional hosts by exact HTTP headers, JS libraries, SSL certificates, or country before running `storeintel-mcp` audits?

Pair `storeintel-mcp` with **[Netlas.io — Exposure Intelligence at Internet Scale](https://netlas.io/?utm_source=storeintel&utm_medium=benchmark)** (benchmarked on 23-Dec-26 via `/api/responses_count/` estimated matching HTTP responses):
- **521,185** WooCommerce responses (`3.06s`), **122,882** Shopify responses (`1.91s`), **9,830** Shopify + Klaviyo responses (`0.63s`), **1,441** Next.js + Stripe responses (`1.14s`).
- **20/20 (100%)** sampled response records verified live `HTTP 200 OK` in a `4.84s` end-to-end discovery + pure-HTTP SEO enrichment run.
- **Anonymized benchmark summary & Stage 1/2 workflow:** See [`PLAYBOOKS.md`](PLAYBOOKS.md) (Playbook 11), [`benchmarks/netlas_discovery_redacted_summary_2026-12-23.csv`](benchmarks/netlas_discovery_redacted_summary_2026-12-23.csv), and [Netlas.io API Docs](https://docs.netlas.io/).

---

## Recommended Infrastructure Partners

Scaling beyond single-IP HTTP limits or scraping heavy JS/anti-bot platforms? Pair `storeintel-mcp` with our benchmarked infrastructure partners:

- **High-Volume Rotating Residential Proxies — [Evomi Core Residential ($0.49/GB)](https://evomi.com?p=SUQCPAUBCX):** Swiss ethical residential proxy pool benchmarked at **99.0% success / 0% blocks** across 100 concurrent B2B, e-commerce, and public API requests (`$0.0027–$0.0569` per 1,000 successful requests at 15x concurrency).
- **Google Maps, Amazon, Instagram, TikTok & LinkedIn — [Scrape.ly Cloud Actors & MCP](https://scrape.ly?p=SUQCPAUBCX):** 925 managed cloud scrapers with 24/7 automated testing, `$5/mo` free credits, and native hosted MCP (`https://mcp.scrape.ly`) — pairs cleanly alongside `storeintel-mcp` in Claude Desktop & Cursor.

### Dual-MCP Config (StoreIntel + Scrape.ly)

```json
{
  "mcpServers": {
    "storeintel": {
      "command": "npx",
      "args": ["-y", "storeintel-mcp"]
    },
    "scrapely": {
      "url": "https://mcp.scrape.ly?token=YOUR_SCRAPELY_API_KEY"
    }
  }
}
```

---

## License

MIT © [StoreIntel Labs](https://apify.com/storeintel)
