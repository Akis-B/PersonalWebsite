import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { sections } from './sections'

const baseUrl = import.meta.env.BASE_URL
const assetPathPrefix = `${baseUrl}assets`
const name = 'Georgios Akis Bouzoulas'
const lettering = [
  { file: 'ee3f2cbf8e8c0e4c.svg', width: 99.923, height: 219.681, x: '15.20%', y: '54.03%', angle: -90.54 },
  { file: 'aca5b6514d8f434c.svg', width: 78.7035, height: 110.363, x: '43.22%', y: '36.37%', angle: -90.54 },
  { file: 'cb7810b1b3dd6f88.svg', width: 81.7631, height: 324.21, x: '77.65%', y: '35.40%', angle: -90.12 },
]
const textStyle = 'font-david text-[clamp(1.5rem,1.125rem+1.33vw,2.375rem)] leading-none font-normal not-italic'
const labelBox = 'h-[calc(2*var(--spacing-grid))] items-end'
const labelBaseline = 'block [text-box:trim-end_cap_alphabetic]'
const transition = 'transition-transform duration-[600ms] ease-out'
type ProjectEntry = {
  title: string
  description?: string
  href?: string
  pdf?: boolean
  descriptionWidth?: string
  video?: { src: string; label: string }
  doi?: string
}

const dataEntries: ProjectEntry[] = [
  {
    title: 'Quantitative Flow Analysis Using Bioluminescent Algae',
    description: 'I led a team of student researchers in developing a computer vision model that combines image masking and Particle Tracking Velocimetry (PTV) to reconstruct algae trajectories and estimate fluid velocities. Our work was also published in the American Physical Society’s 2026 Gallery of Fluid Motion.',
    descriptionWidth: 'max-w-[1041px]',
    video: { src: `${assetPathPrefix}/algae_foreground_mask_clean.mp4`, label: 'Algae tracking: original footage and cleaned foreground mask' },
    doi: 'https://doi.org/10.1103/APS.DFD.2026.GFM.V4422824',
  },
  {
    title: 'Housing Rights Initiative, Volunteer Data Analyst',
    description: 'I helped develop an internal tool that enabled staff to search approximately 5,000 housing-related conversations by semantic meaning and geographic location.',
  },
  {
    title: 'Random Roots, NYC Open Data Week 2026',
    description: 'I developed an interactive visualization tool using React and TypeScript that processes over one million rows of NYC Open Data, allowing users to explore relationships between environmental conditions and housing across New York City.',
    descriptionWidth: 'max-w-[1008px]',
    href: 'https://randomroots.vercel.app/',
  },
]

const financeEntries: ProjectEntry[] = [
  {
    title: 'International Finance Student Association',
    description: 'North America Regional Head & University Chapter President',
    href: 'https://lnkd.in/p/gk9Wbbt2',
  },
  {
    title: 'Quantum Approximate Optimization Algorithm for Portfolio Risk Analysis',
    description: 'I explored how quantum computing could help investors balance risk and return by solving portfolio selection problems that become increasingly difficult for traditional computers as the number of investment options grows.',
    href: `${baseUrl}documents/PH342_QAOA_Research_Poster.pdf`,
    pdf: true,
  },
  {
    title: 'Aurora Capital Management, Summer Analyst',
    description: 'I conducted equity research and built financial models to identify undervalued companies and inform investment decisions.',
  },
  {
    title: 'Global Case Competition at Harvard 2026',
    description: 'My team and I evaluated a potential merger between European defense giants Thales and Rheinmetall, ultimately recommending an alternative acquisition to strengthen Thales’ position in cybersecurity and AI.',
  },
]
const otherEntries: ProjectEntry[] = [
  { title: 'LinkedIn', href: 'https://www.linkedin.com/in/akis-bouzoulas/' },
]
type Section = (typeof sections)[number]
type PagePath = '/' | Section['path']

// Make may use an absolute asset CDN URL, but its navigation remains root-relative.
const routeBase = baseUrl.startsWith('/') ? baseUrl.replace(/\/$/, '') : ''

function pageHref(page: PagePath) {
  if (page === '/') return `${routeBase}/`
  return routeBase ? `${routeBase}${page}/` : page
}

function ProjectVideo({ src, label }: NonNullable<ProjectEntry['video']>) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="grid aspect-[36/11] min-h-16 w-[clamp(235px,24.87vw,376px)] max-w-full place-items-center bg-[#0b110d] text-paper">
      {failed ? (
        <figcaption className="px-3 py-2 text-center text-base leading-snug">
          Video couldn’t load. <a className="underline" href={src}>Open MP4</a>
        </figcaption>
      ) : (
        <video
          src={src}
          aria-label={label}
          controls
          playsInline
          preload="metadata"
          className="block aspect-[36/11] h-auto w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21412b]"
          onError={() => setFailed(true)}
        >
          <a href={src}>Open the algae tracking video (MP4)</a>
        </video>
      )}
    </figure>
  )
}

