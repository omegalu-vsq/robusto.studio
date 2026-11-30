import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react'
import SectionDivider from './components/SectionDivider'
import ProjectFilters from './components/ProjectFilters'
import YouTubeDescription from './components/YouTubeDescription'
import { categories, projects } from './data/projects'
import { checkRepositoryAccess, getGitHubRepository } from './lib/github'
import { createHeaderContour } from './lib/header-shapes'
import { localizeProject } from './lib/i18n'
import { useLanguage } from './i18n/useLanguage'
import epitaLogo from '../assets/img/epitalogo.png'
import imageLogo from '../assets/img/imagelogo.png'
import cvDocument from '../assets/pdf/cvLucas.pdf?url'
import './App.css'

const PdfViewer = lazy(() => import('./components/PdfViewer'))

function Arrow({ diagonal = false, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function ProjectLogo({ project }) {
  return (
    <div className="project-logo-surface">
      {project.logo && project.logoFrame ? (
        <svg
          className="project-logo-image"
          viewBox={project.logoFrame.viewBox}
          role="img"
          aria-label={`Logo ${project.name}`}
        >
          <image
            href={project.logo}
            width={project.logoFrame.width}
            height={project.logoFrame.height}
          />
        </svg>
      ) : project.logo ? (
        <img
          className="project-logo-image"
          src={project.logo}
          alt={`Logo ${project.name}`}
          loading="lazy"
        />
      ) : (
        <div className="project-wordmark" aria-label={project.name}>
          {(project.wordmark || [project.name]).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      )}
    </div>
  )
}

function ResourceLink({ href, children, ...props }) {
  return (
    <a
      className="resource-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children}
      <Arrow diagonal />
    </a>
  )
}

function PdfButton({ href, title, onOpen, className = 'resource-link', children }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => onOpen({ type: 'pdf', title, src: href })}
    >
      {children}
      <Arrow diagonal />
    </button>
  )
}

function SourceCodeLink({ href, projectId }) {
  const { t } = useLanguage()
  const repository = getGitHubRepository(href)
  const [check, setCheck] = useState({ href, status: 'checking' })
  const status = check.href === href ? check.status : 'checking'
  const statusId = `${projectId}-source-status`

  useEffect(() => {
    if (!repository) return
    let active = true
    checkRepositoryAccess(href).then((result) => {
      if (active) setCheck({ href, status: result })
    })
    return () => {
      active = false
    }
  }, [href, repository])

  if (!repository) return <ResourceLink href={href}>{t('Code source')}</ResourceLink>

  const labels = {
    checking: 'Vérification de l’accès…',
    unavailable: 'Indisponible pour le moment',
    unknown: 'Vérification indisponible',
  }

  return (
    <div className="source-resource">
      {status === 'public' ? (
        <ResourceLink href={href}>{t('Code source')}</ResourceLink>
      ) : (
        <button
          type="button"
          className="resource-link"
          disabled
          aria-describedby={statusId}
        >
          {t('Code source')} <Arrow diagonal />
        </button>
      )}
      {status !== 'public' && (
        <div className="source-access-status">
          <span
            id={statusId}
            role="status"
            className={status === 'unavailable' ? 'source-unavailable' : undefined}
          >
            {t(labels[status])}
          </span>
        </div>
      )}
    </div>
  )
}

function ProjectResources({ project, onOpen }) {
  const { t } = useLanguage()
  const resources = [
    {
      url: project.sourceUrl,
      planned: project.sourcePlanned,
      label: 'Code source',
      isSource: true,
    },
    {
      url: project.reportUrl,
      planned: project.reportPlanned,
      label: project.reportLabel || 'Rapport PDF',
    },
    {
      url: project.slidesUrl,
      planned: project.slidesPlanned,
      label: 'Présentation',
    },
    {
      url: project.documentUrl,
      planned: project.documentPlanned,
      label: 'Document PDF',
    },
  ].filter((resource) => resource.url || resource.planned)
  if (!resources.length && !project.cover) return null
  return (
    <div className="project-resources">
      {resources.map((resource) =>
        resource.url ? (
          resource.isSource ? (
            <SourceCodeLink
              key={resource.label}
              href={resource.url}
              projectId={project.id}
            />
          ) : /\.pdf(?:[?#]|$)/i.test(resource.url) ? (
            <PdfButton
              key={resource.label}
              href={resource.url}
              title={`${project.name} — ${t(resource.label)}`}
              onOpen={onOpen}
            >
              {t(resource.label)}
            </PdfButton>
          ) : (
            <ResourceLink key={resource.label} href={resource.url}>
              {t(resource.label)}
            </ResourceLink>
          )
        ) : (
          <span key={resource.label} className="resource-pending">
            {t('{label} à venir', { label: t(resource.label) })}
          </span>
        ),
      )}
      {project.cover && (
        <button
          type="button"
          className="resource-link"
          aria-haspopup="dialog"
          onClick={() =>
            onOpen({
              type: 'image',
              title: project.name,
              src: project.cover.src,
              alt: project.cover.alt,
            })
          }
        >
          {t('Voir la jaquette')} <Arrow diagonal />
        </button>
      )}
    </div>
  )
}

function MediaPending({ title, detail, kind = 'video' }) {
  return (
    <div className="media-pending">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="26" height="22" rx="2" stroke="currentColor" />
        {kind === 'images' ? (
          <>
            <circle cx="11" cy="12" r="2" stroke="currentColor" />
            <path d="m4 23 8-8 6 6 5-5 6 7" stroke="currentColor" />
          </>
        ) : (
          <path d="m13 11 8 5-8 5Z" stroke="currentColor" />
        )}
      </svg>
      <p>
        <strong>{title}</strong>
        <span>{detail}</span>
      </p>
    </div>
  )
}

function CarouselArrowButton({ direction, disabled, controls, onClick }) {
  const { t } = useLanguage()
  const [clickCount, setClickCount] = useState(0)
  const isPrevious = direction === 'previous'

  return (
    <button
      type="button"
      className={`carousel-control carousel-control-${direction}`}
      aria-label={t(isPrevious ? 'Illustration précédente' : 'Illustration suivante')}
      aria-controls={controls}
      disabled={disabled}
      onClick={() => {
        setClickCount((current) => current + 1)
        onClick()
      }}
    >
      <span
        key={clickCount}
        className={`carousel-arrow-motion${clickCount ? ' is-moving' : ''}`}
      >
        <svg
          className={isPrevious ? 'carousel-arrow-previous' : undefined}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path d="M3 10.875H16.425L11.4 5.85 13 4.25 20.75 12 13 19.75 11.4 18.15 16.425 13.125H3Z" />
        </svg>
      </span>
    </button>
  )
}

function ImageCarousel({ project }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const media = project.media[index]
  const figureId = `${project.id}-illustration`

  return (
    <div
      className="project-media image-carousel"
      role="group"
      aria-roledescription={t('carrousel')}
      aria-label={t('Illustrations de {name}', { name: project.name })}
    >
      <figure id={figureId}>
        <div className="carousel-frame">
          <img
            className="media-image"
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
          />
          {project.media.length > 1 && (
            <div
              className="carousel-controls"
              role="group"
              aria-label={t('Navigation des illustrations')}
            >
              <CarouselArrowButton
                direction="previous"
                controls={figureId}
                disabled={index === 0}
                onClick={() => setIndex((current) => current - 1)}
              />
              <CarouselArrowButton
                direction="next"
                controls={figureId}
                disabled={index === project.media.length - 1}
                onClick={() => setIndex((current) => current + 1)}
              />
            </div>
          )}
        </div>
        {project.media.length > 1 && (
          <div
            className="carousel-dots"
            role="group"
            aria-label={t('Choisir une illustration')}
          >
            {project.media.map((item, position) => (
              <button
                key={item.src}
                type="button"
                className="carousel-dot"
                aria-label={t('Afficher l’illustration {number} sur {total}', { number: position + 1, total: project.media.length })}
                aria-current={position === index ? 'true' : undefined}
                aria-controls={figureId}
                onClick={() => setIndex(position)}
              />
            ))}
          </div>
        )}
        <figcaption className="carousel-caption" aria-live="polite" aria-atomic="true">
          {media.caption || media.alt}
        </figcaption>
      </figure>
    </div>
  )
}

function MediaPreview({ project }) {
  const { t } = useLanguage()
  if (!project.media.length && !project.mediaKind) return null
  if (project.mediaLayout === 'carousel' && project.media.length) {
    return <ImageCarousel project={project} />
  }
  return (
    <div className="project-media">
      {project.media.length ? (
        project.media.map((media, i) =>
          media.type === 'pending' ? (
            <MediaPending
              key={media.alt}
              title={media.alt}
              detail={media.detail}
              kind={project.mediaKind}
            />
          ) : (
            <figure key={media.src || media.youtubeId}>
              {media.type === 'youtube' ? (
                <>
                  <iframe
                    width="560"
                    height="315"
                    src={
                      media.embedUrl ||
                      `https://www.youtube.com/embed/${media.youtubeId}`
                    }
                    title={media.alt}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <figcaption>
                    {String(i + 1).padStart(2, '0')} / {media.alt}
                  </figcaption>
                  {media.note && <p className="media-note">{media.note}</p>}
                  <YouTubeDescription videoId={media.youtubeId} />
                </>
              ) : (
                <>
                  <img
                    className="media-image"
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    loading="lazy"
                  />
                  <figcaption>{media.alt}</figcaption>
                </>
              )}
            </figure>
          ),
        )
      ) : (
        <MediaPending title={t('Illustrations du projet')} detail={t('À venir')} kind="images" />
      )}
    </div>
  )
}

function ProjectCard({ project: original, onOpen }) {
  const { language, t } = useLanguage()
  const project = localizeProject(original, language)
  const lastSpace = project.name.lastIndexOf(' ')
  const description = project.description
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim().replace(/\s*\n\s*/g, ' '))
    .join('\n\n')

  return (
    <article
      id={project.id}
      className={`project project-${project.tone}`}
      aria-labelledby={`${project.id}-title`}
    >
      {project.category !== 'Projets divers' && (
        <div className="project-topline">
          <span>
            {project.number} / {t(project.category)}
          </span>
        </div>
      )}
      <div className="project-layout">
        <div className="project-identity">
          <ProjectLogo project={project} />
        </div>
        <div className="project-detail">
          <h3 id={`${project.id}-title`}>
            {project.date ? (
              <>
                {project.name.slice(0, lastSpace + 1)}
                <span className="project-title-end">
                  {project.name.slice(lastSpace + 1)}
                  <span className="project-date">{project.date}</span>
                </span>
              </>
            ) : (
              project.name
            )}
          </h3>
          <p className="project-description">{description}</p>
          <ul className="tech-list" aria-label={t('Technologies')}>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <ProjectResources project={project} onOpen={onOpen} />
          <MediaPreview project={project} />
        </div>
      </div>
    </article>
  )
}

function PreviewDialog({ selected, onClose }) {
  const { t } = useLanguage()
  const dialog = useRef(null)
  const [pdfControls, setPdfControls] = useState(null)
  useEffect(() => {
    if (!selected) return
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    const element = dialog.current
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [selected])

  if (!selected) return null
  return (
    <dialog
      ref={dialog}
      className={`lightbox${selected.type === 'pdf' ? ' lightbox-document' : ''}`}
      aria-labelledby="lightbox-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="lightbox-header">
        <h2 id="lightbox-title">{selected.title}</h2>
        <div className="lightbox-actions">
          {selected.type === 'pdf' && (
            <>
              <div
                className="lightbox-zoom"
                ref={setPdfControls}
                role="group"
                aria-label={t('Zoom du document')}
              />
              <a
                className="lightbox-download"
                href={selected.src}
                download={`${selected.title}.pdf`}
                aria-label={t('Télécharger le document')}
                title={t('Télécharger le document')}
              >
                <span className="lightbox-download-label">{t('Télécharger')}</span> <Arrow />
              </a>
            </>
          )}
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            autoFocus
            aria-label={t('Fermer l’aperçu')}
          >
            {t('Fermer')} <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>
      {selected.type === 'pdf' ? (
        <Suspense
          fallback={<p className="pdf-status" role="status">{t('Chargement du document…')}</p>}
        >
          <PdfViewer
            key={selected.src}
            src={selected.src}
            title={selected.title}
            controlsTarget={pdfControls}
          />
        </Suspense>
      ) : (
        <>
          <img src={selected.src} alt={selected.alt} />
          <p>{selected.alt}</p>
        </>
      )}
    </dialog>
  )
}

function HeaderShape({ side }) {
  const contour = createHeaderContour(side)

  return (
    <span className="header-corner-shape" data-header-shape={side} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <path className="header-corner-fill" d={contour.fill} />
        <path
          className="header-corner-edge"
          d={contour.edge}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  )
}

function SiteHeader() {
  const { language, setLanguage, t } = useLanguage()
  const languageLabel = language.toUpperCase()
  const nextLanguage = language === 'fr' ? 'en' : 'fr'
  const languageAction = language === 'fr' ? 'Passer en anglais' : 'Switch to French'
  const header = useRef(null)

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY)
    let progress = Math.min(previousY / 160, 1)
    let frame = null
    const element = header.current
    const languageToggle = element.querySelector('.language-toggle')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const shapes = [...element.querySelectorAll('[data-header-shape]')].map(
      (shape) => ({
        element: shape,
        side: shape.dataset.headerShape,
        fill: shape.querySelector('.header-corner-fill'),
        edge: shape.querySelector('.header-corner-edge'),
      }),
    )
    const paintShapes = (y) => {
      const button = languageToggle.getBoundingClientRect()
      for (const shape of shapes) {
        const bounds = shape.element.getBoundingClientRect()
        const bubble = shape.side === 'nav' && bounds.width && bounds.height ? {
          left: (button.left - bounds.left) / bounds.width * 100,
          width: button.width / bounds.width * 100,
          height: button.height / bounds.height * 100,
        } : null
        const contour = createHeaderContour(
          shape.side,
          reducedMotion.matches ? 0 : y,
          reducedMotion.matches ? 0 : progress,
          bubble,
        )
        shape.fill.setAttribute('d', contour.fill)
        shape.edge.setAttribute('d', contour.edge)
      }
    }

    const update = () => {
      frame = null
      const y = Math.max(0, window.scrollY)
      progress =
        y === 0 ? 0 : Math.max(0, Math.min(1, progress + (y - previousY) / 160))
      previousY = y
      element.style.setProperty('--header-progress', progress.toFixed(4))
      paintShapes(y)
    }
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    element.style.setProperty('--header-progress', progress.toFixed(4))
    paintShapes(previousY)
    const resize = new ResizeObserver(() => paintShapes(previousY))
    shapes.forEach((shape) => resize.observe(shape.element))
    resize.observe(element.querySelector('.header-menu'))
    resize.observe(languageToggle)
    const onMotionChange = () => paintShapes(previousY)
    window.addEventListener('scroll', onScroll, { passive: true })
    reducedMotion.addEventListener('change', onMotionChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      reducedMotion.removeEventListener('change', onMotionChange)
      resize.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="site-header-shell" ref={header}>
      <header className="site-header">
        <a
          className="site-brand header-corner header-corner-brand"
          href="#"
          aria-label={t('robusto.studio — accueil')}
        >
          <HeaderShape side="brand" />
          <span className="site-brand-logo">
            <span className="site-brand-logo-motion">
              <img src="/wordmark-sofachrome.png" alt="robusto.studio" />
            </span>
          </span>
          <span className="site-brand-line" aria-hidden="true" />
          <span className="site-brand-caption-mask">
            <span className="site-brand-caption-motion">
              <span className="site-brand-caption">
                {t('Portfolio de Lucas Estrade')}
              </span>
            </span>
          </span>
        </a>
        <div className="header-menu header-corner">
          <button
            type="button"
            className="language-toggle"
            aria-label={`${languageLabel} — ${languageAction}`}
            title={languageAction}
            onClick={() => setLanguage(nextLanguage)}
          >
            <span>{languageLabel}</span>
          </button>
          <nav
            className="header-corner header-corner-nav"
            aria-label={t('Navigation principale')}
          >
            <HeaderShape side="nav" />
            <a className="nav-projects" href="#projets">
              {t('Projets')}
            </a>
            <a className="nav-about" href="#a-propos">
              {t('À propos')}
            </a>
            <a className="nav-contact" href="#contact">
              {t('Contact')}
            </a>
          </nav>
        </div>
      </header>
    </div>
  )
}

function getHashTarget() {
  try {
    return decodeURIComponent(window.location.hash.slice(1))
  } catch {
    return ''
  }
}

function App() {
  const { t } = useLanguage()
  const [category, setCategory] = useState('Tous')
  const [selected, setSelected] = useState(null)
  const [anchor, setAnchor] = useState(getHashTarget)
  const initialNavigation = useRef(true)

  useEffect(() => {
    const onHashChange = () => {
      const target = getHashTarget()
      const project = projects.find((project) => project.id === target)
      if (project && !document.getElementById(target)) {
        setCategory('Tous')
        setAnchor(target)
      } else {
        setAnchor('')
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!anchor) {
      initialNavigation.current = false
      return
    }
    const target = document.getElementById(anchor)
    if (!target) {
      initialNavigation.current = false
      return
    }

    let active = true
    let frame = null
    document.fonts.ready.then(() => {
      if (!active) return
      frame = window.requestAnimationFrame(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        target.scrollIntoView({
          block: 'start',
          behavior:
            initialNavigation.current || reducedMotion.matches
              ? 'instant'
              : 'smooth',
        })
        initialNavigation.current = false
      })
    })
    return () => {
      active = false
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [anchor])

  const visibleProjects = projects.filter(
    (project) => category === 'Tous' || project.category === category,
  )
  const mainProjects = visibleProjects.filter(
    (project) => project.category !== 'Projets divers',
  )
  const otherProjects = visibleProjects.filter(
    (project) => project.category === 'Projets divers',
  )

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Aller au contenu')}
      </a>
      <SiteHeader />
      <main id="main">
        <section
          id="projets"
          className="projects-section"
          aria-labelledby="projects-title"
        >
          <div className="projects-intro">
            <div className="section-title">
              <h1 id="projects-title">{t('Projets.')}</h1>
            </div>
          </div>
          <ProjectFilters categories={categories} selected={category} onSelect={setCategory} />
          <div className="project-list">
            {mainProjects.map((project, index) => (
              <Fragment key={project.id}>
                {(index > 0 || project.tone !== 'cream') && (
                  <SectionDivider
                    from={mainProjects[index - 1]?.tone || 'cream'}
                    to={project.tone}
                    variant={Number(project.number)}
                  />
                )}
                <ProjectCard project={project} onOpen={setSelected} />
              </Fragment>
            ))}
          </div>
          {otherProjects.length > 0 && (
            <section
              className={`other-projects${mainProjects.length ? ' other-projects-with-main' : ''}`}
              aria-labelledby="other-projects-title"
            >
              <SectionDivider
                from={mainProjects.at(-1)?.tone || 'cream'}
                to="dark"
                variant={1}
                emphasis
              />
              <div className="other-projects-banner">
                <div className="other-projects-heading">
                  <div>
                    <h2 id="other-projects-title">{t('Projets divers.')}</h2>
                  </div>
                </div>
              </div>
              <SectionDivider from="dark" to="sage" variant={2} />
              <div className="other-projects-list">
                <SectionDivider from="sage" to="cream" />
                {otherProjects.map((project, index) => (
                  <Fragment key={project.id}>
                    {index > 0 && (
                      <SectionDivider
                        from="cream"
                        to="cream"
                        variant={Number(project.number)}
                        subtle
                      />
                    )}
                    <ProjectCard project={project} onOpen={setSelected} />
                  </Fragment>
                ))}
                <SectionDivider from="cream" to="sage" variant={1} />
              </div>
            </section>
          )}
        </section>
        <SectionDivider
          from={
            otherProjects.length ? 'sage' : mainProjects.at(-1)?.tone || 'cream'
          }
          to="cream"
          variant={2}
        />
        <section id="a-propos" className="about" aria-labelledby="about-title">
          <div className="about-title">
            <p className="about-label">{t('À propos')}</p>
            <h2 id="about-title">
              Lucas{' '}
              <span className="about-name-end">
                Estrade.
                <span className="about-affiliations">
                  <a
                    className="about-affiliation-link"
                    href="https://www.epita.fr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('EPITA — nouvel onglet')}
                  >
                    <img
                      className="about-affiliation-logo"
                      src={epitaLogo}
                      alt="EPITA"
                      width="1924"
                      height="1310"
                      loading="lazy"
                    />
                  </a>
                  <a
                    className="about-affiliation-link"
                    href="https://www.epita.fr/diplome-ingenieur/cycle-ingenieur/les-majeures/#image"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('Majeure IMAGE — nouvel onglet')}
                  >
                    <img
                      className="about-affiliation-logo"
                      src={imageLogo}
                      alt={t('Majeure IMAGE')}
                      width="1084"
                      height="1084"
                      loading="lazy"
                    />
                  </a>
                </span>
              </span>
            </h2>
            <p className="about-role">
              {t('Élève ingénieur à EPITA · Majeure IMAGE')}
            </p>
            <p className="about-search">
              {t('Je suis actuellement à la recherche d’un stage de fin d’études de 6 mois à partir de février 2027 en ingénierie informatique, notamment en informatique graphique, traitement d’image et systèmes numériques, idéalement appliqués aux transports.')}
            </p>
            <PdfButton
              className="text-link"
              href={cvDocument}
              title={t('CV — Lucas Estrade')}
              onOpen={setSelected}
            >
              {t('Consulter mon CV')}
            </PdfButton>
          </div>
          <div className="about-copy">
            <p>
              {t('Curieux de plusieurs aspects de l’informatique, je suis surtout intéressé par la synthèse et le traitement d’image. Cet intérêt est aussi porté par mon appétence pour les arts visuels tels que la création vidéo (notamment le cinéma), les jeux vidéo ou encore les logos.')}
              <br />
              {t('Je suis également un grand passionné des transports en commun depuis mon enfance, notamment des bus dont je collectionne les maquettes, et des métros. En outre, j’aime beaucoup les sports de raquette, en particulier le tennis.')}
            </p>
          </div>
        </section>
        <SectionDivider from="cream" to="dark" />
        <footer id="contact" className="contact">
          <div className="contact-top">
            <span className="availability">
              <span className="status-dot" /> {t('Stage de fin d’études · Février 2027')}
            </span>
          </div>
          <a className="contact-heading" href="mailto:pclucas@outlook.fr">
            {t('Me contacter')}
            <Arrow diagonal />
          </a>
          <div className="contact-links">
            <div>
              <a
                href="https://github.com/omegalu-vsq"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow diagonal />
              </a>
              <a
                href="https://www.linkedin.com/in/lucas-estrade-blr/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <Arrow diagonal />
              </a>
              <a
                href="https://www.youtube.com/@omegalu"
                target="_blank"
                rel="noreferrer"
              >
                YouTube <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <img
              className="footer-wordmark"
              src="/wordmark-sofachrome.png"
              alt="robusto.studio"
            />
            <span className="footer-copyright">
              © {new Date().getFullYear()} Lucas Estrade
            </span>
            <a href="#">{t('Retour en haut ↑')}</a>
          </div>
        </footer>
      </main>
      <PreviewDialog selected={selected} onClose={() => setSelected(null)} />
    </>
  )
}

export default App
