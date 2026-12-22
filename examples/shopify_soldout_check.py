"""
Lightweight Pure-HTTP Shopify Out-of-Stock Checker (zero headless Chrome).
Reads a store's public /products.json endpoint and lists sold-out products & prices.

For full multi-page catalog exports, theme/app detection, and automated monitoring,
use StoreIntel MCP (`npx -y storeintel-mcp`) or the Chrome Extension:
https://chromewebstore.google.com/detail/oemdcnkhnpjnpcbalcbfppeblfepnfdi
"""
import sys
import httpx


def check_shopify_stock(domain: str, limit: int = 50) -> list[dict]:
    domain = domain.replace("https://", "").replace("http://", "").strip("/")
    url = f"https://{domain}/products.json?limit={limit}"
    r = httpx.get(url, timeout=12.0, headers={"User-Agent": "Mozilla/5.0"})
    r.raise_for_status()
    products = r.json().get("products", [])

    sold_out = []
    for p in products:
        variants = p.get("variants") or []
        if variants and all(not v.get("available", False) for v in variants):
            sold_out.append({
                "title": p.get("title"),
                "price": variants[0].get("price"),
                "url": f"https://{domain}/products/{p.get('handle')}",
            })
    return sold_out


if __name__ == "__main__":
    store = sys.argv[1] if len(sys.argv) > 1 else "beardbrand.com"
    items = check_shopify_stock(store)
    print(f"Found {len(items)} completely sold-out products on {store}:")
    for item in items[:15]:
        print(f"  - ${item['price']} | {item['title']} ({item['url']})")
