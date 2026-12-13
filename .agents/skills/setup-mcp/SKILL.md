---
name: setup-mcp
description: Configure storeintel-mcp in Claude Desktop, Cursor, Windsurf, or Cline using Zero-Config mode (no API key required) or unlimited Pro/Apify keys.
---

# Setup StoreIntel MCP

Guide the user to connect `storeintel-mcp` in under 30 seconds.

## Steps

1. **Ask which client they use** (Claude Desktop, Cursor, Windsurf, Cline, or Codex).
2. **Give them the Zero-Config JSON** (works immediately with 5 free daily calls per IP via `https://storeintel.cab2web.com/v1/mcp-gateway`):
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
   - Claude Desktop macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Claude Desktop Windows: `%APPDATA%\Claude\claude_desktop_config.json`
   - Cursor project config: `.cursor/mcp.json`
3. **Explain unlimited upgrade options** (optional):
   - Add `"env": { "STOREINTEL_PRO_KEY": "<key>" }` ($19 one-time Lifetime Key at https://mikrozaar.gumroad.com/l/sawzow), **or**
   - Add `"env": { "APIFY_TOKEN": "<token>" }` ($5/mo free Apify credits at https://console.apify.com/account/integrations).
4. **Verify locally** if inside the repo: run `npm test` (`node test_mcp.mjs`).
