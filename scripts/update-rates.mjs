import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchVaranasiRates } from '../lib/fetchVaranasiRates.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../public/data/rates.json');

async function main() {
  const rates = await fetchVaranasiRates();
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(rates, null, 2)}\n`, 'utf8');
  console.log(
    `Updated ${outPath}: Varanasi (${rates.date}) -> 24K ₹${rates.gold24k}/g, 22K ₹${rates.gold22k}/g, 18K ₹${rates.gold18k}/g, Silver ₹${rates.silver999}/g`
  );
}

main().catch((err) => {
  console.error('Failed to update Varanasi rates:', err);
  process.exit(1);
});
