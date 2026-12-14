import { createApp } from './src/app.js';
import { assertSupabaseConfigured, env } from './src/config/env.js';

try {
  assertSupabaseConfigured();
} catch (err) {
  console.warn(`[MS Delivery Backend] Warning: ${err.message}`);
}

const app = createApp();

app.listen(env.port, () => {
  console.log(`MS Delivery API listening on port ${env.port} (${env.nodeEnv})`);
});
