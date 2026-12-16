import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

test('MCP stdio server lists 4 tools and runs offline cost & config tools', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: ['dist/index.js'],
  });
  const client = new Client({ name: 'test-client', version: '0.1.0' });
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
    const costRes = await client.callTool({
      name: 'claude_opus_5_6_cost_estimate',
      arguments: { input_tokens: 15000, cached_read_tokens: 100000, output_tokens: 6000, turns: 8 },
    });
    const parsed = JSON.parse(costRes.content[0].text);
    assert.equal(parsed.estimate.total_beatapi_usd, 0.56);
    assert.equal(parsed.estimate.total_anthropic_official_usd, 1.76);

    const cfgRes = await client.callTool({
      name: 'claude_opus_5_6_client_config',
      arguments: { client: 'cursor' },
    });
    const cfg = JSON.parse(cfgRes.content[0].text);
    assert.ok(cfg.snippet.includes('@beatapi/claude-opus-5-6-mcp'));
  } finally {
    await client.close();
  }
});
