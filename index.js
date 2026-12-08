#!/usr/bin/env node
/**
 * StoreIntel MCP Server (15 Apify B2B Lead Generation, E-Commerce, App Store & SEO Scrapers)
 * Compatible with Claude Desktop, Cursor, Windsurf, Cline, Smithery, Glama, and n8n.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const APIFY_BASE = "https://api.apify.com/v2";

const ACTORS = [
  {
    tool: "enrich_website_contacts_tech",
    actorSlug: "storeintel~website-email-phone-socials-tech-scraper",
    storeUrl: "https://apify.com/storeintel/website-email-phone-socials-tech-scraper",
    category: "B2B Lead Generation",
    summary: "Extract business emails (including Cloudflare-obfuscated), phones, 9 social networks, contact pages, and 50+ tech-stack & ad-pixel signals from bulk domains.",
  },
  {
    tool: "scrape_shopify_woocommerce_stores",
    actorSlug: "storeintel~ecommerce-store-intelligence-scraper",
    storeUrl: "https://apify.com/storeintel/ecommerce-store-intelligence-scraper",
    category: "E-Commerce",
    summary: "Scrape Shopify & WooCommerce stores for products, prices, exact inventory, store lead profiles, emails, socials, and tech stack.",
  },
  {
    tool: "monitor_reddit_b2b_leads",
    actorSlug: "storeintel~reddit-posts-comments-lead-scraper",
    storeUrl: "https://apify.com/storeintel/reddit-posts-comments-lead-scraper",
    category: "Social & Buying Intent",
    summary: "Scrape Reddit posts & comments by subreddit, keyword, or URL with automatic 0-100 B2B buying-intent scoring and extracted URLs/emails.",
  },
  {
    tool: "scrape_etsy_shops",
    actorSlug: "storeintel~etsy-shop-listings-price-scraper",
    storeUrl: "https://apify.com/storeintel/etsy-shop-listings-price-scraper",
    category: "E-Commerce",
    summary: "Monitor Etsy shops for active product listings, prices, currencies, images, and descriptions without proxies.",
  },
  {
    tool: "audit_website_technical_seo",
    actorSlug: "storeintel~website-technical-seo-audit-scraper",
    storeUrl: "https://apify.com/storeintel/website-technical-seo-audit-scraper",
    category: "SEO & Agency",
    summary: "Run bulk technical SEO audits (0-100 score, title/meta lengths, H1-H3, canonical, noindex, JSON-LD, Open Graph, missing alt text, robots.txt, sitemap.xml, TTFB).",
  },
  {
    tool: "scrape_google_play_apps",
    actorSlug: "storeintel~google-play-apps-developer-leads-scraper",
    storeUrl: "https://apify.com/storeintel/google-play-apps-developer-leads-scraper",
    category: "App Store & ASO",
    summary: "Search Google Play Store apps or lookup package IDs to extract verified developer emails, websites, install tiers, ratings, and pricing.",
  },
  {
    tool: "scrape_apple_app_store",
    actorSlug: "storeintel~apple-app-store-apps-developer-leads-scraper",
    storeUrl: "https://apify.com/storeintel/apple-app-store-apps-developer-leads-scraper",
    category: "App Store & ASO",
    summary: "Search Apple App Store iOS apps or lookup IDs to extract ratings, review counts, pricing, developer websites, and enriched emails/LinkedIn.",
  },
  {
    tool: "scrape_github_repo_leads",
    actorSlug: "storeintel~github-repos-developers-leads-scraper",
    storeUrl: "https://apify.com/storeintel/github-repos-developers-leads-scraper",
    category: "Developer Leads",
    summary: "Search GitHub repositories by keyword/language/stars and enrich owner/maintainer profiles with public emails, websites, X/Twitter, and company info.",
  },
  {
    tool: "scrape_yc_startups_founders",
    actorSlug: "storeintel~y-combinator-startups-founders-scraper",
    storeUrl: "https://apify.com/storeintel/y-combinator-startups-founders-scraper",
    category: "Startup & VC Leads",
    summary: "Extract Y Combinator startup profiles, batches, team sizes, websites, and direct Founder LinkedIn & X/Twitter B2B leads.",
  },
  {
    tool: "scrape_ats_jobs",
    actorSlug: "storeintel~greenhouse-lever-ashby-jobs-scraper",
    storeUrl: "https://apify.com/storeintel/greenhouse-lever-ashby-jobs-scraper",
    category: "Hiring Intelligence",
    summary: "Scrape Greenhouse, Lever & Ashby job boards for hiring velocity, salary bands, remote roles, and tech stack signals.",
  },
  {
    tool: "scrape_skool_communities",
    actorSlug: "storeintel~skool-community-creator-leads-scraper",
    storeUrl: "https://apify.com/storeintel/skool-community-creator-leads-scraper",
    category: "Creator Economy",
    summary: "Scrape Skool communities for member counts, estimated MRR, creator profiles, and social links.",
  },
  {
    tool: "scrape_substack_newsletters",
    actorSlug: "storeintel~substack-newsletter-leads-posts-scraper",
    storeUrl: "https://apify.com/storeintel/substack-newsletter-leads-posts-scraper",
    category: "Creator & Sponsor Leads",
    summary: "Extract Substack newsletter profiles, subscriber tiers, creator contacts, and recent posts for sponsorship prospecting.",
  },
  {
    tool: "scrape_shopify_app_store",
    actorSlug: "storeintel~shopify-app-store-scraper",
    storeUrl: "https://apify.com/storeintel/shopify-app-store-scraper",
    category: "SaaS & Churn Leads",
    summary: "Scrape Shopify App Store apps, pricing, and 1-2 star churn reviews to find unhappy merchants and product gaps.",
  },
  {
    tool: "scrape_chrome_web_store",
    actorSlug: "storeintel~chrome-web-store-scraper",
    storeUrl: "https://apify.com/storeintel/chrome-web-store-scraper",
    category: "SaaS & Churn Leads",
    summary: "Scrape Chrome Web Store extensions, user counts, ratings, developer contacts, and churn reviews.",
  },
  {
    tool: "scrape_wordpress_plugins",
    actorSlug: "storeintel~wordpress-plugin-directory-scraper",
    storeUrl: "https://apify.com/storeintel/wordpress-plugin-directory-scraper",
    category: "SaaS & Churn Leads",
    summary: "Scrape WordPress.org plugins for active install stats, ratings, author websites, and 1-2 star churn reviews.",
  },
];

async function runApifyActor(actorSlug, input, timeoutSecs = 180) {
  const token = (process.env.APIFY_TOKEN || "").trim();
  if (!token) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text:
            "Missing APIFY_TOKEN environment variable. Get your free API token ($5/month free credits) at https://console.apify.com/account/integrations and set APIFY_TOKEN in your MCP client config.",
        },
      ],
    };
  }

  const url = `${APIFY_BASE}/acts/${actorSlug}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}&timeout=${timeoutSecs}&memory=512`;
  try {
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const text = await resp.text();
    if (!resp.ok) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Apify Actor ${actorSlug} returned HTTP ${resp.status}: ${text.slice(0, 800)}`,
          },
        ],
      };
    }

    let items;
    try {
      items = JSON.parse(text);
    } catch {
      items = text;
    }

    const count = Array.isArray(items) ? items.length : 1;
    const payload = JSON.stringify(
      {
        actor: actorSlug.replace("~", "/"),
        itemCount: count,
        items: Array.isArray(items) ? items.slice(0, 100) : items,
      },
      null,
      2
    );

    return {
      content: [{ type: "text", text: payload }],
    };
  } catch (err) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Failed calling Apify Actor ${actorSlug}: ${err instanceof Error ? err.message : String(err)}`,
        },
      ],
    };
  }
}

const server = new McpServer({
  name: "storeintel-mcp",
  version: "1.0.0",
});

// 0. Catalog discovery tool (works without APIFY_TOKEN)
server.tool(
  "list_storeintel_actors",
  "List all 15 StoreIntel Apify B2B lead generation, e-commerce, app store, social, and technical SEO scrapers available in this MCP server.",
  {},
  async () => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            provider: "StoreIntel Labs",
            storeProfile: "https://apify.com/storeintel",
            actorCount: ACTORS.length,
            actors: ACTORS,
          },
          null,
          2
        ),
      },
    ],
  })
);

// 1. Bulk Website Email, Phone, Socials & Tech-Stack Scraper
server.tool(
  "enrich_website_contacts_tech",
  "Extract business emails (including Cloudflare-obfuscated), phones, social profiles (LinkedIn, X, IG, FB, YouTube, TikTok, GitHub), contact pages, and 50+ tech-stack & ad-pixel signals from website URLs or domains.",
  {
    urls: z.array(z.string()).min(1).describe("List of domains or URLs to enrich (e.g. ['stripe.com', 'linear.app'])"),
    maxPagesPerDomain: z.number().int().min(1).max(10).optional().default(3),
    detectTechStack: z.boolean().optional().default(true),
    emitIndividualEmailLeads: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~website-email-phone-socials-tech-scraper", args)
);

// 2. Shopify & WooCommerce Store Intelligence Scraper
server.tool(
  "scrape_shopify_woocommerce_stores",
  "Scrape Shopify & WooCommerce stores for products, prices, inventory levels, store emails, social links, and tech stack.",
  {
    domains: z.array(z.string()).min(1).describe("Store domains or URLs (e.g. ['allbirds.com', 'gymshark.com'])"),
    scrapeProducts: z.boolean().optional().default(true),
    maxProductsPerStore: z.number().int().min(1).max(500).optional().default(20),
    includeStoreLeadProfile: z.boolean().optional().default(true),
    onlyInStock: z.boolean().optional().default(false),
    onlyOnSale: z.boolean().optional().default(false),
  },
  async (args) => runApifyActor("storeintel~ecommerce-store-intelligence-scraper", args)
);

// 3. Reddit Posts, Comments & B2B Lead Monitor Scraper
server.tool(
  "monitor_reddit_b2b_leads",
  "Scrape Reddit posts & comments by subreddit, keyword search, or post URL with automatic 0-100 B2B buying-intent scoring and extracted URLs/emails.",
  {
    subreddits: z.array(z.string()).optional().default(["SaaS", "shopify"]),
    searchQueries: z.array(z.string()).optional().default([]),
    postUrls: z.array(z.string()).optional().default([]),
    sort: z.enum(["new", "hot", "top", "rising", "relevance"]).optional().default("new"),
    maxPostsPerTarget: z.number().int().min(1).max(100).optional().default(10),
    includeComments: z.boolean().optional().default(false),
    b2bIntentOnly: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~reddit-posts-comments-lead-scraper", args)
);

// 4. Etsy Shop, Listings & Price Monitor Scraper
server.tool(
  "scrape_etsy_shops",
  "Monitor Etsy shops by shop name or URL to extract active product listings, prices, currencies, images, and descriptions.",
  {
    shops: z.array(z.string()).min(1).describe("Etsy shop names or URLs (e.g. ['CaitlynMinimalist', 'PlannerKate1'])"),
    maxListingsPerShop: z.number().int().min(1).max(50).optional().default(10),
    keywordFilter: z.string().optional().default(""),
    maxPrice: z.number().min(0).optional().default(0),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~etsy-shop-listings-price-scraper", args)
);

// 5. Bulk Website Technical SEO Audit & On-Page Score Scraper
server.tool(
  "audit_website_technical_seo",
  "Audit bulk website URLs or domains for technical SEO issues (0-100 score, title/meta lengths, H1-H3, canonical, noindex, JSON-LD, Open Graph, missing image alt text, robots.txt, sitemap.xml, TTFB).",
  {
    urls: z.array(z.string()).min(1).describe("Website URLs or domains to audit"),
    checkRobotsAndSitemap: z.boolean().optional().default(true),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~website-technical-seo-audit-scraper", args)
);

// 6. Google Play Store App, Installs & Developer Email Scraper
server.tool(
  "scrape_google_play_apps",
  "Search Google Play Store apps or lookup package IDs to extract verified developer emails, websites, install tiers, ratings, and pricing.",
  {
    searchQueries: z.array(z.string()).optional().default([]),
    appIdsOrUrls: z.array(z.string()).optional().default([]),
    maxAppsPerQuery: z.number().int().min(1).max(100).optional().default(10),
    country: z.string().optional().default("US"),
    onlyWithDeveloperEmail: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~google-play-apps-developer-leads-scraper", args)
);

// 7. Apple App Store Apps, Ratings & Developer Leads Scraper
server.tool(
  "scrape_apple_app_store",
  "Search Apple App Store iOS apps or lookup IDs to extract ratings, review counts, pricing, developer websites, and enriched emails/LinkedIn.",
  {
    searchQueries: z.array(z.string()).optional().default([]),
    appIdsOrUrls: z.array(z.string()).optional().default([]),
    maxAppsPerQuery: z.number().int().min(1).max(100).optional().default(10),
    country: z.string().optional().default("us"),
    enrichDeveloperWebsites: z.boolean().optional().default(true),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~apple-app-store-apps-developer-leads-scraper", args)
);

// 8. GitHub Repositories, Stars & Developer Email Leads Scraper
server.tool(
  "scrape_github_repo_leads",
  "Search GitHub repositories by keyword, topic, or language and enrich owner/maintainer profiles with public emails, websites, X/Twitter, and company info.",
  {
    searchQueries: z.array(z.string()).min(1).describe("GitHub search queries (e.g. ['n8n workflow', 'ai agent language:python'])"),
    sort: z.enum(["stars", "updated", "forks", "best-match"]).optional().default("stars"),
    minStars: z.number().int().min(0).optional().default(50),
    maxReposPerQuery: z.number().int().min(1).max(100).optional().default(10),
    enrichOwnerProfiles: z.boolean().optional().default(true),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~github-repos-developers-leads-scraper", args)
);

// 9. Y Combinator Startups & Founders LinkedIn Scraper
server.tool(
  "scrape_yc_startups_founders",
  "Extract Y Combinator startup profiles, batches, team sizes, websites, and direct Founder LinkedIn & X/Twitter B2B leads.",
  {
    companySlugsOrUrls: z.array(z.string()).min(1).describe("YC company slugs or URLs (e.g. ['supabase', 'resend', 'posthog'])"),
    emitIndividualFounderLeads: z.boolean().optional().default(true),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~y-combinator-startups-founders-scraper", args)
);

// 10. Greenhouse, Lever & Ashby ATS Jobs Scraper
server.tool(
  "scrape_ats_jobs",
  "Scrape Greenhouse, Lever & Ashby job boards for hiring velocity, salary bands, remote roles, and tech stack signals.",
  {
    companyTargets: z.array(z.string()).min(1).describe("ATS board URLs or slugs (e.g. ['https://boards.greenhouse.io/stripe', 'lever:netflix'])"),
    maxJobsPerCompany: z.number().int().min(1).max(200).optional().default(25),
    keywordFilter: z.string().optional().default(""),
    remoteOnly: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~greenhouse-lever-ashby-jobs-scraper", args)
);

// 11. Skool Community & Creator B2B Leads Scraper
server.tool(
  "scrape_skool_communities",
  "Scrape Skool communities for member counts, estimated MRR, creator profiles, and social links.",
  {
    groupSlugsOrUrls: z.array(z.string()).optional().default([]),
    searchQueries: z.array(z.string()).optional().default([]),
    maxGroupsPerQuery: z.number().int().min(1).max(50).optional().default(10),
    enrichCreatorSocials: z.boolean().optional().default(true),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~skool-community-creator-leads-scraper", args)
);

// 12. Substack Newsletters, Sponsor Leads & Posts Scraper
server.tool(
  "scrape_substack_newsletters",
  "Extract Substack newsletter profiles, creator contacts, and recent posts for sponsorship outreach.",
  {
    publicationTargets: z.array(z.string()).min(1).describe("Substack publication URLs or subdomains (e.g. ['lennysnewsletter.com', 'pragmaticengineer.com'])"),
    scrapePublicationProfiles: z.boolean().optional().default(true),
    scrapePosts: z.boolean().optional().default(true),
    maxPostsPerPublication: z.number().int().min(1).max(50).optional().default(5),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~substack-newsletter-leads-posts-scraper", args)
);

// 13. Shopify App Store Scraper (Apps, Reviews & Churn Leads)
server.tool(
  "scrape_shopify_app_store",
  "Scrape Shopify App Store apps, pricing, and 1-2 star churn reviews to discover unhappy merchants and SaaS opportunities.",
  {
    appHandlesOrUrls: z.array(z.string()).optional().default([]),
    categoryHandlesOrUrls: z.array(z.string()).optional().default([]),
    maxAppsPerCategory: z.number().int().min(1).max(50).optional().default(10),
    scrapeReviews: z.boolean().optional().default(true),
    maxReviewsPerApp: z.number().int().min(1).max(100).optional().default(20),
    onlyChurnLeads: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~shopify-app-store-scraper", args)
);

// 14. Chrome Web Store Scraper (Extensions, Reviews & B2B Leads)
server.tool(
  "scrape_chrome_web_store",
  "Scrape Chrome Web Store extensions, active user counts, ratings, developer contacts, and churn reviews.",
  {
    extensionIdsOrUrls: z.array(z.string()).optional().default([]),
    searchQueries: z.array(z.string()).optional().default([]),
    maxExtensionsPerQuery: z.number().int().min(1).max(50).optional().default(10),
    scrapeReviews: z.boolean().optional().default(false),
    onlyChurnLeads: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~chrome-web-store-scraper", args)
);

// 15. WordPress & WooCommerce Plugin Directory Scraper
server.tool(
  "scrape_wordpress_plugins",
  "Scrape WordPress.org plugins for active install counts, ratings, author websites, and 1-2 star churn reviews.",
  {
    pluginSlugsOrUrls: z.array(z.string()).optional().default([]),
    searchQueries: z.array(z.string()).optional().default([]),
    maxPluginsPerQuery: z.number().int().min(1).max(50).optional().default(10),
    scrapeReviews: z.boolean().optional().default(false),
    onlyChurnLeads: z.boolean().optional().default(false),
    maxSpendUsd: z.number().min(0.1).max(1000).optional().default(5),
  },
  async (args) => runApifyActor("storeintel~wordpress-plugin-directory-scraper", args)
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Fatal StoreIntel MCP Server error:", err);
  process.exit(1);
});
