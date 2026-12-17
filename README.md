<a href="https://beatapi.io/claude-opus-5-6-api?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp"><img src="./assets/readme-hero.webp" width="100%" alt="Claude Opus 5.6 API MCP server on BeatAPI"></a>

[Claude Opus 5.6 API](https://beatapi.io/claude-opus-5-6-api?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Live Opus 5.6 Gallery](https://beatapi.io/claude-opus-5-6-prompts?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Live Opus 5.5 API (65% Off)](https://beatapi.io/claude-opus-5-5-api?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Opus 5.6 Video Gallery](https://github.com/BeatAPI/awesome-opus-5-6-videos) · [API Starter](https://github.com/BeatAPI/claude-opus-5-6-api) · [MCP Server](https://github.com/BeatAPI/claude-opus-5-6-mcp) · [n8n Workflows](https://github.com/BeatAPI/n8n-nodes-claude-opus-5-6) · [YouTube Walkthrough](https://www.youtube.com/watch?v=UwExuYZVuOM) · [Podcast EP08](https://open.spotify.com/episode/1OjXVWVs8wOvpNYVQay7Dy) · [GitBook Guide](https://wmhub.gitbook.io/beatapi/model-guides/claude-opus-5-6-api-preview-guide)

# Claude Opus 5.6 API MCP Server (`@beatapi/claude-opus-5-6-mcp`)

Lightweight stdio MCP server (`io.github.BeatAPI/claude-opus-5-6-mcp`) for **Claude Code, Cursor, and Windsurf**. Defaults to live **`claude-opus-5-5`** on BeatAPI (65% off official list, `$0.07/1M` cached reads) and switches to Claude Opus 5.6 via one environment variable (`CLAUDE_MODEL`) on Day 1.

> **Status Check (2026-12-16):** Anthropic has **not** announced Claude Opus 5.6 yet (no official model ID or official pricing). Use `claude_opus_5_6_probe_models` to monitor live `GET /v1/models` availability at zero token cost.

## Video Walkthrough: Claude Opus 5.6 API: Release Date, Pricing & Live 5.5 Test

<p><a href="https://www.youtube.com/watch?v=UwExuYZVuOM"><img src="https://i.ytimg.com/vi/UwExuYZVuOM/maxresdefault.jpg" width="640" alt="Claude Opus 5.6 API: Release Date, Pricing & Live 5.5 Test"></a></p>

- **00:00** Claude Opus 5.6 API release date & access status
- **00:40** Opus 5.6 API stealth rumors vs verifiable proof
- **01:15** Claude Opus 5.5 API live test: single-file HTML loop
- **02:05** Fixing the loop seam without breaking the scene
- **03:00** Opus 5.6 API pricing, prompt caching & Day-1 switch

Also available as [Spotify Podcast EP08](https://open.spotify.com/episode/1OjXVWVs8wOvpNYVQay7Dy) and the [BeatAPI GitBook Preview Guide](https://wmhub.gitbook.io/beatapi/model-guides/claude-opus-5-6-api-preview-guide).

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
        "CLAUDE_MODEL": "claude-opus-5-5"
      }
    }
  }
}
```

Or register directly in Claude Code:

```sh
claude mcp add claude-opus-5-6 \
  -e BEATAPI_API_KEY=sk-your-beatapi-key \
  -e CLAUDE_MODEL=claude-opus-5-5 \
  -- npx -y @beatapi/claude-opus-5-6-mcp
```

## Available MCP Tools

| Tool | Cost | Purpose |
| --- | --- | --- |
| `claude_opus_5_6_probe_models` | Free (`GET /v1/models`) | Lists live Claude Opus IDs on BeatAPI and flags if an official Opus 5.6 ID appears |
| `claude_opus_5_6_message` | Paid (`POST /v1/messages`) | Calls live `claude-opus-5-5` (or `CLAUDE_MODEL`) with optional ephemeral Prompt Caching |
| `claude_opus_5_6_cost_estimate` | Offline / Free | Calculates BeatAPI (`$1.40 / $0.07 cached / $7.00`) vs. Anthropic official list (`$4.00 / $20.00`) |
| `claude_opus_5_6_client_config` | Offline / Free | Returns ready-to-paste Day-1 switch snippets for `claude_code`, `cursor`, or `windsurf` |

## Build from Source or Docker

```sh
npm ci && npm run build && npm test
node dist/index.js
```

```sh
docker build -t claude-opus-5-6-mcp .
docker run -i --rm -e BEATAPI_API_KEY -e CLAUDE_MODEL=claude-opus-5-5 claude-opus-5-6-mcp
```

## Try on Glama

[![Glama MCP Server](https://glama.ai/mcp/servers/@BeatAPI/claude-opus-5-6-mcp/badge)](https://glama.ai/mcp/servers/BeatAPI/claude-opus-5-6-mcp)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-beatapi-claude-opus-5-6-mcp-c207de1a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-beatapi-claude-opus-5-6-mcp-c207de1a)

View the [Claude Opus 5.6 API MCP Server listing on Glama](https://glama.ai/mcp/servers/BeatAPI/claude-opus-5-6-mcp) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## Live Rate Card (Checked 2026-12-16)

| Model ID | Anthropic Official (per 1M) | BeatAPI Live (per 1M) | Savings |
| --- | --- | --- | --- |
| `claude-opus-5-5` | Input `$4.00` / Output `$20.00` | **Input `$1.40` / Cached `$0.07` / Output `$7.00`** | **65% off** |
| `claude-fable-5-2` | — | Input `$2.80` / Output `$14.00` | — |
| Claude Opus 5.6 | Unannounced | Unannounced (Day-1 swap via `CLAUDE_MODEL`) | TBD |

[Claude Opus 5.6 Prompt Gallery](https://beatapi.io/claude-opus-5-6-prompts?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Claude Opus 5.5 API (65% Off)](https://beatapi.io/claude-opus-5-5-api?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Pure-Code Video Guide](https://beatapi.io/blog/how-to-make-videos-with-claude-opus-5-5?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [Live Pricing](https://beatapi.io/pricing?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp) · [API Documentation](https://docs.beatapi.io?utm_source=github&utm_medium=readme&utm_campaign=claude-opus-5-6-mcp)
