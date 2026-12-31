import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const html = readFileSync('index.html', 'utf8')
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
assert.equal(ids.length, new Set(ids).size, 'Duplicate page anchors')
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(ids.includes(url.slice(1)), url)
  else if (!url.startsWith('https:')) assert(existsSync(url), url)
}
for (const [, name] of html.matchAll(/<button aria-pressed="\w+"[^>]*>([^<]+)<\/button>/g)) {
  assert(existsSync('assets/' + name.toLowerCase() + '.jpg'), name)
}
// the supporter page: its files exist, and its links to Stripe are all empty (opens soon) or all real ones
const shop = readFileSync('donate/index.html', 'utf8')
for (const [, url] of shop.matchAll(/(?:src|href)="(\.[^"#]*)/g)) assert(existsSync('donate/' + url), url)
const [, silver, gold, manage] = shop.match(/const SHOP = { silver: '([^']*)', gold: '([^']*)', manage: '([^']*)' }/)
if (silver + gold + manage) {
  for (const url of [silver, gold]) assert.match(url, /^https:\/\/buy\.stripe\.com\/(?!test_)\w+$/, 'Not a live payment link')
  assert.match(manage, /^https:\/\/billing\.stripe\.com\/p\/login\/(?!test_)\w+$/, 'Not the live customer portal')
  assert.notEqual(silver, gold)
}
const invites = [...html.matchAll(/href="(https:\/\/discord\.gg\/\w+)"/g)].map(match => match[1])
assert(invites.length >= 2 && new Set(invites).size === 1, 'Discord invite mismatch')
for (const id of ids.filter(id => id.startsWith('dispatch-'))) {
  assert(html.includes('href="#' + id + '"'), 'Missing link for ' + id)
}
