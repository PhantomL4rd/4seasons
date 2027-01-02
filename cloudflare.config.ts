import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { bindings, defineConfig } from '@cloudflare/config/public';
import { parse } from 'smol-toml';

const config = parse(readFileSync('wrangler.toml', 'utf8')) as {
  name: string;
  workers_dev: boolean;
  preview_urls: boolean;
  compatibility_date: string;
  compatibility_flags: string[];
  durable_objects: { bindings: { script_name: string; class_name: string }[] };
};
const [limiter] = config.durable_objects.bindings;

export default defineConfig(({ mode }) => {
  if (mode === 'development' && existsSync('.dev.vars')) {
    const { GEMINI_API_KEY } = parseEnv(readFileSync('.dev.vars', 'utf8'));
    if (GEMINI_API_KEY) process.env.GEMINI_API_KEY ??= GEMINI_API_KEY;
  }
  return {
    worker: {
      name: config.name,
      workersDev: config.workers_dev,
      previewUrls: config.preview_urls,
      compatibilityDate: config.compatibility_date,
      compatibilityFlags: config.compatibility_flags,
      env: {
        ASSETS: bindings.assets(),
        GEMINI_API_KEY: bindings.secret(),
        RATE_LIMITER: bindings.durableObject({
          worker: limiter.script_name,
          exportName: limiter.class_name,
        }),
      },
    },
  };
});