function ProjectDetails({ label, entries }: { label: string; entries: ProjectEntry[] }) {
  return (
    <section
      aria-label={label}
      className="ml-grid mt-[calc(var(--details-offset)-3*var(--section-row)-var(--section-lift))]
        grid max-w-[1090px] gap-[clamp(24px,2vw,30px)] pb-12 font-david
        text-[clamp(1.125rem,0.625rem+1.32vw,1.875rem)] leading-[1.25] font-normal wrap-break-word
        [--details-offset:calc(4*var(--spacing-grid))]
        md:leading-[1.12] lg:ml-[calc(2*var(--spacing-grid))] xl:leading-[1.08]
        [@media(min-width:768px)_and_(max-height:900px)]:[--details-offset:calc(3*var(--spacing-grid))]
        [@media(min-width:768px)_and_(max-height:900px)]:gap-[clamp(14px,2.65dvh,24px)]
        [@media(min-width:768px)_and_(max-height:900px)]:pb-[clamp(16px,3dvh,28px)]
        [@media(min-width:768px)_and_(max-height:900px)]:text-[clamp(1.125rem,min(0.625rem+1.32vw,0.5rem+2.1dvh),1.875rem)]"
    >
      {entries.map(({ title, description, href, pdf, descriptionWidth, video, doi }) => (
        <article key={title} className="min-w-0">
          <h3>
            {href ? (
              <a
                href={href}
                target={pdf ? '_blank' : undefined}
                rel={pdf ? 'noopener noreferrer' : undefined}
                className="relative inline-block underline decoration-1 underline-offset-4 after:absolute after:inset-x-0 after:bottom-0 after:h-11 after:content-['']"
              >
                {title}
                {pdf && <span className="sr-only"> (PDF, opens in a new tab)</span>}
              </a>
            ) : title}
          </h3>
          {description && <p className={`text-[#494949] ${descriptionWidth ?? ''}`}>{description}</p>}
          {(video || doi) && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
              {video && <ProjectVideo {...video} />}
              {doi && (
                <a
                  href={doi}
                  aria-label={`DOI for ${title}`}
                  className="inline-flex min-h-11 min-w-11 items-center gap-1.5 text-base text-[#21412b] underline decoration-1 underline-offset-4"
                >
                  DOI
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12 12 4M5 4h7v7" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </section>
  )
}

function Wordmark() {
  const [failed, setFailed] = useState(false)

  return (
    <span className="relative block min-h-11 w-full @container">
      <span className="relative grid aspect-[725.46/110.966] min-h-11 items-center">
        {failed ? (
          <span className="font-david text-[clamp(20px,5vw,48px)]">{name}</span>
        ) : (
          <>
            <span className="sr-only">{name}</span>
            {lettering.map(({ file, width, height, x, y, angle }) => (
              <img
                key={file}
                src={`${assetPathPrefix}/${file}`}
                alt=""
                width={width}
                height={height}
                onError={() => setFailed(true)}
                className="pointer-events-none absolute block max-w-none"
                style={{
                  width,
                  height,
                  left: x,
                  top: y,
                  translate: '-50% -50%',
                  transform: `rotate(${angle}deg) scaleX(-1)`,
                  scale: 'calc(100cqw / 725.46px)',
                }}
              />
            ))}
          </>
        )}
      </span>
    </span>
  )
}

function readPage(): PagePath {
  const pathname = window.location.pathname
  const relativePath = routeBase && pathname.startsWith(`${routeBase}/`)
    ? pathname.slice(routeBase.length)
    : pathname
  const path = relativePath.replace(/\/index\.html$/, '').replace(/\/$/, '')
  return sections.find((section) => section.path === path)?.path ?? '/'
}

export default function App() {
  const [path, setPath] = useState(readPage)
  const section = sections.find((item) => item.path === path)
  const homeHeading = useRef<HTMLHeadingElement>(null)
  const sectionHeading = useRef<HTMLHeadingElement>(null)
  const previousPath = useRef(path)
  const homeLinks = useRef<Partial<Record<Section['path'], HTMLAnchorElement>>>({})
  const hasNavigated = useRef(false)
  const restoreMenuFocus = useRef(false)

  useEffect(() => {
    function syncPage() {
      hasNavigated.current = true
      restoreMenuFocus.current = false
      setPath(readPage())
    }
    window.addEventListener('popstate', syncPage)
    return () => window.removeEventListener('popstate', syncPage)
  }, [])

  useEffect(() => {
    document.title = section ? `${section.label} — ${name}` : name
    if (hasNavigated.current) {
      const target = section
        ? sectionHeading.current
        : restoreMenuFocus.current && previousPath.current !== '/'
          ? homeLinks.current[previousPath.current] ?? homeHeading.current
          : homeHeading.current
      target?.focus({ preventScroll: true })
    }
    previousPath.current = path
  }, [path, section])

  function openPage(to: PagePath) {
    if (readPage() === to) return
    window.history.pushState(null, '', pageHref(to))
    hasNavigated.current = true
    setPath(to)
    window.scrollTo(0, 0)
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>, to: PagePath) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    restoreMenuFocus.current = event.detail === 0
    openPage(to)
  }

  return (
    <main className="min-h-dvh overflow-clip bg-paper text-black
      bg-[image:linear-gradient(to_right,var(--color-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-grid-line)_1px,transparent_1px)]
      bg-size-[var(--spacing-grid)_var(--spacing-grid)] bg-left-top
      [--page-inset:max(var(--spacing-grid),round(10.19vw,var(--spacing-grid)))]
      [--label-inset:max(var(--spacing-grid),round(3.98vw,var(--spacing-grid)))]
      [--wordmark-width:min(79.62vw,calc(100vw-2*var(--page-inset)-var(--label-inset)))]
      md:[--wordmark-width:min(47.98vw,725.46px)]
      [--wordmark-height:max(44px,calc(var(--wordmark-width)*110.966/725.46))]
      [--wordmark-top:round(22.3dvh,var(--spacing-grid))]
      [--menu-gap:calc(round(up,max(calc(42.464dvh-var(--wordmark-top)-var(--spacing-grid)),calc(var(--wordmark-height)+26px)),var(--spacing-grid))-var(--wordmark-height))]
      [--section-row:round(clamp(64px,9.165dvh,90px),var(--spacing-grid))]
      [--section-lift:round(15.275dvh,var(--spacing-grid))]
      pl-[calc(var(--page-inset)+var(--label-inset))] pr-(--page-inset) pt-(--wordmark-top)">
      <header className={`relative w-(--wordmark-width) max-w-full
        [--ink-baseline:calc(var(--wordmark-height)*0.3637+var(--wordmark-width)*0.0505)]
        top-[calc(round(var(--ink-baseline),var(--spacing-grid))-var(--ink-baseline))]
        ${transition} ${section ? 'translate-y-[calc(round(9.16dvh,var(--spacing-grid))-var(--wordmark-top))]' : ''}`}>
        <h1 ref={homeHeading} tabIndex={section ? undefined : -1} className="focus:outline-none">
          {section ? (
            <a
              href={pageHref('/')}
              aria-label={`${name} — Home`}
              onClick={(event) => navigate(event, '/')}
              className="block min-h-11"
            >
              <Wordmark />
            </a>
          ) : (
            <Wordmark />
          )}
        </h1>
      </header>

      <div
        role={section ? undefined : 'navigation'}
        aria-label={section ? undefined : 'Sections'}
        className={`mt-[calc(var(--menu-gap)-var(--spacing-grid))] grid auto-rows-(--section-row) ${textStyle}`}
      >
        {sections.map((item, index) => {
          const active = path === item.path
          const exiting = !!section && !active
          return (
            <div
              key={item.path}
              aria-hidden={exiting || undefined}
              className={`transition-[translate,visibility] duration-[600ms] ease-out ${exiting ? 'invisible' : 'visible'}`}
              style={{
                translate: active
                  ? `0 calc(-1 * var(--section-lift) - ${index} * var(--section-row))`
                  : exiting
                    ? `0 max(${section.exitDistance}px, ${section.exitDistance / 9.82}dvh)`
                    : '0 0px',
              }}
            >
              {active ? (
                <h2 ref={sectionHeading} tabIndex={-1} className={`flex focus:outline-none ${labelBox}`}>
                  <span className={labelBaseline}>{item.label}</span>
                </h2>
              ) : exiting ? (
                <span className={`flex ${labelBox}`}><span className={labelBaseline}>{item.label}</span></span>
              ) : (
                <a
                  ref={(link) => { homeLinks.current[item.path] = link ?? undefined }}
                  href={pageHref(item.path)}
                  onClick={(event) => navigate(event, item.path)}
                  className={`inline-flex min-w-11 hover:underline decoration-1 underline-offset-4 ${labelBox}`}
                >
                  <span className={labelBaseline}>{item.label}</span>
                </a>
              )}
            </div>
          )
        })}
      </div>
      {path === '/data' && <ProjectDetails label="Data experience and projects" entries={dataEntries} />}
      {path === '/finance' && <ProjectDetails label="Finance experience and projects" entries={financeEntries} />}
      {path === '/other' && <ProjectDetails label="Other links" entries={otherEntries} />}
    </main>
  )
}
