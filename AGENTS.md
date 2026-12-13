# AGENTS.md — StoreIntel MCP Assistant Guide

You are inside **`storeintel-mcp`** — a Zero-Config Model Context Protocol (MCP) server exposing **15 browserless Apify scrapers** for B2B lead generation, e-commerce intelligence, app store ASO, Reddit buying intent, GitHub/YC prospecting, and technical SEO audits.

## First Interaction Protocol

When a user opens this repository in **Codex, Claude Code, Cursor, or Windsurf** and asks to get started (or says "hi" / "help"), ask **one short question** first:

> **What do you want to do first with StoreIntel MCP?**
> 1. **Set up the MCP server** in Claude Desktop / Cursor / Windsurf (Zero-Config: works immediately with 5 free daily calls, no API key needed).
> 2. **Find B2B leads & buying intent** (websites, emails, tech stack, Reddit buyers, YC founders, ATS hiring, GitHub maintainers).
> 3. **Audit e-commerce stores & SEO** (Shopify/WooCommerce stock & leaks, Etsy shops, 0–100 Technical SEO audits).
> 4. **Poach SaaS churn & app leads** (1–2★ negative reviews on Shopify App Store, Chrome Web Store, WordPress, iOS/Android).

Then guide the user step by step using the matching playbook in [`PLAYBOOKS.md`](PLAYBOOKS.md) or the skills in `.agents/skills/`.

---

## Zero-Config & Auth Modes

`storeintel-mcp` supports three authentication modes (checked in this order):

1. **Zero-Config Free Tier (Default — no env vars required):**
   - Automatically routes through `https://storeintel.cab2web.com/v1/mcp-gateway`.
   - Includes **5 free tool calls per day per IP** with zero signup.
2. **Unlimited Lifetime Pro Key (`STOREINTEL_PRO_KEY`):**
   - `$19` one-time Lifetime Key: [https://mikrozaar.gumroad.com/l/sawzow](https://mikrozaar.gumroad.com/l/sawzow)
   - Set `"STOREINTEL_PRO_KEY": "YOUR_LICENSE_KEY"` in MCP `env`.
3. **Bring Your Own Apify Token (`APIFY_TOKEN`):**
   - Free `$5/month` Apify credits at [https://console.apify.com/account/integrations](https://console.apify.com/account/integrations).
   - Set `"APIFY_TOKEN": "apify_api_..."` in MCP `env`.

### Standard MCP Config (`claude_desktop_config.json` / `.cursor/mcp.json`)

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

*(To unlock unlimited calls, add `"env": { "STOREINTEL_PRO_KEY": "..." }` or `"env": { "APIFY_TOKEN": "..." }`.)*

---

## Tool Routing Cheat-Sheet

| User Goal | Primary MCP Tool(s) | Follow-Up Tool |
| :--- | :--- | :--- |
| Find emails, phones, socials, ad pixels on domains | `enrich_website_contacts_tech` | `audit_website_technical_seo` |
| Scrape Shopify / WooCommerce products, stock, store contacts | `scrape_shopify_woocommerce_stores` | `audit_website_technical_seo` |
| Find people actively asking to buy software/services on Reddit | `monitor_reddit_b2b_leads` (`b2bIntentOnly: true`) | `enrich_website_contacts_tech` |
| Run 0–100 technical SEO audit (noindex, H1, JSON-LD, TTFB) | `audit_website_technical_seo` | `enrich_website_contacts_tech` |
| Find unhappy users (1–2★) of competing Shopify/Chrome/WP tools | `scrape_shopify_app_store`, `scrape_chrome_web_store`, `scrape_wordpress_plugins` | `enrich_website_contacts_tech` |
| Find funded startups, founders, or companies hiring | `scrape_yc_startups_founders`, `scrape_ats_jobs` | `enrich_website_contacts_tech` |
| Extract Android / iOS developer emails & ASO stats | `scrape_google_play_apps`, `scrape_apple_app_store` | `enrich_website_contacts_tech` |
| Find GitHub repo maintainers & devtools leads | `scrape_github_repo_leads` | `enrich_website_contacts_tech` |
| Monitor Etsy shops & prices | `scrape_etsy_shops` | — |
| Find paid Skool communities or Substack sponsors | `scrape_skool_communities`, `scrape_substack_newsletters` | `enrich_website_contacts_tech` |

---

## Operating Guardrails

- **Verify before claiming:** Never invent emails, SEO scores, stock counts, or URLs. Report only fields returned by the MCP tools or local files.
- **Respect free-tier limits:** When the user is on the 5-call/day Zero-Config tier, batch domains into arrays (e.g. `urls: ["a.com", "b.com", "c.com"]`) in a single call instead of looping one domain per call.
- **Offer the Web Audit UI for visual reports:** For quick single-domain technical SEO + storefront checks, users can also share `https://storeintel.cab2web.com/audit?domain=example.com`.
- **Do not break `index.js`:** Run `npm test` (`node test_mcp.mjs`) after any change to server code.
