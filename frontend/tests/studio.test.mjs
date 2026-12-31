import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const content = await readFile(new URL('../src/config/studio.ts', import.meta.url), 'utf8')
const homePage = await readFile(new URL('../src/pages/HomePage.tsx', import.meta.url), 'utf8')
const chrome = await readFile(new URL('../src/components/StudioChrome.tsx', import.meta.url), 'utf8')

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

test('home sections follow the requested order and navigation targets', () => {
  const sectionMarkers = [
    '<Hero />',
    '<Portfolio onSelect={setSelectedImage} />',
    '<Services />',
    '<WhyChooseStudio />',
    '<Artist />',
    '<AboutStudio />',
    '<CustomerReviews />',
    '<FAQ />',
    '<Enquiry />',
    '<footer className="footer-root" id="contact"',
  ]
  const positions = sectionMarkers.map((marker) => homePage.indexOf(marker))
  assert.ok(positions.every((position) => position >= 0))
  assert.deepEqual(positions, [...positions].sort((first, second) => first - second))

  const linksBlock = chrome.match(/const links = \[([\s\S]*?)\] as const/)?.[1]
  assert.ok(linksBlock)
  const links = [...linksBlock.matchAll(/\['([^']+)', '([^']+)'\]/g)].map(([, label, href]) => [label, href])
  assert.deepEqual(links, [
    ['Gallery', '#gallery'],
    ['Services', '#services'],
    ['Artist', '#artist'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ])
})
