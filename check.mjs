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
const invites = [...html.matchAll(/href="(https:\/\/discord\.gg\/\w+)"/g)].map(match => match[1])
assert(invites.length >= 2 && new Set(invites).size === 1, 'Discord invite mismatch')
for (const id of ids.filter(id => id.startsWith('dispatch-'))) {
  assert(html.includes('href="#' + id + '"'), 'Missing link for ' + id)
}
