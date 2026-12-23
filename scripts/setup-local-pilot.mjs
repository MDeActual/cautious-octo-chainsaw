import { copyFileSync, constants, chmodSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
if (process.argv.length !== 2) {
  console.error('Usage: node scripts/setup-local-pilot.mjs (no flags; existing files are never overwritten)');
  process.exit(1);
}
// Copy only the two apps needed for the authenticated pilot, never the legacy mock services.
for (const app of ['frontend', 'core-backend']) {
  const example = resolve(root, 'apps', app, '.env.example');
  const target = resolve(root, 'apps', app, '.env');
  if (existsSync(target)) {
    console.log(`Skipped existing ${app}/.env`);
    continue;
  }
  // Frontend deliberately starts unconfigured. The example's illustrative Entra IDs
  // are not real configuration; copying them verbatim would disable public preview.
  if (app === 'frontend') {
    console.log('Frontend: no .env needed for credential-free public preview.');
    continue;
  }
  copyFileSync(example, target, constants.COPYFILE_EXCL);
  chmodSync(target, 0o600);
  console.log(`Created ${app}/.env from its approved example; values still require explicit configuration.`);
}
console.log('Public preview: pnpm --filter frontend dev --host 127.0.0.1');
console.log('Authenticated assessment requires approved Entra configuration, explicit membership and private storage. After building and filling the approved core-backend configuration, run from the repository root: node --env-file=apps/core-backend/.env apps/core-backend/dist/index.js');
console.log('Do not start legacy mock services or grant tenant access using this script.');
