'use strict';
const https = require('https');
const fs = require('fs');
const path = require('path');

const TOKEN = process.env.GH_TOKEN;
const REPO = 'NikoWren/obsidian-rainbow-theme';
const VERSION = '1.3.1';
const BODY = `## Rainbow 1.3.1

### Screenshots
- Refreshed the four dark-mode README screenshots with the latest theme: Properties and Metadata, Mermaid, Math Formulas, Tables.
`;

function req(method, url, headers, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const r = https.request(
      { method, hostname: u.hostname, path: u.pathname + u.search, headers },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString('utf8') });
        });
      }
    );
    r.on('error', reject);
    if (body) r.write(body);
    r.end();
  });
}

(async () => {
  const payload = JSON.stringify({
    tag_name: VERSION,
    name: `Rainbow ${VERSION}`,
    body: BODY,
    draft: false,
    prerelease: false,
  });
  const created = await req(
    'POST',
    `https://api.github.com/repos/${REPO}/releases`,
    {
      Authorization: `token ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
      'User-Agent': 'release-script',
    },
    payload
  );
  if (created.status >= 300) {
    console.error('CREATE FAILED', created.status, created.text.slice(0, 500));
    process.exit(1);
  }
  const rel = JSON.parse(created.text);
  console.log('CREATED', rel.tag_name, rel.html_url);

  for (const name of ['theme.css', 'manifest.json']) {
    const data = fs.readFileSync(path.join(__dirname, name));
    const uploadUrl = rel.upload_url.replace('{?name,label}', `?name=${encodeURIComponent(name)}`);
    const up = await req(
      'POST',
      uploadUrl,
      {
        Authorization: `token ${TOKEN}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/octet-stream',
        'Content-Length': data.length,
        'User-Agent': 'release-script',
      },
      data
    );
    console.log('UPLOAD', name, up.status, up.status < 300 ? 'ok' : up.text.slice(0, 300));
  }
})();
