#!/usr/bin/env node
// Zero-dependency stdio <-> Streamable HTTP MCP bridge for VideosParaNegocios.
// Connects Claude Desktop, Cursor, Windsurf, VS Code, and local MCP clients
// directly to https://videosparanegocios.com.ar/api/mcp (JSON-RPC 2.0).

import { createInterface } from 'node:readline';

const ENDPOINT = (process.env.VPN_MCP_URL || 'https://videosparanegocios.com.ar/api/mcp').trim();

async function forward(rawLine) {
  const line = rawLine.trim();
  if (!line) return;
  let parsed;
  try {
    parsed = JSON.parse(line);
  } catch {
    process.stdout.write(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n',
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'videosparanegocios-mcp/2.1.0',
      },
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(30_000),
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) process.stdout.write(text.trim() + '\n');
  } catch (err) {
    if (Object.hasOwn(parsed, 'id')) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: `Upstream MCP error: ${err?.message || 'network_error'}` },
        }) + '\n',
      );
    }
  }
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  void forward(line);
});
