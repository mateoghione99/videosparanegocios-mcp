import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const child = spawn(process.execPath, ['./bin/mcp-bridge.mjs'], { stdio: ['pipe', 'pipe', 'pipe'] });
const lines = [];
child.stdout.setEncoding('utf8');
child.stdout.on('data', (chunk) => {
  for (const l of chunk.split('\n')) if (l.trim()) lines.push(JSON.parse(l));
});

child.stdin.write(
  JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-11-25', clientInfo: { name: 'test', version: '1.0' } },
  }) + '\n',
);
child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }) + '\n');
child.stdin.end();

await new Promise((ok) => child.on('close', ok));
assert.equal(lines.length, 2, 'Expected 2 JSON-RPC responses');
const init = lines.find((m) => m.id === 1);
const list = lines.find((m) => m.id === 2);
assert.equal(init.result.serverInfo.name, 'videos-para-negocios-mcp');
assert.ok(list.result.tools.length >= 6, 'Expected at least 6 MCP tools');
console.log('MCP_BRIDGE_OK', init.result.serverInfo.name, 'tools:', list.result.tools.length);
