#!/usr/bin/env node
// Local stdio transport for the same server that runs at https://mcp.haftseentable.com/mcp.
// Reads newline-delimited JSON-RPC from stdin and writes responses to stdout.
import { createInterface } from "node:readline";
import { handle } from "./index.js";

const out = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");
const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); }
  catch { return out({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  if (Array.isArray(msg)) {
    const res = msg.map(handle).filter(Boolean);
    if (res.length) out(res);
    return;
  }
  const res = handle(msg);
  if (res) out(res);
});
