// Haft-Seen Table MCP server: a stateless Streamable HTTP MCP endpoint (JSON responses, no SSE).
// Facts below mirror the pages on https://haftseentable.com

const SITE = "https://haftseentable.com";
const SERVER_INFO = { name: "haftseentable", title: "Haft-Seen Table", version: "1.0.0", websiteUrl: SITE };
const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const SAL_TAHVIL = [
  { persianYear: 1406, gregorianYear: 2027, utc: "2027-03-20T20:24:43Z", tehran: "Sat 20 Mar 2027 23:54:43 IRST (29 Esfand 1405)", firstFarvardin: "Sunday, March 21, 2027" },
  { persianYear: 1407, gregorianYear: 2028, utc: "2028-03-20T02:17:00Z", tehran: "Mon 20 Mar 2028 05:47:00 IRST (1 Farvardin 1407)", firstFarvardin: "Monday, March 20, 2028" },
  { persianYear: 1408, gregorianYear: 2029, utc: "2029-03-20T08:01:52Z", tehran: "Tue 20 Mar 2029 11:31:52 IRST (1 Farvardin 1408)", firstFarvardin: "Tuesday, March 20, 2029" },
  { persianYear: 1409, gregorianYear: 2030, utc: "2030-03-20T13:51:58Z", tehran: "Wed 20 Mar 2030 17:21:58 IRST (30 Esfand 1408)", firstFarvardin: "Thursday, March 21, 2030" },
];

const SEVEN_SEENS = [
  { name: "Sabzeh", persian: "سبزه", say: "sab-ZEH", aliases: ["sabze", "sabzi", "sprouts", "wheatgrass"],
    meaning: "Sprouted wheat, barley, mung bean, or lentil greens tied with a red ribbon: rebirth, vitality, and lush spring renewal.",
    kids: "Green sprouts: everything grows again in spring." },
  { name: "Samanu", persian: "سمنو", say: "sa-ma-NOO", aliases: ["samanoo", "samanak", "pudding"],
    meaning: "Rich, slow-cooked pudding made solely from germinated wheat juice and flour: affluence, patience, and communal strength.",
    kids: "Sweet pudding: plenty to share." },
  { name: "Senjed", persian: "سنجد", say: "sen-JED", aliases: ["senjeed", "silverberry", "oleaster"],
    meaning: "Dried silverberry (oleaster) fruit: mature love, shelter, and thoughtful wisdom in household life.",
    kids: "Dried fruit: love." },
  { name: "Seer", persian: "سیر", say: "SEER", aliases: ["sir", "garlic"],
    meaning: "Whole aged garlic bulbs: medicine, bodily health, protection from harm, and inner contentment.",
    kids: "Garlic: staying healthy." },
  { name: "Seeb", persian: "سیب", say: "SEEB", aliases: ["sib", "apple"],
    meaning: "Crisp red or golden apples: wholesome beauty, nourishment, and affectionate hospitality.",
    kids: "Apple: health and beauty." },
  { name: "Somagh", persian: "سماق", say: "so-MAHGH", aliases: ["somaq", "sumac", "sumaq"],
    meaning: "Crushed crimson sumac spice: the ruby hue of sunrise and the triumph of spring light over winter darkness.",
    kids: "Red spice: the color of sunrise." },
  { name: "Serkeh", persian: "سرکه", say: "ser-KEH", aliases: ["serke", "vinegar"],
    meaning: "Aged grape or date vinegar: graceful maturity, emotional resilience, and patient longevity.",
    kids: "Vinegar: patience." },
];

const COMPANIONS = [
  { name: "Sekkeh (coins)", meaning: "Gold or silver coins for livelihood and generosity; an extra Seen, not one of the core seven." },
  { name: "Sonbol (hyacinth)", meaning: "Fragrant spring hyacinths; an extra Seen, not one of the core seven." },
  { name: "Ayeneh & Shamdan (mirror and candlesticks)", meaning: "Set at the head of the cloth so the host sees bright truth reflected at the moment of Sal Tahvil. One lit candle is often placed for each child or family member." },
  { name: "Tokhm-e Morgh-e Rangi (painted eggs)", meaning: "Fertility, creation, and family continuity." },
  { name: "Holy book, Divan-e Hafez or Shahnameh", meaning: "Spiritual blessing, ethical reflection, and literary wisdom; many open Fal-e Hafez right after the new year turns." },
  { name: "Mahi (goldfish) or Narenj in water", meaning: "Vibrant movement and the turning of the constellations. Families who prefer not to keep live goldfish float a bitter orange (narenj) or pomegranate in a bowl of rosewater." },
];

