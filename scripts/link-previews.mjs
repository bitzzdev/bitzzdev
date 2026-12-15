// Render the same social images that a link unfurler requests from Next.js.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const origin = 'https://bitz.is-a.dev';
const local = 'http://127.0.0.1:3199';
const output = 'link-previews';
const server = spawn(process.execPath, [
  'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3199',
], { stdio: 'inherit' });

async function request(url) {
  const target = new URL(url, origin);
  assert.equal(target.origin, origin);
  const response = await fetch(local + target.pathname + target.search, {
    headers: { 'User-Agent': 'Twitterbot/1.0' },
    redirect: 'error',
    signal: AbortSignal.timeout(60000),
  });
  assert.equal(response.status, 200, target.href + ' returned ' + response.status);
  return response;
}

const images = new Set();
const hashes = new Set();
async function render(page) {
  const html = await (await request(page)).text();
  const tags = new Map();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = tag.match(/(?:property|name)="([^"]+)"/)?.[1];
    if (!key || !/^(og|twitter):/.test(key)) continue;
    const value = tag.match(/content="([^"]*)"/)?.[1];
    if (key === 'og:image' || key === 'twitter:image') assert(!tags.has(key), page + ' duplicate ' + key);
    tags.set(key, value);
  }
  for (const prefix of ['og', 'twitter']) {
    for (const field of ['title', 'description', 'image', 'image:alt']) {
      assert(tags.get(prefix + ':' + field)?.trim(), page + ' missing ' + prefix + ':' + field);
    }
  }
  assert.equal(new URL(tags.get('og:url')).href, page);
  assert.equal(tags.get('twitter:card'), 'summary_large_image');
  const image = tags.get('og:image');
  assert.equal(tags.get('twitter:image'), image, page);
  const url = new URL(image);
  assert.equal(url.origin, origin);
  assert(!images.has(url.pathname), 'Reused image URL at ' + page);
  images.add(url.pathname);

  const response = await request(image);
  assert.match(response.headers.get('content-type') ?? '', /^image\/png/);
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(bytes.readUInt32BE(16), 1200);
  assert.equal(bytes.readUInt32BE(20), 630);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  assert(!hashes.has(sha256), 'Identical PNG at ' + page);
  hashes.add(sha256);
  const label = new URL(page).pathname.slice(1).replace(/[^a-zA-Z0-9_-]/g, '-') || 'home';
  const file = label.slice(0, 100) + '-' + sha256.slice(0, 10) + '.png';
  await writeFile(output + '/' + file, bytes);
  console.log(page, file);
  return { page, title: tags.get('og:title'), description: tags.get('og:description'), image, file, sha256 };
}

try {
  for (let i = 0; i < 60 && server.exitCode === null; i++) {
    try {
      if ((await fetch(local + '/robots.txt')).ok) break;
    } catch { /* Server is still starting. */ }
    await delay(500);
  }
  const xml = await (await request('/sitemap.xml')).text();
  const pages = new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]));
  for (const path of ['/', '/gallery', '/repos', '/writings', '/xeh', '/license', '/licensepublic']) {
    assert(pages.has(origin + path), 'Missing sitemap entry ' + path);
  }
  pages.add(origin + '/about');
  await mkdir(output, { recursive: true });
  const paths = [...pages].sort();
  const manifest = [];
  for (let i = 0; i < paths.length; i += 3) {
    manifest.push(...await Promise.all(paths.slice(i, i + 3).map(render)));
  }
  await writeFile(output + '/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
  console.log('Verified ' + manifest.length + ' unique link previews.');
} finally {
  server.kill();
}
