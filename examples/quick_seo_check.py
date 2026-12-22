"""
Lightweight Pure-HTTP Technical SEO Checker (45 lines, zero headless Chrome).
Checks: meta noindex, <title> length, primary <h1>, canonical, JSON-LD, and TTFB.

For full 35+ check audits, contact email extraction, ad-stack detection, or batch
1,000+ domain scans, use StoreIntel MCP (`npx -y storeintel-mcp`) or:
https://storeintel.cab2web.com/audit
"""
import sys
import time
import httpx
from bs4 import BeautifulSoup


def quick_seo_audit(url: str) -> dict:
    if not url.startswith(("http://", "https://")):
        url = "https://" + url
    t0 = time.perf_counter()
    r = httpx.get(
        url,
        follow_redirects=True,
        timeout=10.0,
        headers={"User-Agent": "Mozilla/5.0 (compatible; StoreIntelQuickCheck/1.0)"},
    )
    ttfb_ms = round((time.perf_counter() - t0) * 1000)
    soup = BeautifulSoup(r.text, "html.parser")

    issues, score = [], 100
    robots = soup.find("meta", attrs={"name": lambda v: v and v.lower() == "robots"})
    if robots and "noindex" in (robots.get("content") or "").lower():
        issues.append("CRITICAL: Homepage blocks Google via meta noindex")
        score -= 45

    title = soup.title.get_text(strip=True) if soup.title else ""
    if not (25 <= len(title) <= 60):
        issues.append(f"Suboptimal <title> length ({len(title)} chars; ideal 25-60)")
        score -= 10

    if not soup.find("h1"):
        issues.append("Missing primary <h1> heading")
        score -= 12

    if not soup.find("link", attrs={"rel": lambda v: v and "canonical" in str(v).lower()}):
        issues.append("Missing <link rel='canonical'>")
        score -= 8

    if not soup.find("script", attrs={"type": "application/ld+json"}):
        issues.append("No JSON-LD structured data detected")
        score -= 8

    return {
        "url": str(r.url),
        "status": r.status_code,
        "ttfb_ms": ttfb_ms,
        "score": max(0, score),
        "issues": issues,
    }


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
    print(quick_seo_audit(target))
