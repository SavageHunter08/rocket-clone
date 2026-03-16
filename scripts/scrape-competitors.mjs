import https from 'https';
import fs from 'fs';
import path from 'path';

const API_KEY = process.env.FIRECRAWL_API_KEY;
const OUTPUT_DIR = '/Users/cpitt/version_2/rocket-clone/scripts/competitor-data';

const competitors = [
  { name: 'bolt-new', url: 'https://bolt.new' },
  { name: 'lovable-dev', url: 'https://lovable.dev' },
  { name: 'v0-dev', url: 'https://v0.dev' },
  { name: 'replit-com', url: 'https://replit.com' },
  { name: 'cursor-com', url: 'https://cursor.com' },
];

function scrape(url) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      url,
      formats: ['markdown'],
      onlyMainContent: true,
      waitFor: 3000,
      timeout: 30000,
    });

    const req = https.request(
      {
        hostname: 'api.firecrawl.dev',
        path: '/v1/scrape',
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve(data));
      }
    );
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const results = await Promise.all(
    competitors.map(async (c) => {
      console.log(`Scraping ${c.name} (${c.url})...`);
      try {
        const raw = await scrape(c.url);
        const outPath = path.join(OUTPUT_DIR, `${c.name}.json`);
        fs.writeFileSync(outPath, raw);
        console.log(`  Saved ${c.name}.json (${raw.length} bytes)`);
        return { name: c.name, data: JSON.parse(raw) };
      } catch (err) {
        console.error(`  Error scraping ${c.name}:`, err.message);
        return { name: c.name, error: err.message };
      }
    })
  );

  console.log('\nAll scrapes complete.');
}

main();
