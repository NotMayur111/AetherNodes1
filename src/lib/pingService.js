// PingService abstraction — estimates server latency for the ping checker.
// Real network latency cannot be measured from the browser to a game server
// behind a firewall, so results are clearly labeled as estimates. When a real
// monitoring API is connected, replace estimateLatency with a backend call.
import { DEMO_MODE } from './config';

export const PingService = {
  // Returns an estimated latency for a given location slug.
  // Clearly labeled as an estimate in DEMO_MODE.
  async estimateLatency(locationSlug, locations) {
    const loc = locations.find((l) => l.slug === locationSlug);
    if (!loc) return { latency: null, status: 'unknown', estimate: true };

    if (DEMO_MODE) {
      // Simulate a small variance around the stored baseline latency.
      const base = loc.latency_ms || 20;
      const variance = Math.floor(Math.random() * 8) - 4;
      return { latency: Math.max(1, base + variance), status: loc.status, estimate: true };
    }

    // Real implementation: call a backend monitoring function.
    // return await base44.functions.measureLatency(locationSlug);
    return { latency: loc.latency_ms, status: loc.status, estimate: true };
  },
};