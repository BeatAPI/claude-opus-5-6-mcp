#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { SNAPSHOT, estimateCost } from './pricing.js';

const DEFAULT_MODEL = process.env.CLAUDE_MODEL || SNAPSHOT.default_live_model;
const BASE_URL = (process.env.BEATAPI_BASE_URL || SNAPSHOT.base_url).replace(/\/$/, '');

const server = new McpServer({ name: 'claude-opus-5-6-mcp', version: '0.2.0' });
const nonNegInt = z.number().int().nonnegative();

function ok(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

server.registerTool(
  'claude_opus_5_6_probe_models',
  {
    description: 'Zero-cost live check against BeatAPI GET /v1/models to list live Claude 5.6 (claude-opus-5-6, claude-sonnet-5-6) and compatible Claude model IDs.',
    inputSchema: {},
  },
  async () => {
    const key = (process.env.BEATAPI_API_KEY || '').trim();
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (key) headers.Authorization = `Bearer ${key}`;
    const res = await fetch(`${BASE_URL}/v1/models`, { headers, signal: AbortSignal.timeout(30000), redirect: 'error' });
    if (!res.ok) throw new Error(`BeatAPI /v1/models returned HTTP ${res.status}`);
    const data = (await res.json()) as { data?: Array<{ id?: string }> };
    const ids = (data.data || []).map((m) => m.id || '').filter(Boolean).sort();
    const claudeIds = ids.filter((id) => /claude|opus/i.test(id));
    const opus56 = claudeIds.filter((id) => /5[-.]6/.test(id));
    return ok({
      endpoint: `${BASE_URL}/v1/models`,
      as_of_snapshot: SNAPSHOT.as_of,
      opus_5_6_detected: opus56.length > 0,
      opus_5_6_models: opus56,
      active_default_model: DEFAULT_MODEL,
      live_claude_models: claudeIds,
    });
  },
);

server.registerTool(
  'claude_opus_5_6_message',
  {
    description: 'Send one paid Anthropic Messages API request via BeatAPI (https://direct.beatapi.io/v1/messages). Defaults to LIVE claude-opus-5-6 (1M context, 65% off); also supports claude-sonnet-5-6, claude-opus-5-5, and claude-sonnet-5-5.',
    inputSchema: {
      prompt: z.string().trim().min(1),
      system: z.string().optional(),
      enable_prompt_cache: z.boolean().default(true),
      model: z.string().trim().min(1).optional(),
      max_tokens: nonNegInt.min(1).max(128000).default(1024),
    },
  },
  async ({ prompt, system, enable_prompt_cache, model, max_tokens }) => {
    const key = (process.env.BEATAPI_API_KEY || '').trim();
    if (!key) throw new Error('Set BEATAPI_API_KEY for paid /v1/messages calls.');
    const chosenModel = model || DEFAULT_MODEL;
    const body: Record<string, unknown> = {
      model: chosenModel,
      max_tokens,
      messages: [{ role: 'user', content: prompt }],
    };
    if (system) {
      const block: Record<string, unknown> = { type: 'text', text: system };
      if (enable_prompt_cache) block.cache_control = { type: 'ephemeral' };
      body.system = [block];
    }
    const res = await fetch(`${BASE_URL}/v1/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
        'x-api-key': key,
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120000),
      redirect: 'error',
    });
    if (!res.ok) throw new Error(`BeatAPI /v1/messages returned HTTP ${res.status}. Verify key, balance, and model ID.`);
    return ok(await res.json());
  },
);

server.registerTool(
  'claude_opus_5_6_cost_estimate',
  {
    description: 'Offline cost estimator comparing BeatAPI LIVE claude-opus-5-6 ($1.40 / $0.07 cached / $7.00) and claude-sonnet-5-6 ($0.70 / $0.07 cached / $3.50) vs Anthropic official 65%-higher list rates.',
    inputSchema: {
      model: z.string().trim().min(1).default('claude-opus-5-6'),
      input_tokens: nonNegInt.default(15000),
      cached_read_tokens: nonNegInt.default(100000),
      cache_write_5m_tokens: nonNegInt.default(0),
      cache_write_1h_tokens: nonNegInt.default(0),
      output_tokens: nonNegInt.default(6000),
      turns: nonNegInt.min(1).max(500).default(8),
    },
  },
  async ({ model, input_tokens, cached_read_tokens, cache_write_5m_tokens, cache_write_1h_tokens, output_tokens, turns }) =>
    ok({
      ...SNAPSHOT,
      active_default_model: DEFAULT_MODEL,
      estimate: estimateCost(
        input_tokens,
        cached_read_tokens,
        output_tokens,
        turns,
        model,
        cache_write_5m_tokens,
        cache_write_1h_tokens,
      ),
    }),
);

const CONFIG_MAP = {
  claude_code: 'claude-code.sh',
  cursor: 'cursor.json',
  windsurf: 'windsurf.json',
} as const;

server.registerTool(
  'claude_opus_5_6_client_config',
  {
    description: 'Offline lookup returning Claude Code, Cursor, or Windsurf MCP setup snippets for LIVE claude-opus-5-6 & claude-sonnet-5-6 on BeatAPI.',
    inputSchema: {
      client: z.enum(['claude_code', 'cursor', 'windsurf']).default('claude_code'),
    },
  },
  async ({ client }) => {
    const snippet = await readFile(new URL(`../configs/${CONFIG_MAP[client]}`, import.meta.url), 'utf8');
    return ok({
      client,
      default_live_model: DEFAULT_MODEL,
      base_url: BASE_URL,
      fallback_base_url: SNAPSHOT.fallback_base_url,
      snippet,
      docs_url: SNAPSHOT.docs_url,
      pricing_url: 'https://beatapi.io/pricing',
    });
  },
);

await server.connect(new StdioServerTransport());
