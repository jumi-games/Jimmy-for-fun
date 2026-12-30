#!/usr/bin/env node
// Stdio MCP server for Jumi Games. Runs the exact same handler as the
// hosted Cloudflare Worker (../src/index.js) locally; tools call the public
// jumi-games.pages.dev APIs. No API key, no account.
// Usage: npx jumi-mcp   (speaks newline-delimited JSON-RPC on stdio)
import { createInterface } from 'node:readline';
import worker from '../src/index.js';

const rl = createInterface({ input: process.stdin, terminal: false });
let queue = Promise.resolve();

rl.on('line', (line) => {
  const text = line.trim();
  if (!text) return;
  queue = queue.then(async () => {
    let id = null;
    try {
      id = JSON.parse(text)?.id ?? null;
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n',
      );
      return;
    }
    try {
      const res = await worker.fetch(
        new Request('http://localhost/mcp', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: text,
        }),
        {},
      );
      if (res.status === 202) return; // notification, no reply
      const out = await res.text();
      if (out) process.stdout.write(out + '\n');
    } catch (e) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32603, message: `Internal error: ${e.message}` } }) + '\n',
      );
    }
  });
});
