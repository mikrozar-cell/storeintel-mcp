# StoreIntel MCP — Revenue & Lead-Gen Playbooks

Copy and paste any playbook below into **Claude Desktop, Cursor, Windsurf, Cline, or Codex** once `storeintel-mcp` is connected (`npx -y storeintel-mcp`).

> **Tip:** Batch multiple domains into a single call to save your 5 free daily Zero-Config runs. For unlimited bulk runs, add [`STOREINTEL_PRO_KEY` ($19 Lifetime)](https://mikrozaar.gumroad.com/l/sawzow) or your `APIFY_TOKEN`.

---

## 1. E-Commerce Competitor & Out-of-Stock Leak Audit
**Best for:** Shopify/WooCommerce agencies, CRO consultants, and store owners.

```text
Use `scrape_shopify_woocommerce_stores` on these domains: ["tentree.com", "gymshark.com"].
Then run `audit_website_technical_seo` on the same domains.
Summarize in a table:
1. Platform, product count, and % of top products currently SOLD OUT.
2. Technical SEO score (0-100), TTFB, missing H1/JSON-LD/noindex issues.
3. Detected marketing stack (GA4, Meta Pixel, Klaviyo, Google Ads).
4. Top 3 revenue-recovery fixes I can pitch to each store owner.
```

---

## 2. Reddit High-Intent B2B Buyer Sniper
**Best for:** SaaS founders, AI automation freelancers, and agencies looking for warm buyers today.

```text
Use `monitor_reddit_b2b_leads` on subreddits ["SaaS", "shopify", "n8n"] with `b2bIntentOnly: true` and `maxPosts: 25`.
Filter for posts scoring >= 60 on buying intent where someone is asking for a tool, developer, or workflow.
For each match, give me:
- Post title & URL
- Buying-intent score & exact pain point
- Any extracted domain/email
- A short, non-spammy 3-sentence reply tailored to their exact problem.
```

---

## 3. Agency Technical SEO & Ad-Pixel Prospecting
**Best for:** SEO & performance marketing agencies building cold outreach lists with concrete proof.

```text
Run `audit_website_technical_seo` and `enrich_website_contacts_tech` on:
["example-shop1.com", "example-shop2.com", "example-shop3.com"].
Return only the stores that are running paid ads (Google Ads or Meta Pixel detected) AND have a critical SEO flaw (score < 70, `noindex`, missing H1, or missing JSON-LD).
For each qualified lead, output: email, phone/LinkedIn, ad pixels active, exact SEO defect, and a personalized 4-line cold email referencing their live diagnostic link:
https://storeintel.cab2web.com/audit?domain=<DOMAIN>
```

---

## 4. SaaS Churn Poaching (1–2★ Competitor Reviews)
**Best for:** Shopify App developers, Chrome extension builders, and WordPress plugin teams.

```text
Use `scrape_shopify_app_store` (or `scrape_chrome_web_store` / `scrape_wordpress_plugins`) to search for "upsell" (or my niche keyword) and extract 1-star and 2-star reviews.
Group the top 5 recurring user complaints (e.g., slow checkout, broken theme support, surprise pricing), list the stores/users who left those reviews, and draft a positioning angle for a better alternative.
```

---

## 5. YC Startup & Active Hiring Signal Outreach
**Best for:** B2B devtool startups, recruiting agencies, and fractional engineering/growth leads.

```text
Use `scrape_yc_startups_founders` for recent batches (e.g. "W25", "S25") in "B2B" or "Developer Tools".
Cross-check their career pages with `scrape_ats_jobs` (Greenhouse/Lever/Ashby) and enrich their domains with `enrich_website_contacts_tech`.
Output a shortlist of 10 startups that are actively hiring, including founder LinkedIn/X, open roles, tech stack, and a tailored 1-line outreach hook.
```

---

## 6. Mobile App Store ASO & Developer Leads
**Best for:** Mobile growth agencies, SDK vendors, and app acquisition scouts.

```text
Run `scrape_google_play_apps` and `scrape_apple_app_store` for query "ai photo editor" (limit 15).
Filter for apps with >10,000 installs (or >100 reviews) and rating between 3.2 and 4.3 (room for ASO/UX improvement).
Return app name, rating, developer email, website, and LinkedIn.
```

---

## 7. GitHub Open-Source Maintainer & DevTools Leads
**Best for:** DevTools GTM, API sponsorships, and technical recruiting.

```text
Use `scrape_github_repo_leads` for query "mcp server" with minimum 50 stars.
Extract maintainer emails, X/Twitter handles, and project websites.
Rank the top 10 maintainers who have a public website or X handle and suggest a partnership/integration pitch for each.
```

---

## 8. Newsletter & Skool Community Sponsorship Outreach
**Best for:** B2B brands buying creator sponsorships or affiliate partnerships.

```text
Use `scrape_substack_newsletters` for "AI automation" and `scrape_skool_communities` for "ecommerce".
List communities/newsletters with creator contact emails, socials, subscriber/member counts, and pricing/MRR estimates.
```

---

## 9. Dual-MCP Local Business Lead Generation + Technical SEO Outreach (Scrape.ly MCP + StoreIntel MCP)
**Best for:** Agencies, local SEO consultants, and B2B outreach teams combining Google Maps / Google Search extraction with deep website enrichment.

Connect both [`storeintel-mcp`](https://github.com/mikrozar-cell/storeintel-mcp) and **[Scrape.ly MCP](https://scrape.ly?p=SUQCPAUBCX)** (`$5/mo` free credits, 925 managed cloud actors):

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

Then run this 2-step prompt in Claude Desktop or Cursor:

```text
Step 1 (Scrape.ly MCP): Run `cornerledger~google-maps-scraper` for "specialty coffee Zurich" (max 10 places) to extract business names, ratings, review counts, phone numbers, and websites.
Step 2 (StoreIntel MCP): For every extracted website domain, run `enrich_website_contacts_tech` and `audit_website_technical_seo`.
Output a prioritized outreach table sorted by lowest SEO score first:
- Business Name, Google Rating & Reviews
- Website, Verified Email & Social Handles
- Detected CMS/Ad Stack (Shopify, WooCommerce, GA4, Meta Pixel)
- Technical SEO Score (0-100) + Top 2 Concrete Fixes
```

> **Scaling pure HTTP requests?** For high-volume B2B/e-commerce/API enrichment without single-IP rate limits, pair your scrapers with **[Evomi Core Residential ($0.49/GB)](https://evomi.com?p=SUQCPAUBCX)** (benchmarked at 99% success / 0% blocks at `$0.0027–$0.0569` per 1,000 successful requests).

---

## Need Unlimited Bulk Runs?
- **Zero-Config Free:** 5 calls/day out of the box (`npx -y storeintel-mcp`).
- **Lifetime Pro Key ($19 one-time):** [Get `STOREINTEL_PRO_KEY` on Gumroad](https://mikrozaar.gumroad.com/l/sawzow).
- **Apify BYO Token ($5/mo free):** [Get `APIFY_TOKEN`](https://console.apify.com/account/integrations).
- **Interactive Web Audit:** [storeintel.cab2web.com/audit](https://storeintel.cab2web.com/audit)


---

## Playbook 10: Enterprise Anti-Bot Unblocking (Bright Data Web Unlocker API)

Use this hybrid pattern when your MCP workflow or Python pipeline hits `403` / `CAPTCHA` / Cloudflare / PerimeterX blocks on **Amazon, Indeed, Yelp, Walmart, Target, or Home Depot**:

```python
import os
import httpx

def fetch_unlocked_html(url: str, retries: int = 2) -> str:
    endpoint = "https://api.brightdata.com/request"
    headers = {
        "Authorization": f"Bearer {os.environ['BRIGHTDATA_API_KEY']}",
        "Content-Type": "application/json",
    }
    payload = {
        "zone": os.environ.get("BRIGHTDATA_ZONE", "storeintel_unlocker"),
        "url": url,
        "format": "raw",
    }
    for _ in range(retries):
        r = httpx.post(endpoint, headers=headers, json=payload, timeout=60.0)
        if r.status_code == 200 and len(r.text) > 5000:
            return r.text
    raise RuntimeError(f"Failed to unlock {url}")
```

- **Sign up / Free trial:** [Bright Data Web Unlocker API](https://get.brightdata.com/wdmpo)
- **Docs:** [Bright Data Web Unlocker Documentation](https://docs.brightdata.com/scraping-automation/web-unlocker/introduction)
- **Raw 48-request benchmark CSV:** [`benchmarks/brightdata_web_unlocker_2026-12-21.csv`](benchmarks/brightdata_web_unlocker_2026-12-21.csv)

---

## Playbook 11 — Internet-Scale Tech-Stack Discovery + Pure-HTTP Enrichment (Netlas.io API)

**Goal:** Discover fresh hosts running a specific tech stack (e.g., `Shopify + Klaviyo`, `Next.js + Stripe`, or regional `.cz` stores) in under 2 seconds without scraping Google, then enrich them with `storeintel-mcp` pure-HTTP SEO & contact audits.

### Stage 1: Discovery via Netlas.io REST API (`pip install httpx`)

```python
import os
import httpx

NETLAS_API_KEY = os.environ["NETLAS_API_KEY"]

def discover_responses_via_netlas(query: str, start: int = 0) -> list[dict]:
    """Query Netlas.io internet scan responses by HTTP headers, body, SSL, or country."""
    r = httpx.get(
        "https://app.netlas.io/api/responses/",
        headers={"X-API-Key": NETLAS_API_KEY, "Accept": "application/json"},
        params={
            "q": query,
            "fields": "host,ip,geo.country,isp,http.title",
            "start": start,
        },
        timeout=25.0,
    )
    r.raise_for_status()
    return [
        {
            "host": item["data"]["host"],
            "ip": item["data"].get("ip", ""),
            "country": (item["data"].get("geo") or {}).get("country", ""),
            "isp": item["data"].get("isp", ""),
        }
        for item in r.json().get("items", [])
        if item.get("data", {}).get("host")
    ]
```

### Stage 2: Pure-HTTP Enrichment (`storeintel-mcp`)

Pass the discovered hostnames into `audit_website_technical_seo` or `enrich_website_contacts_tech` inside Claude Desktop, Cursor, or n8n (zero headless Chrome required).

- **Netlas.io API Docs:** [docs.netlas.io](https://docs.netlas.io/)
- **Start discovering with Netlas.io:** [netlas.io](https://netlas.io/?utm_source=storeintel&utm_medium=benchmark)
- **Anonymized 20-host benchmark summary (PII redacted):** [`benchmarks/netlas_discovery_redacted_summary_2026-12-23.csv`](benchmarks/netlas_discovery_redacted_summary_2026-12-23.csv)
