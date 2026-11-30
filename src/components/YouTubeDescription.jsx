import { Fragment, useEffect, useId, useState } from 'react'
import { getYouTubeDescription } from '../lib/youtube'
import { useLanguage } from '../i18n/useLanguage'

function DescriptionText({ text }) {
  const result = []
  let cursor = 0
  for (const match of text.matchAll(/https?:\/\/[^\s<>"'’]+/g)) {
    let href = match[0].replace(/[.,;:!?]+$/, '')
    while (
      href.endsWith(')') &&
      (href.match(/\)/g)?.length || 0) > (href.match(/\(/g)?.length || 0)
    ) {
      href = href.slice(0, -1)
    }
    result.push(
      <Fragment key={match.index}>
        {text.slice(cursor, match.index)}
        <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>
      </Fragment>,
    )
    cursor = match.index + href.length
  }
  result.push(text.slice(cursor))
  return result
}

export default function YouTubeDescription({ videoId }) {
  const { language, t } = useLanguage()
  const panelId = useId()
  const [expanded, setExpanded] = useState(false)
  const [result, setResult] = useState(null)
  const requestKey = `${language}:${videoId}`
  const content = result?.key === requestKey ? result : { status: 'loading', description: '' }

  useEffect(() => {
    if (!expanded) return
    let active = true
    getYouTubeDescription(videoId, import.meta.env.BASE_URL, language).then(
      (description) => {
        if (active) setResult({ key: requestKey, status: 'ready', description })
      },
      () => {
        if (active) setResult({ key: requestKey, status: 'error', description: '' })
      },
    )
    return () => { active = false }
  }, [expanded, videoId, language, requestKey])

  function toggle() {
    if (!expanded && content.status === 'error') setResult(null)
    setExpanded(!expanded)
  }

  return (
    <div className="youtube-description">
      <button
        type="button"
        className="youtube-description-toggle"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={toggle}
      >
        {t(expanded ? 'Replier la description' : 'Afficher la description YouTube')}
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div
        id={panelId}
        className="youtube-description-content"
        hidden={!expanded}
        aria-busy={content.status === 'loading'}
        aria-live="polite"
      >
        {content.status === 'loading' && <p>{t('Chargement de la description…')}</p>}
        {content.status === 'ready' && (
          <p className="youtube-description-text">
            {content.description.trim()
              ? <DescriptionText text={content.description} />
              : t('Cette vidéo ne contient pas de description.')}
          </p>
        )}
        {content.status === 'error' && (
          <p>
            {t('La description est indisponible pour le moment.')}{' '}
            <a
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('La consulter sur YouTube')}
            </a>
          </p>
        )}
      </div>
    </div>
  )
}
