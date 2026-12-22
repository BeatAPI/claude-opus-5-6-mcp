---
name: claude-opus-5-6-mcp
description: LIVE Claude Opus 5.6 & Sonnet 5.6 MCP server skill via BeatAPI — configure @beatapi/claude-opus-5-6-mcp in Claude Code, Cursor, or Windsurf for claude-opus-5-6 ($1.40/$7.00, 1M context, 65% off) and claude-sonnet-5-6 ($0.70/$3.50, 65% off).
---

# Claude Opus 5.6 & Sonnet 5.6 MCP Server Skill (BeatAPI)

Use this skill when connecting an MCP-compatible agent client (**Claude Code**, **Cursor**, **Windsurf**, **Claude Desktop**) to BeatAPI (`https://direct.beatapi.io`, fallback `https://api.beatapi.io`) for **LIVE `claude-opus-5-6`** and **`claude-sonnet-5-6`** at **65% off** Anthropic official pricing.

## Live Facts & Pricing (2026-12-22)
- **`claude-opus-5-6`** (default, 1M context): `$1.40` Input / `$0.07` Cached / `$1.75` Cache Write 5m / `$2.80` Cache Write 1h / `$7.00` Output per 1M tokens.
- **`claude-sonnet-5-6`**: `$0.70` Input / `$0.07` Cached / `$0.875` Cache Write 5m / `$1.40` Cache Write 1h / `$3.50` Output per 1M tokens.
- Official MCP Registry ID: `io.github.BeatAPI/claude-opus-5-6-mcp`
- API Page & Keys: https://beatapi.io/claude-opus-5-6-api
- Claude Messages Docs: https://docs.beatapi.io/api-reference/text-api/claude-messages

## Quick MCP Configuration
```json
{
  "mcpServers": {
    "claude-opus-5-6": {
      "command": "npx",
      "args": ["-y", "@beatapi/claude-opus-5-6-mcp"],
      "env": {
        "BEATAPI_API_KEY": "your-beatapi-key",
        "BEATAPI_BASE_URL": "https://direct.beatapi.io",
        "CLAUDE_MODEL": "claude-opus-5-6"
      }
    }
  }
}
```

## Available MCP Tools
- **Live Model Probe (`claude_opus_5_6_probe_models`)**: Queries `GET https://direct.beatapi.io/v1/models` with zero paid tokens to list live Claude 5.6 model IDs.
- **Live Messages API Call (`claude_opus_5_6_message`)**: Sends Anthropic-compatible `/v1/messages` requests with ephemeral Prompt Caching enabled (`claude-opus-5-6` default; supports `claude-sonnet-5-6`, `claude-opus-5-5`, `claude-sonnet-5-5`).
- **Prompt Caching Cost Estimator (`claude_opus_5_6_cost_estimate`)**: Calculates offline token savings for Opus 5.6 and Sonnet 5.6 (`$0.07/1M` cached read, 65% off official).
- **Client Config Generator (`claude_opus_5_6_client_config`)**: Outputs ready-to-paste configs for Claude Code, Cursor, and Windsurf.
