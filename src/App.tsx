import { useEffect, useRef, useState, type MouseEvent } from 'react'

const assetPathPrefix = '/assets'
const name = 'Georgios Akis Bouzoulas'
const lettering = [
  { file: 'ee3f2cbf8e8c0e4c.svg', width: 99.923, height: 219.681, x: '15.20%', y: '54.03%', angle: -90.54 },
  { file: 'aca5b6514d8f434c.svg', width: 78.7035, height: 110.363, x: '43.22%', y: '36.37%', angle: -90.54 },
  { file: 'cb7810b1b3dd6f88.svg', width: 81.7631, height: 324.21, x: '77.65%', y: '35.40%', angle: -90.12 },
]
const textStyle = 'font-david text-[42px] leading-[normal] font-normal not-italic'
const transition = 'transition-transform duration-[600ms] ease-out'
const sections = [
  { path: '/data', label: 'Data', exitDistances: [0, 510, 510] },
  { path: '/finance', label: 'Finance', exitDistances: [600, 0, 600] },
  { path: '/other', label: 'Other', exitDistances: [820, 510, 0] },
] as const
type Section = (typeof sections)[number]
type PagePath = '/' | Section['path']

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
  const path = window.location.pathname.replace(/\/$/, '')
  return sections.find((section) => section.path === path)?.path ?? '/'
}

export default function App() {
  const [path, setPath] = useState(readPage)
  const section = sections.find((item) => item.path === path)
  const sectionHeading = useRef<HTMLHeadingElement>(null)
  const previousPath = useRef(path)
  const homeLinks = useRef<Partial<Record<Section['path'], HTMLAnchorElement>>>({})
  const hasNavigated = useRef(false)
  const dragStart = useRef<{ id: number; x: number; y: number } | null>(null)

  useEffect(() => {
    function syncPage() {
      hasNavigated.current = true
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
        : homeLinks.current[previousPath.current === '/' ? '/data' : previousPath.current]
      target?.focus({ preventScroll: true })
    }
    previousPath.current = path
  }, [path, section])

  function openPage(to: PagePath) {
    if (readPage() === to) return
    window.history.pushState(null, '', to)
    hasNavigated.current = true
    setPath(to)
    window.scrollTo(0, 0)
  }

  function navigate(event: MouseEvent<HTMLAnchorElement>, to: PagePath) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    openPage(to)
  }

  return (
    <main className="min-h-dvh overflow-clip bg-paper bg-[image:linear-gradient(to_right,#e6dfd7_1px,transparent_1px),linear-gradient(to_bottom,#e6dfd7_1px,transparent_1px)] bg-size-[24px_24px] bg-center px-[10.19%] pt-[22.3dvh] text-black [--wordmark-width:79.62vw] md:[--wordmark-width:min(47.98vw,725.46px)]">
      <header className={`relative w-(--wordmark-width) max-w-full ${transition} ${section ? path === '/finance' ? '-translate-y-[13.03dvh]' : '-translate-y-[13.14dvh]' : ''}`}>
        <h1>
          {section ? (
            <a
              href="/"
              aria-label={`${name} — Home`}
              onClick={(event) => navigate(event, '/')}
              className={`block min-h-11 ${path === '/other' ? 'touch-none select-none' : ''}`}
              draggable={path === '/other' ? false : undefined}
              onPointerDown={(event) => {
                if (path !== '/other' || !event.isPrimary || event.button !== 0) return
                dragStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
                if (event.isTrusted) event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerCancel={() => { dragStart.current = null }}
              onPointerUp={(event) => {
                const start = dragStart.current
                dragStart.current = null
                if (start?.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 24) {
                  openPage('/')
                }
              }}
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
        className={`ml-[5%] mt-[max(26px,calc(20.164dvh-max(44px,var(--wordmark-width)*0.15296)))] grid auto-rows-(--section-row) [--section-row:clamp(64px,9.165dvh,90px)] ${textStyle}`}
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
                  ? `0 calc(-15.275dvh - ${index} * var(--section-row))`
                  : exiting
                    ? `0 max(${section.exitDistances[index]}px, ${section.exitDistances[index] / 9.82}dvh)`
                    : '0 0px',
              }}
            >
              {active ? (
                <h2 ref={sectionHeading} tabIndex={-1}>{item.label}</h2>
              ) : exiting ? (
                <span>{item.label}</span>
              ) : (
                <a
                  ref={(link) => { homeLinks.current[item.path] = link ?? undefined }}
                  href={item.path}
                  onClick={(event) => navigate(event, item.path)}
                  className="inline-block min-h-11 min-w-11 hover:underline decoration-1 underline-offset-4"
                >
                  {item.label}
                </a>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}
