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

const isDataPage = () => window.location.pathname.replace(/\/$/, '') === '/data'

export default function App() {
  const [showData, setShowData] = useState(isDataPage)
  const dataHeading = useRef<HTMLHeadingElement>(null)
  const dataLink = useRef<HTMLAnchorElement>(null)
  const hasNavigated = useRef(false)

  useEffect(() => {
    function syncPage() {
      hasNavigated.current = true
      setShowData(isDataPage())
    }
    window.addEventListener('popstate', syncPage)
    return () => window.removeEventListener('popstate', syncPage)
  }, [])

  useEffect(() => {
    document.title = showData ? `Data — ${name}` : name
    if (hasNavigated.current) {
      const target = showData ? dataHeading.current : dataLink.current
      target?.focus({ preventScroll: true })
    }
  }, [showData])

  function navigate(event: MouseEvent<HTMLAnchorElement>, to: '/' | '/data') {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState(null, '', to)
    hasNavigated.current = true
    setShowData(to === '/data')
    window.scrollTo(0, 0)
  }

  return (
    <main className="min-h-dvh overflow-clip bg-paper px-[10.19%] pt-[22.3dvh] text-black [--wordmark-width:79.62vw] md:[--wordmark-width:min(47.98vw,725.46px)]">
      <header className={`relative w-(--wordmark-width) max-w-full ${transition} ${showData ? '-translate-y-[13.14dvh]' : ''}`}>
        <h1>
          {showData ? (
            <a href="/" aria-label={`${name} — Home`} onClick={(event) => navigate(event, '/')} className="block min-h-11">
              <Wordmark />
            </a>
          ) : (
            <Wordmark />
          )}
        </h1>
      </header>

      <div className={`ml-[5%] mt-[max(26px,calc(20.164dvh-max(44px,var(--wordmark-width)*0.15296)))] ${textStyle}`}>
        <div className={`min-h-[clamp(64px,9.165dvh,90px)] ${transition} ${showData ? '-translate-y-[15.275dvh]' : ''}`}>
          {showData ? (
            <h2 ref={dataHeading} tabIndex={-1}>Data</h2>
          ) : (
            <a
              ref={dataLink}
              href="/data"
              onClick={(event) => navigate(event, '/data')}
              className="inline-block min-h-11 min-w-11 hover:underline decoration-1 underline-offset-4"
            >
              Data
            </a>
          )}
        </div>
        <ul
          aria-hidden={showData}
          className={`relative grid auto-rows-[clamp(64px,9.165dvh,90px)] transition-[transform,visibility] duration-[600ms] ease-out ${showData ? 'invisible translate-y-[max(510px,52dvh)]' : 'visible'}`}
        >
          {['Finance', 'Other'].map((label) => <li key={label}>{label}</li>)}
        </ul>
      </div>
    </main>
  )
}