const KIDS = {
  printablePack: {
    title: "Free Haft-Seen kids' activity pack (4-page A4 PDF, English + Persian labels)",
    url: `${SITE}/haft-seen-for-kids`,
    pages: [
      { page: 1, activity: "Color the whole Haft-Seen table: mirror, candles, eggs, hyacinth and all seven Seens", ages: "3+" },
      { page: 2, activity: "Color the seven Seens and write each name from a bilingual word bank", ages: "5+" },
      { page: 3, activity: "Cut-out matching cards: 7 picture cards + 7 word cards for a memory game", ages: "4-9" },
      { page: 4, activity: "Haft-Seen hunt at home checklist + a 10-day Sabzeh growing diary", ages: "4-10" },
    ],
  },
  activities: [
    "Grow Sabzeh: soak lentils or wheat overnight, spread them on a damp plate, cover with a damp paper towel and mist every day. Start 10-14 days before Nowruz (cress needs only 4-5 days).",
    "Paint eggs: hard-boil eggs and decorate them with markers, stickers or onion-skin dye, one egg per family member.",
    "Play the memory game: print page 3, cut out the cards, and match each picture with its English and Persian name.",
    "Go on a Haft-Seen hunt: use the checklist to find each Seen in the kitchen or at a Persian grocery.",
    "Make name tags: let children write a small label for each bowl on your real table.",
    "Set a tray table: give kids a small tray to arrange their own mini Haft-Seen.",
  ],
};

const VIRTUAL_TABLE = {
  url: `${SITE}/virtual-haft-seen-table`,
  summary: "A free shared online Haft-Seen table. One person spreads the table and shares one link; each relative places a Seen with their name and city, lights a candle and seals a blessing. Nobody can read the blessings until everyone opens them together at Sal Tahvil.",
  steps: [
    "Spread the table: open the online Haft-Seen table, name it (e.g. \"Nowruz 1406 - the Rahimi family\") and pick a style. Four styles are free: Shiraz courtyard, Yazd heritage, Tehran sunlit garden and Golbahar blush & gold.",
    "Share one link in the family WhatsApp or Telegram group, by email, or as the invite picture. Nobody needs to sign up.",
    "Each relative places a Seen: pick one, add name and city, light a candle and write a blessing (optionally with a photo). Up to two Seens per person.",
    "Watch the sofreh fill up Seen by Seen until all 7 Seens are on the table.",
    "Open it together at Sal Tahvil: the candles light the mirror and the envelopes open one by one.",
    "Save the keepsake: a verse from Hafez closes the ceremony and everyone can save a picture of the finished table. Private blessings never appear on it.",
  ],
};

const LINKS = {
  home: SITE + "/",
  virtualTable: SITE + "/virtual-haft-seen-table",
  meaning: SITE + "/haft-seen-meaning",
  kids: SITE + "/haft-seen-for-kids",
  countdown: SITE + "/nowruz-countdown",
  whenIsNowruz: SITE + "/when-is-nowruz",
  persian: SITE + "/fa",
};

// ---------- tools ----------

function fmtDuration(ms) {
  const past = ms < 0; ms = Math.abs(ms);
  const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  const txt = `${d} days, ${h} hours, ${m} minutes, ${s} seconds`;
  return past ? `${txt} ago` : `in ${txt}`;
}

function localTime(iso, tz) {
  return new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short" }).format(new Date(iso));
}

function findSeen(q) {
  const k = String(q || "").trim().toLowerCase();
  return SEVEN_SEENS.find(s => s.name.toLowerCase() === k || s.persian === q.trim() || s.aliases.includes(k));
}

