# Haft-Seen Table MCP server

[![Haft-Seen Table MCP server](https://glama.ai/mcp/servers/AIdevdoer/haftseentable-mcp/badges/score.svg)](https://glama.ai/mcp/servers/AIdevdoer/haftseentable-mcp)

A free, remote [Model Context Protocol](https://modelcontextprotocol.io) server that gives AI assistants accurate facts about **Nowruz** (Persian New Year) and the **Haft-Seen** table. No API key, no sign-up.

- **Endpoint (Streamable HTTP):** `https://mcp.haftseentable.com/mcp`
- **Website:** [haftseentable.com](https://haftseentable.com): a free [virtual Haft-Seen table](https://haftseentable.com/virtual-haft-seen-table) that families in different cities share online, opening sealed blessings together at Sal Tahvil.

## Try it on Glama

This server is listed on Glama: [glama.ai/mcp/servers/AIdevdoer/haftseentable-mcp](https://glama.ai/mcp/servers/AIdevdoer/haftseentable-mcp). There you can:

- browse the server's tools and check its quality score
- test the server online with the [MCP Inspector](https://glama.ai/mcp/inspector) before installing anything

## Tools

| Tool | What it returns |
|---|---|
| `get_sal_tahvil` | Exact Sal Tahvil (March equinox) moment for 2027-2030 in UTC, Tehran time and any IANA time zone, with a live countdown |
| `list_haft_seen_items` | The seven Seens (Sabzeh, Samanu, Senjed, Seer, Seeb, Somagh, Serkeh) with Persian spelling, pronunciation and meaning; optional kid-friendly meanings and companion objects |
| `get_haft_seen_item` | One item by English name, common spelling (sumac, garlic, samanoo) or Persian (سبزه) |
| `get_kids_haft_seen_activities` | Free printable [Haft-Seen activities for kids](https://haftseentable.com/haft-seen-for-kids): coloring pages, matching cards, scavenger hunt, Sabzeh growing diary |
| `share_virtual_haft_seen` | Steps for a family to build one Haft-Seen together online |

All tools are read-only and return a `source` link to the matching page on haftseentable.com.

## Connect

**Claude Code**

```bash
claude mcp add --transport http haftseentable https://mcp.haftseentable.com/mcp
```

**Claude Desktop / Cursor / Windsurf / any client that supports remote servers**

```json
{
  "mcpServers": {
    "haftseentable": { "url": "https://mcp.haftseentable.com/mcp" }
  }
}
```

**Clients that only support stdio** can bridge with [mcp-remote](https://www.npmjs.com/package/mcp-remote):

```json
{
  "mcpServers": {
    "haftseentable": { "command": "npx", "args": ["-y", "mcp-remote", "https://mcp.haftseentable.com/mcp"] }
  }
}
```

## Example prompts

- "When exactly is Nowruz 2027 in Los Angeles, and how long until then?"
- "Explain the seven Haft-Seen items to a 6-year-old."
- "My family is in Toronto, Tehran and Sydney. How can we share one Haft-Seen this year?"

## Self-hosting

It is a single-file Cloudflare Worker with no dependencies:

```bash
npx wrangler deploy
```

### Run locally over stdio

The same tools also run as a local stdio server (Node 18+, no dependencies):

```bash
node src/stdio.js
```

```json
{ "mcpServers": { "haftseentable": { "command": "node", "args": ["/path/to/haftseentable-mcp/src/stdio.js"] } } }
```

## License

MIT
