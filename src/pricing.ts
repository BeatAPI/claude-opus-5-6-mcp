export const SNAPSHOT = {
  as_of: '2026-12-16',
  official_opus_5_6_status: 'unannounced-no-model-id-no-official-pricing',
  default_live_model: 'claude-opus-5-5',
  context_window: 1_000_000,
  max_output_tokens: 128_000,
  rates_usd_per_1m: {
    claude_opus_5_5_beatapi: { input: 1.4, cached_read: 0.07, output: 7.0 },
    claude_opus_5_5_anthropic_official: { input: 4.0, cached_read: 0.4, output: 20.0 },
    claude_fable_5_2_beatapi: { input: 2.8, output: 14.0 },
  },
} as const;

export function estimateCost(inputTokens: number, cachedReadTokens: number, outputTokens: number, turns = 1) {
  const b = SNAPSHOT.rates_usd_per_1m.claude_opus_5_5_beatapi;
  const o = SNAPSHOT.rates_usd_per_1m.claude_opus_5_5_anthropic_official;
  const perTurnBeatApi = (inputTokens * b.input + cachedReadTokens * b.cached_read + outputTokens * b.output) / 1_000_000;
  const perTurnOfficial = (inputTokens * o.input + cachedReadTokens * o.cached_read + outputTokens * o.output) / 1_000_000;
  const totalBeatApi = Number((perTurnBeatApi * turns).toFixed(6));
  const totalOfficial = Number((perTurnOfficial * turns).toFixed(6));
  const savingsPct = totalOfficial > 0 ? Number(((1 - totalBeatApi / totalOfficial) * 100).toFixed(2)) : 0;
  return {
    turns,
    per_turn_beatapi_usd: Number(perTurnBeatApi.toFixed(6)),
    total_beatapi_usd: totalBeatApi,
    total_anthropic_official_usd: totalOfficial,
    savings_pct: savingsPct,
  };
}
