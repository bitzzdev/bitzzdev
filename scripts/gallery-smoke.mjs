import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';

const original = 'https://devdns.vercel.app/public/images/test.jpg';
const external = 'https://example.com/test.jpg';
const site = 'http://127.0.0.1:3091';
const description = 'A long caption with the full text available on the detail page.';
const images = [original, external].map((url, index) => ({
  filename: `test-${index}.jpg`,
  title: `Test image ${index}`,
  description,
  category: 'photography',
  date: '2026-01-01',
  tags: [],
  url,
}));

const fixture = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(req.url === '/gallery.json' ? { images } : { writings: [] }));
});
let next;

before(async () => {
  fixture.listen(0, '127.0.0.1');
  await once(fixture, 'listening');
  const options = {
    env: {
      ...process.env,
      GITHUB_CONTRIBUTIONS_TOKEN: '',
      GITHUB_TOKEN: '',
      DNS_ENV: 'preview',
      DNS_DEPLOYMENT_URL: `http://127.0.0.1:${fixture.address().port}`,
    },
    stdio: 'inherit',
  };
  const build = spawn('npm', ['run', 'build'], options);
  const [buildStatus] = await once(build, 'exit');
  assert.equal(buildStatus, 0, 'Next.js build failed');

  next = spawn(process.execPath, [
    'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3091',
  ], options);

  for (let attempt = 0; attempt < 60 && next.exitCode === null; attempt++) {
    try {
      await fetch(`${site}/gallery`);
      return;
    } catch {
      await delay(250);
    }
  }
  assert.fail('Next.js did not start');
});

after(() => {
  next?.kill();
  fixture.close();
});

async function page(path) {
  const response = await fetch(`${site}${path}`, { signal: AbortSignal.timeout(15_000) });
  assert.equal(response.status, 200);
  return response.text();
}

test('gallery cards use responsive thumbnails and keep their captions', async () => {
  const html = await page('/gallery');
  const thumbnails = html.match(/<img\b[^>]*class="gallery-image"[^>]*>/g);
  assert.equal(thumbnails?.length, 2);
  assert.match(thumbnails[0], /loading="lazy"/);
  assert.match(thumbnails[0], /sizes="auto,/);
  assert.match(thumbnails[0], /srcSet="[^"]+&amp;q=55 \d+w,[^"]+&amp;q=55 \d+w/i);
  assert.match(thumbnails[1], /src="https:\/\/example\.com\/test\.jpg"/);
  assert.match(html, /<figcaption class="gallery-caption">/);
  assert.ok(html.includes(description));
});

test('gallery detail uses lower mobile quality and links to the original', async () => {
  const html = await page('/gallery/test-0.jpg');
  const figure = html.match(/<figure class="gallery-image-figure">.*?<\/figure>/)?.[0];
  assert.ok(figure);
  assert.ok(figure.includes(`href="${original}"`));
  assert.match(figure, /<source media="\(max-width: 768px\)"[^>]*&amp;q=60/);
  assert.match(figure, /<img[^>]*&amp;q=72/);
  assert.match(html, /<p class="gallery-image-desc">A long caption/);
});

test('the annual Wave uses 53 weekly buckets and preserves the public snapshot total', async () => {
  const html = await page('/');
  const graph = html.match(/<section [^>]*id="contribution-graph"[^>]*>(.*?)<\/section>/s)?.[1];
  assert.ok(graph);
  assert.match(graph, /1065/);
  assert.match(graph, /@bitzzzdev/);
  assert.match(graph, /Snapshot/);
  for (const label of ['Category', 'Graph style', 'Art variant', 'Animation mode',
    'Color', 'Background', 'Date range', 'Theme', 'Appearance', 'Typeface']) {
    assert.ok(graph.includes(`aria-label="${label}"`), `Missing ${label} tree`);
  }
  assert.equal(graph.match(/role="tree"/g)?.length, 10);
  assert.match(graph, /data-theme-mode="auto"/);
  assert.match(graph, /aria-label="Background hex"/);
  assert.match(graph, /Single/);
  assert.match(graph, /Pixelated/);
  const wave = graph.match(/class="ripple" d="([^"]+)"/)?.[1];
  assert.ok(wave);
  assert.equal(wave.match(/C/g)?.length, 52);
  assert.doesNotMatch(wave, /NaN|Infinity/);
});
