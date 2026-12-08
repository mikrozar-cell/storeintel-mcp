/**
 * End-to-end MCP JSON-RPC stdio test: verifies initialize, tools/list (all 16 tools), and list_storeintel_actors.
 */
import { spawn } from "node:child_process";

const proc = spawn(process.execPath, ["index.js"], {
  stdio: ["pipe", "pipe", "pipe"],
});

let buffer = "";
const responses = new Map();

proc.stdout.on("data", (chunk) => {
  buffer += chunk.toString("utf8");
  let idx;
  while ((idx = buffer.indexOf("\n")) !== -1) {
    const line = buffer.slice(0, idx).trim();
    buffer = buffer.slice(idx + 1);
    if (!line) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id !== undefined) {
        responses.set(msg.id, msg);
      }
    } catch (e) {
      console.error("Non-JSON stdout:", line);
    }
  }
});

proc.stderr.on("data", (chunk) => {
  console.error("STDERR:", chunk.toString("utf8"));
});

function send(msg) {
  proc.stdin.write(JSON.stringify(msg) + "\n");
}

async function waitFor(id, timeoutMs = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (responses.has(id)) return responses.get(id);
    await new Promise((r) => setTimeout(r, 50));
  }
  throw new Error(`Timed out waiting for response id=${id}`);
}

try {
  send({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "test-client", version: "1.0.0" },
    },
  });
  const initRes = await waitFor(1);
  if (!initRes.result?.serverInfo?.name) throw new Error("Initialize failed");
  console.log("1. MCP initialize OK:", initRes.result.serverInfo);

  send({ jsonrpc: "2.0", method: "notifications/initialized" });

  send({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
  const listRes = await waitFor(2);
  const tools = listRes.result?.tools || [];
  console.log(`2. MCP tools/list OK: ${tools.length} tools registered`);
  if (tools.length !== 16) {
    throw new Error(`Expected 16 tools (15 actors + 1 catalog), got ${tools.length}`);
  }
  for (const t of tools) {
    console.log(`   - ${t.name}`);
  }

  send({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "list_storeintel_actors", arguments: {} },
  });
  const callRes = await waitFor(3);
  const parsed = JSON.parse(callRes.result.content[0].text);
  if (parsed.actorCount !== 15) {
    throw new Error(`Expected actorCount=15, got ${parsed.actorCount}`);
  }
  console.log(`3. MCP tools/call (list_storeintel_actors) OK: ${parsed.actorCount} Apify Actors verified!`);
  console.log("\nALL MCP PROTOCOL TESTS PASSED 100%!");
} finally {
  proc.kill();
}
