import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

test('server.json and package.json version is 0.2.0 and descriptions are <= 100 chars', async () => {
  const serverJson = JSON.parse(await readFile(new URL('../server.json', import.meta.url), 'utf8'));
  const pkgJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(serverJson.version, '0.2.0');
  assert.equal(serverJson.packages[0].version, '0.2.0');
  assert.equal(pkgJson.version, '0.2.0');
  assert.ok(serverJson.description.length <= 100, `server.json description too long: ${serverJson.description.length}`);
  assert.ok(pkgJson.description.length <= 100, `package.json description too long: ${pkgJson.description.length}`);
  assert.equal(serverJson.websiteUrl, 'https://beatapi.io/claude-opus-5-6-api');
});

test('MCP stdio server lists 4 tools with accurate discount wording and runs LIVE cost, config & 4-case probe tests', async () => {
  let mockModelIds = [];
  const mockServer = http.createServer((req, res) => {
    if (req.url === '/v1/models') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ data: mockModelIds.map((id) => ({ id })) }));
      return;
    }
    res.writeHead(404);
    res.end();
  });
  await new Promise((resolve) => mockServer.listen(0, '127.0.0.1', resolve));
  const { port } = mockServer.address();

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['dist/index.js'],
    env: { ...process.env, BEATAPI_BASE_URL: `http://127.0.0.1:${port}` },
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

    const costTool = tools.find((t) => t.name === 'claude_opus_5_6_cost_estimate');
    assert.ok(costTool.description.includes('BeatAPI input and output rates are 65% below Anthropic list prices.'));
    assert.equal(costTool.description.includes('65%-higher'), false);

    // 4 regression cases for claude_opus_5_6_probe_models via real stdio MCP call
    const probeCases = [
      {
        name: 'only_opus',
        ids: ['claude-opus-5-6', 'claude-opus-5-5'],
        opus: true,
        sonnet: false,
        opusModels: ['claude-opus-5-6'],
        sonnetModels: [],
        recommended: 'claude-opus-5-6',
      },
      {
        name: 'only_sonnet',
        ids: ['claude-sonnet-5-6', 'claude-opus-5-5'],
        opus: false,
        sonnet: true,
        opusModels: [],
        sonnetModels: ['claude-sonnet-5-6'],
        recommended: 'claude-sonnet-5-6',
      },
      {
        name: 'both',
        ids: ['claude-sonnet-5-6', 'claude-opus-5-6', 'claude-opus-5-5'],
        opus: true,
        sonnet: true,
        opusModels: ['claude-opus-5-6'],
        sonnetModels: ['claude-sonnet-5-6'],
        recommended: 'claude-opus-5-6',
      },
      {
        name: 'neither',
        ids: ['claude-opus-5-5', 'claude-sonnet-5-5'],
        opus: false,
        sonnet: false,
        opusModels: [],
        sonnetModels: [],
        recommended: null,
      },
      {
        name: 'empty',
        ids: [],
        opus: false,
        sonnet: false,
        opusModels: [],
        sonnetModels: [],
        recommended: null,
      },
    ];

    for (const tc of probeCases) {
      mockModelIds = tc.ids;
      const probeRes = await client.callTool({ name: 'claude_opus_5_6_probe_models', arguments: {} });
      const parsed = JSON.parse(probeRes.content[0].text);
      assert.equal(parsed.opus_5_6_detected, tc.opus, `${tc.name} opus_5_6_detected`);
      assert.equal(parsed.sonnet_5_6_detected, tc.sonnet, `${tc.name} sonnet_5_6_detected`);
      assert.deepEqual(parsed.opus_5_6_models, tc.opusModels, `${tc.name} opus_5_6_models`);
      assert.deepEqual(parsed.sonnet_5_6_models, tc.sonnetModels, `${tc.name} sonnet_5_6_models`);
      assert.equal(parsed.recommended_model, tc.recommended, `${tc.name} recommended_model`);
      assert.equal(parsed.default_model, 'claude-opus-5-6', `${tc.name} default_model`);
    }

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
    assert.equal(cfg.docs_url, 'https://docs.beatapi.io/api-reference/text-api/claude-messages');
    assert.ok(cfg.snippet.includes('@beatapi/claude-opus-5-6-mcp'));
    assert.ok(cfg.snippet.includes('claude-opus-5-6'));
  } finally {
    await client.close();
    mockServer.close();
  }
});
