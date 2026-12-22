export const SNAPSHOT = {
  as_of: '2026-12-22',
  official_opus_5_6_status: 'live-on-beatapi',
  default_live_model: 'claude-opus-5-6',
  supported_live_models: [
    'claude-opus-5-6',
    'claude-sonnet-5-6',
    'claude-opus-5-5',
    'claude-sonnet-5-5',
  ],
  context_window: 1_000_000,
  protocol: 'anthropic-messages',
  base_url: 'https://direct.beatapi.io',
  fallback_base_url: 'https://api.beatapi.io',
  docs_url: 'https://docs.beatapi.io/api-reference/text-api/claude-messages',
  rates_usd_per_1m: {
    claude_opus_5_6_beatapi: {
      input: 1.4,
      cached_read: 0.07,
      cache_write_5m: 1.75,
      cache_write_1h: 2.8,
      output: 7.0,
    },
    claude_opus_5_6_anthropic_official: {
      input: 4.0,
      cached_read: 0.4,
      cache_write_5m: 5.0,
      cache_write_1h: 8.0,
      output: 20.0,
    },
    claude_sonnet_5_6_beatapi: {
      input: 0.7,
      cached_read: 0.07,
      cache_write_5m: 0.875,
      cache_write_1h: 1.4,
      output: 3.5,
    },
    claude_sonnet_5_6_anthropic_official: {
      input: 2.0,
      cached_read: 0.2,
      cache_write_5m: 2.5,
      cache_write_1h: 4.0,
      output: 10.0,
    },
  },
} as const;

export const OPUS_5_6_MODEL = 'claude-opus-5-6';
export const SONNET_5_6_MODEL = 'claude-sonnet-5-6';

export function classifyClaudeModels(ids: string[], defaultModel: string = SNAPSHOT.default_live_model) {
  const cleanIds = ids.filter((id) => typeof id === 'string' && id.length > 0).sort();
  const claudeIds = cleanIds.filter((id) => /claude|opus|sonnet/i.test(id));
  const opus56 = cleanIds.filter((id) => id === OPUS_5_6_MODEL);
  const sonnet56 = cleanIds.filter((id) => id === SONNET_5_6_MODEL);
  const opusDetected = opus56.length > 0;
  const sonnetDetected = sonnet56.length > 0;
  const recommended = opusDetected ? OPUS_5_6_MODEL : (sonnetDetected ? SONNET_5_6_MODEL : null);
  return {
    opus_5_6_detected: opusDetected,
    sonnet_5_6_detected: sonnetDetected,
    opus_5_6_models: opus56,
    sonnet_5_6_models: sonnet56,
    recommended_model: recommended,
    default_model: defaultModel,
    active_default_model: defaultModel,
    live_claude_models: claudeIds,
  };
}

export function estimateCost(
  inputTokens: number,
  cachedReadTokens: number,
  outputTokens: number,
  turns = 1,
  model = 'claude-opus-5-6',
  cacheWrite5mTokens = 0,
  cacheWrite1hTokens = 0,
) {
  const isSonnet = model.toLowerCase().includes('sonnet');
  const b = isSonnet
    ? SNAPSHOT.rates_usd_per_1m.claude_sonnet_5_6_beatapi
    : SNAPSHOT.rates_usd_per_1m.claude_opus_5_6_beatapi;
  const o = isSonnet
    ? SNAPSHOT.rates_usd_per_1m.claude_sonnet_5_6_anthropic_official
    : SNAPSHOT.rates_usd_per_1m.claude_opus_5_6_anthropic_official;

  const perTurnBeatApi =
    (inputTokens * b.input +
      cachedReadTokens * b.cached_read +
      cacheWrite5mTokens * b.cache_write_5m +
      cacheWrite1hTokens * b.cache_write_1h +
      outputTokens * b.output) /
    1_000_000;
  const perTurnOfficial =
    (inputTokens * o.input +
      cachedReadTokens * o.cached_read +
      cacheWrite5mTokens * o.cache_write_5m +
      cacheWrite1hTokens * o.cache_write_1h +
      outputTokens * o.output) /
    1_000_000;

  const totalBeatApi = Number((perTurnBeatApi * turns).toFixed(6));
  const totalOfficial = Number((perTurnOfficial * turns).toFixed(6));
  const savingsPct = totalOfficial > 0 ? Number(((1 - totalBeatApi / totalOfficial) * 100).toFixed(2)) : 0;
  return {
    model,
    turns,
    per_turn_beatapi_usd: Number(perTurnBeatApi.toFixed(6)),
    total_beatapi_usd: totalBeatApi,
    total_anthropic_official_usd: totalOfficial,
    savings_pct: savingsPct,
  };
}
