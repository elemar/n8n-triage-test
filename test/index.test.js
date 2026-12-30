const test = require('node:test');
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const html = readFileSync(join(__dirname, '../public/index.html'), 'utf8');

test('page has a title', () => {
  assert.match(html, /<title>n8n-triage-test<\/title>/);
});

test('page has a heading', () => {
  assert.match(html, /<h1>n8n-triage-test<\/h1>/);
});
