import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const content = await readFile(new URL('../src/config/studio.ts', import.meta.url), 'utf8')

test('studio demo uses editable identity placeholders and a local tattoo portfolio', () => {
  assert.match(content, /\[Studio Name\]/)
  assert.match(content, /\[Artist Name\]/)
  assert.match(content, /Chikhli, Buldhana/)
  assert.match(content, /Maharashtra - 443201/)
  assert.match(content, /918262939584/)
  assert.match(content, /https:\/\/www\.instagram\.com\/mayuresh_mahimane\/\?hl=en/)
  assert.match(content, /https:\/\/maps\.app\.goo\.gl\/XtuZ2r85gNpJuq6A8/)
  assert.match(content, /\/images\/images\.jpeg/)
  assert.match(content, /\/images\/images%20\(1\)\.jpeg/)
  assert.doesNotMatch(content, /blush|bridal makeup|beauty parlour/i)
})
