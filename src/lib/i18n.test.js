import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { localizeProject, readLanguage, translate } from './i18n.js'
import { englishProjects } from '../i18n/translations.js'

test('keeps French text intact and interpolates labels in either language', () => {
  const message = 'Afficher l’illustration {number} sur {total}'
  assert.equal(translate(message, 'fr', { number: 3, total: 7 }), 'Afficher l’illustration 3 sur 7')
  assert.equal(translate(message, 'en', { number: 3, total: 7 }), 'Show illustration 3 of 7')
  assert.equal(translate('Un texte personnalisé', 'en'), 'Un texte personnalisé')
})

test('every published project has an English description', async () => {
  const source = await readFile(new URL('../data/projects.js', import.meta.url), 'utf8')
  const ids = [...source.matchAll(/\bid: '([^']+)'/g)].map((match) => match[1])
  assert.ok(ids.length > 0)
  for (const id of ids) assert.ok(englishProjects[id]?.description, `Missing translation: ${id}`)
})

test('translates a project without changing anchors, filters, stacks or asset URLs', () => {
  const project = {
    id: 'awaken-memory', name: 'Awaken Memory', category: 'Jeu vidéo',
    technologies: ['Unity', 'C#'], reportUrl: '/report.pdf',
    description: 'Description française.',
    cover: { src: '/cover.png', alt: 'Jaquette française.' },
    media: [{ type: 'pending', alt: 'Démo', detail: 'À venir' }],
  }
  const original = structuredClone(project)
  const localized = localizeProject(project, 'en')
  assert.equal(localized.id, project.id)
  assert.equal(localized.category, project.category)
  assert.equal(localized.technologies, project.technologies)
  assert.equal(localized.reportUrl, project.reportUrl)
  assert.equal(localized.cover.src, project.cover.src)
  assert.equal(localized.media[0].type, project.media[0].type)
  assert.match(localized.cover.alt, /Nintendo Switch game cover/)
  assert.equal(localized.media[0].detail, 'Video in preparation')
  assert.deepEqual(project, original)
  assert.equal(localizeProject(project, 'fr'), project)
})

test('preserves each carousel image while translating its caption', () => {
  const media = Array.from({ length: 7 }, (_, index) => ({
    type: 'image', src: `/image-${index}.png`, width: 1360, height: 800,
  }))
  const localized = localizeProject({ id: 'ivok-signals', media }, 'en')
  assert.deepEqual(localized.media.map((item) => item.src), media.map((item) => item.src))
  assert.match(localized.media[6].caption, /model rejects that candidate/)
})

test('defaults to French when the stored language is missing, invalid or inaccessible', () => {
  assert.equal(readLanguage({ getItem: () => 'en' }), 'en')
  for (const stored of [null, 'fr', 'de', 'EN']) {
    assert.equal(readLanguage({ getItem: () => stored }), 'fr')
  }
  assert.equal(readLanguage({ getItem() { throw new Error('Storage disabled') } }), 'fr')
})
