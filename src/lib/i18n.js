import { english, englishProjects } from '../i18n/translations.js'

export function translate(message, language = 'fr', values = {}) {
  const text = language === 'en' ? english[message] ?? message : message
  return text.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token)
}

export function localizeProject(project, language = 'fr') {
  const translated = language === 'en' ? englishProjects[project.id] : null
  if (!translated) return project
  return {
    ...project,
    ...translated,
    cover: project.cover ? { ...project.cover, ...translated.cover } : undefined,
    media: project.media.map((media, index) => ({ ...media, ...translated.media?.[index] })),
  }
}

export function readLanguage(storage) {
  try {
    return storage.getItem('portfolio-language') === 'en' ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}
