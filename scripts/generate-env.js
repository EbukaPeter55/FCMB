const fs = require('fs');
const path = require('path');

// Reads the .env at project root and writes src/environments/env.ts
try {
  const root = path.resolve(__dirname, '..');
  const dotenvPath = path.join(root, '.env');
  const outDir = path.join(root, 'src', 'environments');
  const outFile = path.join(outDir, 'env.ts');

  if (!fs.existsSync(dotenvPath)) {
    console.warn('.env not found at', dotenvPath);
    process.exit(0);
  }

  const text = fs.readFileSync(dotenvPath, 'utf8');
  const lines = text.split(/\r?\n/);
  const env = {};
  for (const line of lines) {
    if (!line || line.trim().startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    env[key] = val;
  }

  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  const content = `// Generated from .env — do not edit by hand
export const BASE_URL = ${JSON.stringify(env.BASE_URL || '')};
export const API_KEY = ${JSON.stringify(env.API_KEY || '')};
`;

  fs.writeFileSync(outFile, content, 'utf8');
  console.log('Wrote', outFile);
} catch (err) {
  console.error('Failed to generate env.ts from .env', err);
  process.exit(1);
}
