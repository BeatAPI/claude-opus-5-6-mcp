---
name: claude-opus-5-6-mcp
description: Claude Opus 5.6 API MCP server skill via BeatAPI — configure @beatapi/claude-opus-5-6-mcp in Claude Code, Cursor, or Windsurf to probe GET /v1/models for Opus 5.6, call live claude-opus-5-5 (65% off), and estimate $0.07/1M Prompt Caching cost.
---

# Claude Opus 5.6 API MCP Server Skill (BeatAPI)

Use this skill when connecting an MCP-compatible agent client (**Claude Code**, **Cursor**, **Windsurf**, **Claude Desktop**) to BeatAPI for **Claude Opus 5.6 API** Day-1 readiness and live `claude-opus-5-5` (65% off standard pricing) execution.

## Truthfulness Boundary
- Live model today: `claude-opus-5-5` (`$1.40` input / `$0.07` cached read / `$7.00` output per 1M tokens on BeatAPI).
- Official MCP Registry ID: `io.github.BeatAPI/claude-opus-5-6-mcp`
- Homepage & API keys: https://beatapi.io/claude-opus-5-5-api

## Quick MCP Configuration
```json
{
  "mcpServers": {
    "claude-opus-5-6": {
      "command": "npx",
      "args": ["-y", "@beatapi/claude-opus-5-6-mcp"],
      "env": {
        "BEATAPI_API_KEY": "your-beatapi-key",
        "CLAUDE_MODEL": "claude-opus-5-5"
      }
    }
  }
}
```

## Available MCP Tools
- **Day-1 Launch Probe**: Queries `GET https://api.beatapi.io/v1/models` with zero paid tokens to detect official Opus 5.6 model IDs.
- **Live Messages API Call**: Sends Anthropic-compatible `/v1/messages` requests with ephemeral Prompt Caching enabled.
- **Prompt Caching Cost Estimator**: Calculates offline token savings (`$0.07/1M` cached read vs `$0.40/1M` official).
- **Client Config Generator**: Outputs ready-to-paste configs for Claude Code, Cursor, and Windsurf.
