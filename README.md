<a href="https://beatapi.io/claude-opus-5-6-api?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp"><img src="./assets/readme-hero.webp" width="100%" alt="Claude Opus 5.6 API MCP server on BeatAPI"></a>

[Claude Opus 5.6 API (LIVE · 65% Off)](https://beatapi.io/claude-opus-5-6-api?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Live Opus 5.6 Gallery](https://beatapi.io/claude-opus-5-6-prompts?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Claude Sonnet 5.6 API (LIVE · 65% Off)](https://beatapi.io/claude-sonnet-5-6-api?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Claude Messages API Docs](https://beatapi.io/docs/api-reference/text-api/claude-messages?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Opus 5.6 Video Gallery](https://github.com/BeatAPI/awesome-opus-5-6-videos) · [API Starter](https://github.com/BeatAPI/claude-opus-5-6-api) · [MCP Server](https://github.com/BeatAPI/claude-opus-5-6-mcp) · [n8n Workflows](https://github.com/BeatAPI/n8n-nodes-claude-opus-5-6) · [YouTube Walkthrough](https://www.youtube.com/watch?v=UwExuYZVuOM) · [Podcast EP08](https://open.spotify.com/episode/1OjXVWVs8wOvpNYVQay7Dy) · [GitBook Guide](https://beatapi.gitbook.io/beatapi/model-guides/claude-opus-5-6-api-preview-guide)

# Claude Opus 5.6 & Sonnet 5.6 API MCP Server (`@beatapi/claude-opus-5-6-mcp`)

Lightweight stdio MCP server (`io.github.BeatAPI/claude-opus-5-6-mcp`) for **Claude Code, Cursor, and Windsurf**. Defaults to **LIVE `claude-opus-5-6`** (`$1.40/$7.00` per 1M tokens, 1M context, `$0.07/1M` cached reads — **65% off** official rates) and supports **LIVE `claude-sonnet-5-6`** (`$0.70/$3.50`, 65% off) via `CLAUDE_MODEL` on BeatAPI (`https://direct.beatapi.io`, fallback `https://api.beatapi.io`).

> **LIVE Status (2026-12-22):** Both **`claude-opus-5-6`** and **`claude-sonnet-5-6`** are officially live on BeatAPI via the Anthropic Messages endpoint ([Claude Messages API Docs](https://beatapi.io/docs/api-reference/text-api/claude-messages?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp)). Legacy `claude-opus-5-5` and `claude-sonnet-5-5` remain live in parallel at identical rates.

## Video Walkthrough: Claude Opus 5.6 API, Pricing & Pure-Code Video Loop

<p><a href="https://www.youtube.com/watch?v=UwExuYZVuOM"><img src="https://i.ytimg.com/vi/UwExuYZVuOM/maxresdefault.jpg" width="640" alt="Claude Opus 5.6 API Walkthrough"></a></p>

- **00:00** Claude Opus 5.6 API overview & access path
- **00:40** Pure-code video & WebGPU benchmark breakdown
- **01:15** Live API test: single-file HTML loop
- **02:05** Fixing the loop seam without breaking the scene
- **03:00** Prompt Caching math (`$0.07/1M` cached reads) & model switch

Also available as [Spotify Podcast EP08](https://open.spotify.com/episode/1OjXVWVs8wOvpNYVQay7Dy) and the [BeatAPI GitBook Guide](https://beatapi.gitbook.io/beatapi/model-guides/claude-opus-5-6-api-preview-guide).

## Quick Start via `npx`

Add to Claude Code, Cursor, or Windsurf MCP settings:

```json
{
  "mcpServers": {
    "claude-opus-5-6": {
      "command": "npx",
      "args": ["-y", "@beatapi/claude-opus-5-6-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key",
        "BEATAPI_BASE_URL": "https://direct.beatapi.io",
        "CLAUDE_MODEL": "claude-opus-5-6"
      }
    }
  }
}
```

Or register directly in Claude Code:

```sh
claude mcp add claude-opus-5-6 \
  -e BEATAPI_API_KEY=sk-your-beatapi-key \
  -e BEATAPI_BASE_URL=https://direct.beatapi.io \
  -e CLAUDE_MODEL=claude-opus-5-6 \
  -- npx -y @beatapi/claude-opus-5-6-mcp
```

## Available MCP Tools

| Tool | Cost | Purpose |
| --- | --- | --- |
| `claude_opus_5_6_probe_models` | Free (`GET /v1/models`) | Lists live Claude 5.6 (`claude-opus-5-6`, `claude-sonnet-5-6`) and compatible Claude IDs on BeatAPI |
| `claude_opus_5_6_message` | Paid (`POST /v1/messages`) | Calls LIVE `claude-opus-5-6` (or `claude-sonnet-5-6` / `CLAUDE_MODEL`) with optional ephemeral Prompt Caching |
| `claude_opus_5_6_cost_estimate` | Offline / Free | Calculates BeatAPI LIVE 65% off rates (Opus 5.6 & Sonnet 5.6, incl. cache write 5m/1h) vs. Anthropic official rates |
| `claude_opus_5_6_client_config` | Offline / Free | Returns ready-to-paste LIVE MCP snippets for `claude_code`, `cursor`, or `windsurf` |

## Build from Source or Docker

```sh
npm ci && npm run build && npm test
node dist/index.js
```

```sh
docker build -t claude-opus-5-6-mcp .
docker run -i --rm -e BEATAPI_API_KEY -e CLAUDE_MODEL=claude-opus-5-6 claude-opus-5-6-mcp
```

## Try on Glama

[![Glama MCP Server](https://glama.ai/mcp/servers/BeatAPI/claude-opus-5-6-mcp/badge)](https://glama.ai/mcp/servers/BeatAPI/claude-opus-5-6-mcp)

View the [Claude Opus 5.6 API MCP Server listing on Glama](https://glama.ai/mcp/servers/BeatAPI/claude-opus-5-6-mcp) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## LIVE Rate Card (Verified 2026-12-22 · USD / 1M Tokens)

| Model ID | Input | Cached Input | Cache Write (5m) | Cache Write (1h) | Output | vs. Official |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| **`claude-opus-5-6`** | **`$1.40`** | **`$0.07`** | **`$1.75`** | **`$2.80`** | **`$7.00`** | **65% OFF** (`$4.00 / $20.00`) |
| **`claude-sonnet-5-6`** | **`$0.70`** | **`$0.07`** | **`$0.875`** | **`$1.40`** | **`$3.50`** | **65% OFF** (`$2.00 / $10.00`) |

*(Legacy `claude-opus-5-5` and `claude-sonnet-5-5` remain live in parallel at identical rates.)*

[Claude Opus 5.6 API (65% Off)](https://beatapi.io/claude-opus-5-6-api?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Claude Sonnet 5.6 API (65% Off)](https://beatapi.io/claude-sonnet-5-6-api?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Claude Opus 5.6 Prompt Gallery](https://beatapi.io/claude-opus-5-6-prompts?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Claude Messages API Docs](https://beatapi.io/docs/api-reference/text-api/claude-messages?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Live Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp) · [Pure-Code Video Guide](https://beatapi.io/blog/how-to-make-videos-with-claude-opus-5-5?utm_source=github&utm_medium=referral&utm_campaign=claude-opus-5-6-mcp)
