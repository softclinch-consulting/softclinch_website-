import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PaperScene, { PaperFallback, type PaperState } from './PaperScene'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  { time: '08:00', period: 'AM', name: 'The Enquiry', figure: 'The original sheet', bg: '#FFD9C7', accent: '#92301e', id: 'enquiry', jump: 0 },
  { time: '09:00', period: 'AM', name: 'The Call', figure: 'The ringing phone', bg: '#FFC94D', accent: '#704313', id: 'call', jump: 2.64 },
  { time: '10:00', period: 'AM', name: 'The Conversation', figure: 'The connected thread', bg: '#8FD9B6', accent: '#17533b', id: 'conversation', jump: 5.76 },
]
const contact = 'mailto:hello@softclinch.com?subject=SoftClinch%20project%20inquiry'
const number = (i: number) => `0${i + 1}`
const pageGutter = 'px-[5.25vw] sm:px-[4.5vw]'

function FoldMark({ size = 28 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M1 20 30 2l-8 27-6.5-9.2L1 20Z" fill="#BD422A"/>
    <path d="M15.5 19.8 30 2l-19 23.4 4.5-5.6Z" fill="#792718"/>
    <path d="M1 20 30 2 15.5 19.8 1 20Z" fill="#E76A50"/>
  </svg>
}

function Clock({ hour }: { hour: number }) {
  return <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <circle cx="22" cy="22" r="19.5" fill="#fff6e9" stroke="#231d1a"/>
    <path d="M22 4.5v3m0 29v3m17.5-17.5h-3m-29 0h-3" stroke="#231d1a"/>
    <path d="M22 22V10" stroke="#a33220" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="M22 22V13" transform={`rotate(${hour * 30} 22 22)`} stroke="#231d1a" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="22" cy="22" r="1.65" fill="#231d1a"/>
  </svg>
}

export default function App() {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const anchorNodes = useRef<(HTMLDivElement | null)[]>([])
  const copy = useRef<(HTMLElement | null)[]>([])
  const state = useRef<PaperState>({ progress: 0, chapter: 0, pointerX: 0, pointerY: 0, still: false })
  const [chapter, setChapter] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const current = chapters[chapter]
  const still = reduced || paused

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!track.current || !stage.current) return
    const surface = stage.current
    const model = { value: 0 }
    const mix = chapters.slice(0,-1).map((entry, i) => gsap.utils.interpolate(entry.bg, chapters[i+1].bg))
    const sync = () => {
      const p = model.value
      const index = p < .25 ? 0 : p < .54 ? 1 : 2
      state.current.progress = p
      if (state.current.chapter !== index) {
        state.current.chapter = index
        setChapter(index)
      }
      const color = p < .39 ? mix[0](gsap.utils.clamp(0,1,(p - .18)/.13)) : mix[1](gsap.utils.clamp(0,1,(p - .48)/.14))
      surface.style.backgroundColor = state.current.still ? chapters[index].bg : color
      for (let i = 0; i < copy.current.length; i++) {
        const el = copy.current[i]
        if (!el) continue
        const edge = i === 0 ? .25-p : i === 1 ? Math.min(p-.25, .54-p) : p-.54
        const amount = state.current.still ? 1 : gsap.utils.clamp(0, 1, edge / .014)
        el.style.transform = `translateY(${(1-amount)*14}px)`
        el.style.opacity = `${.55 + amount * .45}`
      }
      state.current.refreshPaper?.()
    }
    const tween = gsap.to(model, {
      value: 1, ease: 'none', onUpdate: sync,
      scrollTrigger: { trigger: track.current, start: 'top top', end: () => `+=${Math.max(1, track.current!.offsetHeight - innerHeight)}`, scrub: true, invalidateOnRefresh: true },
    })
    const pointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch' && event.type !== 'pointerdown') return
      state.current.pointerX = event.clientX / innerWidth * 2 - 1
      state.current.pointerY = 1 - event.clientY / innerHeight * 2
    }
    const reset = () => { state.current.pointerX = 0; state.current.pointerY = 0 }
    window.addEventListener('pointermove', pointer, { passive: true })
    window.addEventListener('pointerdown', pointer, { passive: true })
    document.addEventListener('pointerleave', reset)
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('pointerdown', pointer)
      document.removeEventListener('pointerleave', reset)
    }
  }, [])

  useEffect(() => {
    state.current.still = still
    if (stage.current && still) stage.current.style.backgroundColor = chapters[state.current.chapter].bg
    state.current.refreshPaper?.()
  }, [still])

  function jump(event: React.MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    const target = anchorNodes.current[index]
    if (!target) return
    event.preventDefault()
    history.replaceState(null, '', `#${chapters[index].id}`)
    target.scrollIntoView({ behavior: still ? 'instant' : 'smooth' })
  }

  return <div ref={stage} className="min-h-screen bg-[#FFD9C7] text-[#251d19]">
    <a href="#story" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-[#251d19] px-5 py-3 text-white focus:translate-y-0">Skip to story</a>
    <header className={`pointer-events-none fixed inset-x-0 top-0 z-30 ${pageGutter}`}>
      <div className="relative flex h-[65px] items-center justify-between border-b border-[#251d19]/30 sm:h-[82px]">
        <a href="#enquiry" onClick={event => jump(event, 0)} aria-label="SoftClinch home" className="pointer-events-auto flex min-h-11 items-center gap-1.5 font-bold tracking-[-.065em] sm:gap-2">
          <FoldMark/><span className="text-[23px] sm:text-[29px]">SoftClinch<span className="text-[#9d3422]">.</span></span>
        </a>
        <span className="absolute left-1/2 hidden -translate-x-1/2 text-xs font-bold tracking-[.2em] uppercase md:block">Our Works <span className="px-2 text-[#873222]">/</span> Field Notes 001</span>
        <a href={contact} className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#251d19] px-3 text-sm font-semibold text-[#fffaf2] transition-colors hover:bg-[#603426] sm:gap-2 sm:px-5">Discuss Your Project <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
    </header>
    <main id="story" tabIndex={-1} ref={track} className="relative h-[900dvh]">
      {chapters.map(({id, jump: at}, i) => <div key={id} ref={node => { anchorNodes.current[i] = node }} id={id} className="pointer-events-none absolute h-px w-px" style={{top: `${at*100}dvh`}} aria-hidden="true"/>)}
      <div className="fixed inset-0 overflow-hidden">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-[11%] mx-auto h-[45%] w-[92%] lg:inset-x-auto lg:top-[9%] lg:right-[5%] lg:h-[82%] lg:w-[53%] ${ready && !failed ? 'invisible' : 'visible'}`}>
          <PaperFallback chapter={chapter}/>
        </div>
        {!failed && <PaperScene state={state} onReady={() => setReady(true)} onFailure={() => setFailed(true)}/>}
        <div className={`pointer-events-none absolute inset-x-0 top-[76px] z-10 flex items-center justify-between ${pageGutter} sm:top-[101px]`}>
          <span className="text-xs font-bold tracking-[.17em] uppercase" style={{color: current.accent}}>One Enquiry, Folded</span>
          <a href={`#${chapters[(chapter+1)%chapters.length].id}`} onClick={event => jump(event,(chapter+1)%chapters.length)} aria-label={`Story clock, ${current.time} AM. Go to ${chapters[(chapter+1)%chapters.length].time} AM`} className="pointer-events-auto flex min-h-11 items-center gap-2.5">
            <Clock hour={chapter + 8}/>
            <div className="text-right leading-none">
              <div className="text-base font-bold tabular-nums">{current.time} <span className="text-xs">{current.period}</span></div>
              <div className="mt-1 hidden text-xs font-semibold tracking-[.12em] uppercase sm:block">Local time</div>
            </div>
          </a>
        </div>
        <div className={`pointer-events-none absolute inset-x-0 bottom-[81px] z-10 flex h-[39%] items-center ${pageGutter} lg:inset-y-0 lg:h-auto`}>
          {chapters.map((entry, i) => <section key={entry.id} ref={node => {copy.current[i]=node}} aria-labelledby={`${entry.id}-title`} aria-hidden={chapter !== i} inert={chapter !== i} className={`absolute w-[89.5%] max-w-[720px] lg:w-[48%] ${chapter === i ? 'visible' : 'invisible'}`}>
            <div className="mb-3 flex items-center gap-2.5 text-xs font-bold tracking-[.155em] uppercase sm:mb-5" style={{color: entry.accent}}>
              <span className="inline-grid size-6 place-items-center rounded-full border border-current text-xs tabular-nums">{number(i)}</span>{entry.time} {entry.period}<span className="h-px w-5 bg-current"/> {entry.name}
            </div>
            {i === 0 ? <h1 id={`${entry.id}-title`} className="text-[clamp(32px,9.7vw,48px)] leading-[.94] font-bold tracking-[-.073em] lg:text-[clamp(57px,5.7vw,80px)]">We Turn Complex Business Requirements Into <span className="text-[#92301e]">Digital Solutions.</span></h1> :
              <h2 id={`${entry.id}-title`} className="text-[clamp(32px,9.7vw,48px)] leading-[.94] font-bold tracking-[-.073em] lg:text-[clamp(57px,5.7vw,80px)]">{i === 1 ? <>Intelligent Voice <span className="text-[#704313]">Conversations.</span></> : <>One Platform to Manage Every <span className="text-[#17533b]">Customer Conversation.</span></>}</h2>}
            <p className="mt-4 max-w-[335px] text-lg leading-[1.27] font-medium sm:mt-6">
              {i === 0 ? <>Follow one enquiry through a working day. <span className="block">Illustrative story.</span></> : i === 1 ? <>AI Voice Agent answers calls, qualifies leads and supports multiple languages.</> : <>Inaiwazhi brings an AI chatbot, team inbox and CRM into one workspace.</>}
            </p>
            {i === 2 && <a href="https://inaiwazhi.com/" className="pointer-events-auto mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#17533b] px-4 text-sm font-bold text-[#17533b] transition-colors hover:bg-[#17533b] hover:text-white sm:mt-4">Explore Inaiwazhi <ArrowUpRight size={16} aria-hidden="true"/></a>}
          </section>)}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[4.5%] bottom-[133px] hidden text-right lg:block">
          <div className="mb-2 ml-auto h-px w-12 bg-current opacity-45"/>
          <div className="text-xs font-bold tracking-[.17em] uppercase">Fig. {number(chapter)}</div>
          <div className="mt-1 text-base font-medium">{current.figure}</div>
        </div>
      </div>
    </main>
    <footer className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 ${pageGutter}`}>
      <div className="flex min-h-[68px] items-center justify-between gap-2 border-t border-[#251d19]/30 sm:min-h-[86px]">
        <a href={`#${chapters[(chapter+1)%chapters.length].id}`} onClick={event => jump(event,(chapter+1)%chapters.length)} className="pointer-events-auto group flex min-h-11 items-center gap-2 text-sm font-bold sm:gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-current transition-colors group-hover:bg-[#251d19] group-hover:text-white"><ArrowDown size={17} className={chapter===2 ? 'rotate-180' : ''} aria-hidden="true"/></span><span className="hidden sm:inline">{chapter === 2 ? 'Back to start' : 'Scroll to unfold'}</span>
          <span className="sr-only sm:hidden">{chapter === 2 ? 'Back to start' : 'Go to next chapter'}</span>
        </a>
        <nav aria-label="Story clock — jump to a chapter" className="pointer-events-auto flex items-center gap-1.5 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:gap-4">
          {chapters.map((entry,i) => <a href={`#${entry.id}`} onClick={event => jump(event,i)} key={entry.id} aria-label={`${entry.time} ${entry.period}: ${entry.name}`} aria-current={chapter === i ? 'location' : undefined} className="group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5 text-xs font-bold tabular-nums">
            <span className={`h-0.5 w-8 rounded-full transition-colors sm:w-14 ${chapter===i ? 'bg-[#8d3021]' : 'bg-[#251d19]/40 group-hover:bg-[#251d19]'}`}/>{entry.time}
          </a>)}
        </nav>
        <button type="button" aria-pressed={still} disabled={reduced} onClick={() => setPaused(!paused)} className="pointer-events-auto flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-current px-2.5 text-sm font-bold transition-colors hover:bg-[#251d19] hover:text-white disabled:hover:bg-transparent disabled:hover:text-current sm:px-4" aria-label={reduced ? 'Motion reduced by device preference' : paused ? 'Resume motion' : 'Pause motion'}>
          {still ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}<span className="hidden sm:inline">{reduced ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion'}</span>
        </button>
      </div>
    </footer>
  </div>
}
