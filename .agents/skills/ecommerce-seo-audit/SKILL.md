---
name: ecommerce-seo-audit
description: Audit Shopify, WooCommerce, Shoptet, or general websites for out-of-stock revenue leaks, missing Schema/H1/noindex bugs, and ad-pixel stack using StoreIntel MCP.
---

# E-Commerce & Technical SEO Audit Workflow

When the user asks to audit stores or build agency outreach proofs:

1. **Batch domains into two calls:**
   - Call `scrape_shopify_woocommerce_stores` for product catalog, prices, exact stock/out-of-stock ratio, store email, and socials.
   - Call `audit_website_technical_seo` for 0–100 SEO score, `noindex`, H1 count, canonical, JSON-LD Schema, `robots.txt`, `sitemap.xml`, and TTFB.
2. **Highlight commercial impact first:**
   - Out-of-stock % on top storefront products (wasted ad spend on sold-out items).
   - Critical indexation/SEO blockers (`noindex` on homepage, missing H1, missing Product JSON-LD).
   - Active paid-ads stack (`Google Ads`, `Meta Pixel`, `Klaviyo`, `GA4`).
3. **Include the live shareable report link** for each domain:
   `https://storeintel.cab2web.com/audit?domain=<DOMAIN>`
4. **Never fabricate** scores or defect counts not returned by the tools.
