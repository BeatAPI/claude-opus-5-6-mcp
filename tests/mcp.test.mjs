import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

test('server.json version is 0.2.0 and description is <= 100 chars', async () => {
  const serverJson = JSON.parse(await readFile(new URL('../server.json', import.meta.url), 'utf8'));
  assert.equal(serverJson.version, '0.2.0');
  assert.equal(serverJson.packages[0].version, '0.2.0');
  assert.ok(serverJson.description.length <= 100, `server.json description too long: ${serverJson.description.length}`);
  assert.equal(serverJson.websiteUrl, 'https://beatapi.io/claude-opus-5-6-api');
});

test('MCP stdio server lists 4 tools and runs LIVE Opus 5.6 & Sonnet 5.6 cost & config tools', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['dist/index.js'],
  });
  const client = new Client({ name: 'test-client', version: '0.2.0' });
  await client.connect(transport);
  try {
    const { tools } = await client.listTools();
    const names = tools.map((t) => t.name).sort();
    assert.deepEqual(names, [
      'claude_opus_5_6_client_config',
      'claude_opus_5_6_cost_estimate',
      'claude_opus_5_6_message',
      'claude_opus_5_6_probe_models',
    ]);

    const opusCostRes = await client.callTool({
      name: 'claude_opus_5_6_cost_estimate',
      arguments: { input_tokens: 15000, cached_read_tokens: 100000, output_tokens: 6000, turns: 8 },
    });
    const opusParsed = JSON.parse(opusCostRes.content[0].text);
    assert.equal(opusParsed.default_live_model, 'claude-opus-5-6');
    assert.equal(opusParsed.official_opus_5_6_status, 'live-on-beatapi');
    assert.equal(opusParsed.estimate.model, 'claude-opus-5-6');
    assert.equal(opusParsed.estimate.total_beatapi_usd, 0.56);
    assert.equal(opusParsed.estimate.total_anthropic_official_usd, 1.76);

    const sonnetCostRes = await client.callTool({
      name: 'claude_opus_5_6_cost_estimate',
      arguments: { model: 'claude-sonnet-5-6', input_tokens: 15000, cached_read_tokens: 100000, output_tokens: 6000, turns: 8 },
    });
    const sonnetParsed = JSON.parse(sonnetCostRes.content[0].text);
    assert.equal(sonnetParsed.estimate.model, 'claude-sonnet-5-6');
    assert.equal(sonnetParsed.estimate.total_beatapi_usd, 0.308);
    assert.equal(sonnetParsed.estimate.total_anthropic_official_usd, 0.88);

    const cfgRes = await client.callTool({
      name: 'claude_opus_5_6_client_config',
      arguments: { client: 'cursor' },
    });
    const cfg = JSON.parse(cfgRes.content[0].text);
    assert.equal(cfg.default_live_model, 'claude-opus-5-6');
    assert.equal(cfg.base_url, 'https://direct.beatapi.io');
    assert.equal(cfg.docs_url, 'https://docs.beatapi.io/api-reference/text-api/claude-messages');
    assert.ok(cfg.snippet.includes('@beatapi/claude-opus-5-6-mcp'));
    assert.ok(cfg.snippet.includes('claude-opus-5-6'));
  } finally {
    await client.close();
  }
});
