## Day 1 — 2026-12-18
**Hours worked:** 2.5
**Shipped today:** repo, Next.js scaffold, lint/typecheck/test setup, CI, typed pricing data, PRICING_SOURCES
**Learned:** TypeScript couldn't find vitest until it was installed in the project folder
**Stuck on:** did not finish MODEL_TIERS.md (ran out of time)
**Tomorrow:** finish tiers (about 1 hour), then build the cost engine and first tests


## Day 2 — 2026-12-19
**Hours worked:** 4
**Shipped today:** Vercel deploy with placeholder landing page; Gemini pricing and cache storage support; corrected Anthropic lineup (added Haiku) and documented that DeepSeek has no mid-tier model; separated benchmark scores from computed tiers (`toTier`, `getModelTier`) with 17 tier tests; MODEL_TIERS.md draft; cost engine (base cost, caching, batch, quality-aware downgrade, lever waterfall) with cost, downgrade and waterfall tests; CI green on main
**Learned:** Storing raw benchmark scores and computing tiers in one function keeps the threshold rule in a single place and easy to test. Applying levers as a waterfall (each lever measured against the cost left by the previous one) makes double-counting structurally impossible. I committed engine code that imported a function name (`tierFor`) that did not exist in my tiers module, which turned CI red twice. I also committed three engine test files that were empty, and only found out when `vitest` reported "No test suite found". I now run the full lint, typecheck and test check locally before every push.
**Stuck on:** Customer outreach is still not sent. Scores exist only for chat and code_generation, so the other four task types use the size baseline. Mistral Small 4 and Ministral 3B have no verified scores.
**Tomorrow:** routing and committed-discount levers with tests; scores for the remaining four task types; send outreach; start the workload form

### Assumptions (Day 2)
- Lever order: current cost → downgrade → caching → batch → routing → committed 20% discount. Each lever is measured against the cost left by the previous one, so savings can't overlap. Caching and batch are applied to the recommended model, not the replaced one. The 20% discount goes last because it applies to whatever spend remains.
- `CACHE_HIT_RATE = 0.9` for the cacheable prefix.
- Batch discount is assumed to stack with caching. To verify per provider.
- Tier thresholds: within 3% of the best score is Tier 1, within 10% is Tier 2, otherwise Tier 3. Missing scores fall back to flagship = 1, mid = 2, small = 3.
- Prices are USD per 1M tokens, taken from provider pricing pages on 2026-12-18 and 2026-12-19.