const TOOLS = [
  {
    name: "get_sal_tahvil",
    title: "Nowruz / Sal Tahvil time",
    description: "Exact moment of Sal Tahvil (the March equinox that starts the Persian New Year, Nowruz) for 2027-2030, in UTC, Tehran time and any IANA time zone, plus a countdown from now.",
    inputSchema: {
      type: "object",
      properties: {
        year: { type: "integer", description: "Gregorian year, 2027-2030. Defaults to the next upcoming Nowruz." },
        timezone: { type: "string", description: "IANA time zone, e.g. America/Los_Angeles, Europe/London, Australia/Sydney." },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run(args) {
      const now = Date.now();
      let row = args.year ? SAL_TAHVIL.find(r => r.gregorianYear === Number(args.year)) : SAL_TAHVIL.find(r => Date.parse(r.utc) > now) || SAL_TAHVIL[SAL_TAHVIL.length - 1];
      if (!row) throw new ToolError(`No data for ${args.year}. Available years: ${SAL_TAHVIL.map(r => r.gregorianYear).join(", ")}.`);
      const out = { ...row, countdown: fmtDuration(Date.parse(row.utc) - now), countdownPage: LINKS.countdown, moreInfo: LINKS.whenIsNowruz };
      if (args.timezone) {
        try { out.local = { timezone: args.timezone, time: localTime(row.utc, args.timezone) }; }
        catch { throw new ToolError(`Unknown time zone "${args.timezone}". Use an IANA name such as Europe/Berlin.`); }
      }
      return out;
    },
  },
  {
    name: "list_haft_seen_items",
    title: "The seven Seens",
    description: "The seven items of a Haft-Seen table (Sabzeh, Samanu, Senjed, Seer, Seeb, Somagh, Serkeh) with Persian spelling, pronunciation and meaning, plus the usual companion objects (mirror, candles, painted eggs, goldfish, Hafez...).",
    inputSchema: {
      type: "object",
      properties: {
        audience: { type: "string", enum: ["adults", "kids"], description: "\"kids\" gives one-line child-friendly meanings. Default adults." },
        includeCompanions: { type: "boolean", description: "Include the non-core companion objects. Default true." },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run(args) {
      const kids = args.audience === "kids";
      const items = SEVEN_SEENS.map((s, i) => ({ number: i + 1, name: s.name, persian: s.persian, pronunciation: s.say, meaning: kids ? s.kids : s.meaning }));
      const out = { items, source: kids ? LINKS.kids : LINKS.meaning, persianPage: SITE + "/fa/haft-seen-meaning" };
      if (args.includeCompanions !== false) out.companions = COMPANIONS;
      return out;
    },
  },
  {
    name: "get_haft_seen_item",
    title: "One Seen in detail",
    description: "Look up one Haft-Seen item by English name, common spelling (sumac, garlic, samanoo...) or Persian (سبزه).",
    inputSchema: { type: "object", properties: { name: { type: "string", description: "Item name, e.g. sabzeh, sumac, سیب" } }, required: ["name"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run(args) {
      const s = findSeen(args.name || "");
      if (!s) {
        const c = COMPANIONS.find(c => c.name.toLowerCase().includes(String(args.name).toLowerCase()));
        if (c) return { ...c, note: "This is a companion object, not one of the core seven Seens.", source: LINKS.meaning };
        throw new ToolError(`"${args.name}" is not one of the seven Seens: ${SEVEN_SEENS.map(x => x.name).join(", ")}.`);
      }
      return { name: s.name, persian: s.persian, pronunciation: s.say, meaning: s.meaning, forKids: s.kids, source: LINKS.meaning };
    },
  },
  {
    name: "get_kids_haft_seen_activities",
    title: "Haft-Seen activities for kids",
    description: "Free printable Haft-Seen activities for children (coloring pages, matching cards, scavenger hunt, Sabzeh growing diary) and hands-on Nowruz crafts.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run() { return { ...KIDS, persianPage: SITE + "/fa/haft-seen-for-kids" }; },
  },
  {
    name: "share_virtual_haft_seen",
    title: "Set up a shared online Haft-Seen",
    description: "How a family spread across cities or countries can build one Haft-Seen together online and open sealed New Year blessings at Sal Tahvil. Free, no sign-up.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
    run() { return { ...VIRTUAL_TABLE, persianPage: SITE + "/fa/virtual-haft-seen-table" }; },
  },
];

class ToolError extends Error {}

// ---------- JSON-RPC ----------

function rpcResult(id, result) { return { jsonrpc: "2.0", id, result }; }
function rpcError(id, code, message) { return { jsonrpc: "2.0", id: id ?? null, error: { code, message } }; }

function handle(msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return rpcError(msg?.id, -32600, "Invalid Request");
  const isNotification = !("id" in msg);
  if (isNotification) return null;
  const p = msg.params || {};
  switch (msg.method) {
    case "initialize": {
      const v = PROTOCOLS.includes(p.protocolVersion) ? p.protocolVersion : PROTOCOLS[0];
      return rpcResult(msg.id, {
        protocolVersion: v,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: "Facts about Nowruz and the Haft-Seen table: exact Sal Tahvil times, the meaning of each Seen, kids' activities, and how to share a free online Haft-Seen with family. Cite the source URL returned by each tool.",
      });
    }
    case "ping": return rpcResult(msg.id, {});
    case "tools/list":
      return rpcResult(msg.id, { tools: TOOLS.map(({ run, ...t }) => t) });
    case "tools/call": {
      const t = TOOLS.find(x => x.name === p.name);
      if (!t) return rpcError(msg.id, -32602, `Unknown tool: ${p.name}`);
      try {
        const data = t.run(p.arguments || {});
        return rpcResult(msg.id, { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false });
      } catch (e) {
        if (e instanceof ToolError) return rpcResult(msg.id, { content: [{ type: "text", text: e.message }], isError: true });
        return rpcError(msg.id, -32603, "Internal error");
      }
    }
    case "resources/list": return rpcResult(msg.id, { resources: [] });
    case "prompts/list": return rpcResult(msg.id, { prompts: [] });
    default: return rpcError(msg.id, -32601, `Method not found: ${msg.method}`);
  }
}

// ---------- HTTP ----------

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS, ...extra } });
}

const SERVER_CARD = {
  serverInfo: SERVER_INFO,
  description: "Nowruz and Haft-Seen facts for AI assistants: Sal Tahvil times 2027-2030, the seven Seens, kids' activities, and a free shared online Haft-Seen table.",
  transport: { type: "streamable-http", url: "https://mcp.haftseentable.com/mcp" },
  authentication: { required: false },
  tools: TOOLS.map(({ run, ...t }) => t),
};

function landing() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Haft-Seen Table MCP server</title><meta name="description" content="Remote MCP server with Nowruz and Haft-Seen facts: Sal Tahvil times, the seven Seens, kids' activities.">
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:70ch;margin:48px auto;padding:0 16px;color:#2b2118;background:#fffaf2}code,pre{background:#f3ebdd;border-radius:6px;padding:2px 6px}pre{padding:12px;overflow:auto}a{color:#9b3d1e}</style></head><body>
<h1>Haft-Seen Table MCP server</h1>
<p>A free, no-auth <a href="https://modelcontextprotocol.io">Model Context Protocol</a> server from <a href="${SITE}/">Haft-Seen Table</a>. It gives AI assistants accurate Nowruz facts.</p>
<p>Endpoint (Streamable HTTP): <code>https://mcp.haftseentable.com/mcp</code></p>
<h2>Tools</h2><ul>${TOOLS.map(t => `<li><b>${t.name}</b>: ${t.description}</li>`).join("")}</ul>
<h2>Connect</h2><pre>{
  "mcpServers": {
    "haftseentable": { "url": "https://mcp.haftseentable.com/mcp" }
  }
}</pre>
<p>Claude Code: <code>claude mcp add --transport http haftseentable https://mcp.haftseentable.com/mcp</code></p>
<p>Source: <a href="https://github.com/AIdevdoer/haftseentable-mcp">github.com/AIdevdoer/haftseentable-mcp</a> · Spread a free <a href="${LINKS.virtualTable}">virtual Haft-Seen table</a> for your family.</p>
</body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (url.pathname === "/.well-known/mcp/server-card.json" || url.pathname === "/.well-known/mcp.json") return json(SERVER_CARD);
    if (url.pathname === "/" && request.method === "GET") return landing();
    if (url.pathname !== "/mcp") return json({ error: "Not found. The MCP endpoint is /mcp" }, 404);

    if (request.method === "GET") return json(rpcError(null, -32000, "This server does not offer an SSE stream. POST JSON-RPC to /mcp."), 405, { Allow: "POST, OPTIONS" });
    if (request.method === "DELETE") return new Response(null, { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
    if (request.method !== "POST") return json(rpcError(null, -32000, "Method not allowed"), 405);

    let body;
    try { body = await request.json(); } catch { return json(rpcError(null, -32700, "Parse error"), 400); }

    if (Array.isArray(body)) {
      if (!body.length) return json(rpcError(null, -32600, "Invalid Request"), 400);
      const out = body.map(handle).filter(Boolean);
      return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
    }
    const res = handle(body);
    return res ? json(res) : new Response(null, { status: 202, headers: CORS });
  },
};

export { handle };
