import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronRight, Flame, Footprints, Heart, Menu, Search, Shirt, ShoppingBag, UserRound, Plus, Minus, SlidersHorizontal, Truck, RotateCcw, ShieldCheck, Watch, ZoomIn, Check, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blankAddress, categories, demoOrders, lineKey, money, pricing, products, slug, type Address, type Coupon, type Line, type Order, type Product, type Profile } from './commerce'
import { btn, eyebrow, Field, icon, input, Modal, outline, PageHeading, panel, Photo, Price, title, wrap } from './ui'
import { Admin, Customer } from './portals'

gsap.registerPlugin(ScrollTrigger)
const shop = (category = '') => `#/shop${category ? `/${slug(category)}` : ''}`
const pdp = (p: Product) => `#/product/${p.id}`
const go = (path: string) => { window.location.hash = path }
const bagKey = 'ABYRO demo'
function useDemo<T,>(name: string, initial: T) {
  const key = `${bagKey}:${name}`
  const [state, setState] = useState<T>(() => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : initial } catch { return initial } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* Browser storage may be unavailable. */ } }, [key, state])
  return [state, setState] as const
}
const services = [
  { icon: Truck, title: 'Complimentary delivery', detail: 'On orders over ₹2,999' },
  { icon: RotateCcw, title: 'Easy returns', detail: '14-day returns on eligible items' },
  { icon: ShieldCheck, title: 'Simulated checkout', detail: 'No payment details collected' },
]
const studioRail = [
  { title: 'Shirts', id: 'linen' }, { title: 'T-Shirts', glyph: Shirt }, { title: 'Jeans', id: 'denim' },
  { title: 'Jackets', id: 'jacket' }, { title: 'Formal Wear', id: 'trouser' }, { title: 'Footwear', glyph: Footprints },
  { title: 'Accessories', glyph: Watch }, { title: 'Perfumes', id: 'perfume' }, { title: 'New Arrivals', id: 'shirt' },
  { title: 'Ethnic Wear', glyph: Shirt },
]

function Brand() {
  return <a href="#/" aria-label="ABYRO home" className="inline-flex min-h-11 shrink-0 items-center gap-2 sm:gap-3">
    <svg className="h-8 w-8 shrink-0 sm:h-11 sm:w-11" viewBox="0 0 52 50" fill="currentColor" aria-hidden="true"><path d="M24 2h8l20 46H39L24 13l-8 17-5 2L24 2Z"/><path d="M1 48c2-12 9-19 17-19 4 0 9 2 12 6-8-3-13-1-16 4l-6 9H1Zm0 0c2-2 5-3 8-4l-2 4H1Z"/></svg>
    <span className="grid gap-0.5"><span className="font-display text-2xl leading-none sm:text-[36px]">ABYRO</span><span className="hidden text-[.75rem] leading-none font-semibold tracking-[.055em] sm:block">DRESS BEYOND ORDINARY</span></span>
  </a>
}

type CardProps = { p: Product; saved: boolean; toggle: (id: string) => void; quick: (p: Product) => void; mode?: 'standard' | 'editorial' | 'featured' }
function Card({ p, saved, toggle, quick, mode = 'standard' }: CardProps) {
  return <article className={`${mode === 'featured' ? 'bg-almond p-3' : ''} group min-w-0`}><div className={`relative overflow-hidden bg-almond ${mode === 'editorial' ? 'aspect-[5/4]' : 'aspect-[4/5]'}`}><a href={pdp(p)} className="block h-full w-full"><Photo src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></a><span className={`pointer-events-none absolute top-3 left-2 px-2 py-1.5 text-xs font-bold tracking-[.07em] sm:left-3 ${mode === 'featured' ? 'bg-espresso text-cream' : 'bg-cream text-espresso'}`}>{p.label}</span><button type="button" aria-label={`${saved ? 'Remove from' : 'Add to'} wishlist: ${p.name}`} aria-pressed={saved} onClick={() => toggle(p.id)} className={`${icon} absolute top-2 right-2 rounded-full bg-cream/95 hover:bg-almond`}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button></div><div className="pt-3"><p className="text-sm text-mocha">{p.category}</p><a className="block py-1 font-display text-lg leading-tight hover:underline sm:text-xl" href={pdp(p)}>{p.name}</a><Price product={p}/><div className="mt-2 flex flex-wrap items-center justify-between gap-x-2"><div className="flex gap-1.5">{p.colors.map(c => <span key={c.name} title={c.name} aria-label={c.name} className="size-3.5 rounded-full ring-1 ring-espresso/20 ring-offset-2 ring-offset-cream" style={{ background: c.hex }}/>)}</div><button disabled={!p.stock} onClick={() => quick(p)} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline"><Plus size={14}/> {p.stock ? 'Quick Add' : 'Sold out'}</button></div></div></article>
}
function StudioProduct({ p, add }: { p: Product; add: (line: Line) => boolean }) {
  const [size, setSize] = useState(p.variants.find(v => v.size === 'M')?.size ?? p.variants[0]?.size)
  const [color, setColor] = useState(p.colors[0]?.name)
  const chosen = p.colors.find(c => c.name === color)
  return <aside className="relative rounded-[24px] border border-cream/65 bg-almond/85 p-4 shadow-[0_12px_34px_#351c1224] backdrop-blur-md xl:p-5">
    <div className="mb-3 flex items-center justify-between gap-2"><span className="rounded-full bg-espresso px-3 py-1 text-xs font-semibold tracking-wide text-cream">{p.label === 'NEW ARRIVAL' ? 'New' : 'Best seller'}</span><a href={pdp(p)} aria-label={`View ${p.name}`} className={`${icon} -my-2 rounded-full`}><ArrowUpRight size={19}/></a></div>
    <div className="grid grid-cols-[1.4fr_1fr] gap-2">
      <div className="min-w-0"><a href={pdp(p)} className="block text-lg leading-tight font-bold hover:underline">{p.name}</a><p className="mt-1 mb-3 text-sm text-mocha">{p.fit}</p><Price product={p} size={size}/></div>
      <a href={pdp(p)} className="row-span-2 flex min-h-[110px] self-stretch overflow-hidden rounded-xl bg-almond"><Photo eager src={chosen?.image || p.image} alt={p.name} className="size-full object-cover object-center transition hover:scale-105"/></a>
      <div className="flex flex-wrap items-center gap-0.5">{p.colors.map(c => <button key={c.name} aria-pressed={color === c.name} aria-label={`Colour: ${c.name}`} onClick={() => setColor(c.name)} className="grid size-11 place-items-center rounded-full"><span className={`size-5 rounded-full ${color === c.name ? 'ring-2 ring-espresso ring-offset-2 ring-offset-almond' : 'ring-1 ring-mocha'}`} style={{background:c.hex}}/></button>)}<span className="text-sm text-mocha">{color}</span></div>
    </div>
    <div className="mt-1 flex flex-wrap gap-1" role="group" aria-label="Select size">{p.variants.map(v => <button key={v.size} aria-pressed={v.size === size} onClick={() => setSize(v.size)} className={`min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold ${size === v.size ? 'bg-espresso text-cream' : 'bg-mocha/12 hover:bg-mocha/20'}`}>{v.size}</button>)}</div>
    <button disabled={!p.stock || !size || !color} onClick={() => add({ id:p.id,size,color,quantity:1 })} className={`${btn} mt-3 rounded-full tracking-normal`}><ShoppingBag size={16}/> {p.stock ? 'Add to Cart' : 'Sold out'}</button>
  </aside>
}
function CategoryRail({ catalogue }: { catalogue: Product[] }) {
  const rail = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(4)
  function shift(direction: number) {
    const next = (active + direction + studioRail.length) % studioRail.length
    setActive(next)
    const track = rail.current, target = track?.children[next] as HTMLElement | undefined
    if (track && target) {
      const left = track.scrollLeft + target.getBoundingClientRect().left - track.getBoundingClientRect().left - (track.clientWidth - target.clientWidth) / 2
      track.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }
  return <nav aria-label="Shop by category" className="relative z-10 border-t border-cream/55 bg-almond/50 backdrop-blur-md">
    <div className="mx-auto grid max-w-[1720px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-2 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:gap-6 lg:px-9">
      <button className={`${icon} rounded-full bg-espresso text-cream hover:bg-mocha`} onClick={() => shift(-1)} aria-label="Previous category"><ArrowLeft size={19}/></button>
      <div ref={rail} className="flex min-w-0 snap-x gap-2 overflow-x-auto p-2 [scrollbar-width:none] sm:gap-3">
        {studioRail.map(({title,id,glyph: Glyph},i) => {
          const p = catalogue.find(item => item.id === id)
          return <a key={title} href={shop(title)} onFocus={() => setActive(i)} onMouseEnter={() => setActive(i)} className={`group flex min-h-[111px] w-[108px] shrink-0 snap-center flex-col items-center justify-center gap-1 rounded-2xl border bg-gradient-to-b from-almond/85 to-almond/60 px-2 py-2 text-center text-sm font-semibold shadow-[0_4px_12px_#351c1220] transition sm:min-h-[126px] sm:w-[128px] xl:w-[calc((100%-5.25rem)/8)] ${i===active ? 'border-cream ring-2 ring-cream shadow-[0_0_15px_#f8f2e9]' : 'border-cream/45'}`}>{p ? <Photo src={p.image} alt="" eager className="h-[66px] w-[70px] rounded-lg object-cover transition group-hover:scale-105 sm:h-[81px] sm:w-[85px]"/> : Glyph && <span className="grid h-[66px] place-items-center sm:h-[81px]"><Glyph strokeWidth={1.25} size={44} className="text-mocha"/></span>}<span>{title}</span></a>
        })}
      </div>
      <button className={`${icon} rounded-full bg-espresso text-cream hover:bg-mocha`} onClick={() => shift(1)} aria-label="Next category"><ArrowRight size={19}/></button>
    </div>
  </nav>
}
function Home({ catalogue, renderCard, add }: { catalogue: Product[]; renderCard: (p: Product, mode?: CardProps['mode']) => ReactNode; add: (line: Line) => boolean }) {
  const scope = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const move = useRef<((x: number, y: number) => void) | null>(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!stage.current) return
      const x = gsap.quickTo(stage.current, 'x', { duration: .65 }), y = gsap.quickTo(stage.current, 'y', { duration: .65 })
      move.current = (nx, ny) => { x(nx); y(ny) }
      gsap.to('.studio-scroll', { y: 28, scrollTrigger: { trigger: '.studio-scroll', start: 'top top', end: 'bottom top', scrub: .8 } })
      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach(el => gsap.from(el, { y: 14, opacity: .6, duration: .65, scrollTrigger: { trigger: el, start: 'top 95%' } }))
      return () => { move.current = null }
    }, scope)
    return () => mm.revert()
  }, [])
  function parallax(e: MouseEvent<HTMLElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    move.current?.(((e.clientX - box.left) / box.width - .5) * 16, ((e.clientY - box.top) / box.height - .5) * 12)
  }
  return <div ref={scope}>
    <section onMouseMove={parallax} onMouseLeave={() => move.current?.(0,0)} className="relative isolate overflow-hidden bg-almond">
      <div className="studio-scroll pointer-events-none absolute inset-x-0 top-0 hidden h-full lg:block" aria-hidden="true"><div ref={stage} className="absolute -inset-3"><img src="/editorial/studio.png" alt="" fetchPriority="high" className="size-full object-cover object-center"/></div><div className="absolute inset-0 bg-[linear-gradient(90deg,#eaddca63,transparent_52%)]"/></div>
      <div className="relative mx-auto grid max-w-[1720px] items-center gap-5 px-5 pt-[106px] pb-5 sm:px-10 lg:min-h-[clamp(580px,45.5vw,795px)] lg:grid-cols-[1fr_25%] lg:gap-0 lg:px-[4.5%] lg:pt-[100px] lg:pb-12">
        <div className="relative z-10 lg:-mt-8">
          <p className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-cream bg-almond/75 px-3 py-1.5 text-sm font-bold shadow-sm"><Flame size={17} className="fill-mocha text-espresso"/> Trending Now</p>
          <h1 className="font-display leading-[.95] tracking-[-.055em]"><span className="block text-[clamp(1.9rem,4.05vw,4.6rem)] font-normal">DRESS BEYOND</span><em className="block text-[clamp(3rem,7.1vw,8.3rem)] font-semibold">ORDINARY.</em></h1>
          <p className="mt-4 max-w-[40ch] text-base leading-snug lg:text-[clamp(1rem,1.35vw,1.45rem)]">Discover a new expression of modern men's fashion.</p>
          <a href={shop()} className={`${btn} mt-6 min-h-13 rounded-full px-6 text-base tracking-normal shadow-md`}>Explore Collection <ArrowRight size={20}/></a>
        </div>
        <div className="relative -mx-5 aspect-[1.6] overflow-hidden sm:-mx-10 lg:hidden"><Photo src="/editorial/studio.png" alt="Floating cream overshirt and tailored trousers in a sandstone studio" eager className="size-full object-cover object-[64%_center]"/></div>
        <div className="relative z-10 w-full max-w-sm self-center lg:justify-self-end">{catalogue.find(p => p.id === 'shirt') && <StudioProduct p={catalogue.find(p => p.id === 'shirt')!} add={add}/>}</div>
        <button onClick={() => document.getElementById('the-edit')?.scrollIntoView({ behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} className="absolute bottom-5 left-[4.5%] hidden min-h-11 items-center gap-3 text-sm font-semibold hover:underline lg:inline-flex"><span className="grid h-10 w-7 place-items-center rounded-full border-2 border-espresso"><ArrowDown size={16}/></span> Scroll to Explore</button>
      </div>
      <CategoryRail catalogue={catalogue}/>
    </section>
    <section id="the-edit" className={`${wrap} pt-11 pb-14 sm:pt-13`}><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className={eyebrow}>01 / THE COLLECTION</p><h2 className={`${title} mt-2`}>The ABYRO Edit</h2></div><a href={shop()} className="inline-flex min-h-11 items-center gap-2 border-b border-espresso/35 text-sm font-semibold tracking-[.08em] hover:border-espresso">VIEW ALL PRODUCTS <ArrowUpRight size={15}/></a></div><div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-5">{catalogue.slice(0,4).map(p => renderCard(p))}</div></section>
    <section className="border-y border-espresso/15 bg-almond"><div className={`${wrap} editorial-reveal grid items-center gap-7 py-10 md:grid-cols-[1.25fr_.75fr] md:py-14`}><div><p className={eyebrow}>02 / STYLE NOTES</p><h2 className={`${title} mt-3`}>After dark.</h2><p className="mt-4 max-w-md leading-7 text-mocha">A stand-collar jacket, straight-leg indigo denim and a warm cedar fragrance for evenings that run late.</p><a href={shop('Best Sellers')} className={`${btn} mt-6`}>EXPLORE BEST SELLERS <ArrowUpRight size={16}/></a></div><div className="grid grid-cols-2 items-start gap-3">{catalogue.slice(4).map((p, i) => renderCard(p, i ? 'featured' : 'editorial'))}</div></div></section>
  </div>
}

function Collection({ catalogue, category, search, renderCard }: { catalogue: Product[]; category: string; search: string; renderCard: (p: Product) => ReactNode }) {
  const [sort, setSort] = useState('Featured'), [size, setSize] = useState(''), [color, setColor] = useState(''), [min, setMin] = useState(''), [max, setMax] = useState(''), [filter, setFilter] = useState(false)
  const heading = categories.find(c => slug(c) === category) ?? 'All Collections'
  const catalogueMatch = catalogue.filter(p => heading === 'All Collections' || (heading === 'New Arrivals' ? p.label === 'NEW ARRIVAL' : heading === 'Best Sellers' ? p.label === 'BEST SELLER' : [p.category, ...p.tags].includes(heading)))
  const variantOptions = [...new Set(catalogueMatch.flatMap(p => p.variants.map(v => v.size)))]
  const colorOptions = [...new Set(catalogueMatch.flatMap(p => p.colors.map(c => c.name)))]
  const amount = (p: Product) => pricing(p, size || undefined).price
  const results = catalogueMatch.filter(p => (!search || `${p.name} ${p.category} ${p.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase())) && (!size || p.variants.some(v => v.size === size)) && (!color || p.colors.some(c => c.name === color)) && (!min || amount(p) >= +min) && (!max || amount(p) <= +max)).sort((a,b) => sort === 'Price: low to high' ? amount(a)-amount(b) : sort === 'Price: high to low' ? amount(b)-amount(a) : sort === 'Name' ? a.name.localeCompare(b.name) : 0)
  return <section className={`${wrap} py-10 sm:py-14`}><PageHeading label="The ABYRO collection" heading={search ? `Search: ${search}` : heading}/><nav aria-label="Collection categories" className="flex flex-wrap gap-x-4 border-y border-espresso/15 py-1"><a className={`inline-flex min-h-11 items-center text-sm ${!category ? 'font-bold underline' : ''}`} href={shop()}>View all</a>{categories.map(c => <a key={c} aria-current={heading === c ? 'page' : undefined} className={`inline-flex min-h-11 items-center text-sm hover:underline ${heading === c ? 'font-bold underline' : ''}`} href={shop(c)}>{c}</a>)}</nav><div className="my-5 flex flex-wrap items-center gap-3"><button aria-expanded={filter} className={outline} onClick={() => setFilter(!filter)}><SlidersHorizontal size={16}/> Filters</button><p aria-live="polite" className="mr-auto text-sm text-mocha">{results.length} {results.length === 1 ? 'piece' : 'pieces'}</p><label className="flex items-center gap-2 text-sm">Sort <select className={input} value={sort} onChange={e => setSort(e.target.value)}>{['Featured','Price: low to high','Price: high to low','Name'].map(s => <option key={s}>{s}</option>)}</select></label></div>{filter && <div className={`${panel} mb-5 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:items-end`}><Field label="Min price"><input className={input} type="number" min="0" value={min} onChange={e => setMin(e.target.value)}/></Field><Field label="Max price"><input className={input} type="number" min="0" value={max} onChange={e => setMax(e.target.value)}/></Field><Field label="Size"><select className={input} value={size} onChange={e => setSize(e.target.value)}><option value="">All sizes</option>{variantOptions.map(v => <option key={v}>{v}</option>)}</select></Field><Field label="Colour"><select className={input} value={color} onChange={e => setColor(e.target.value)}><option value="">All colours</option>{colorOptions.map(c => <option key={c}>{c}</option>)}</select></Field><button className={outline} onClick={() => { setSize('');setColor('');setMin('');setMax('') }}>Reset filters</button></div>}{results.length ? <div className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">{results.map(renderCard)}</div> : <div className={panel}><p className="mb-4">{catalogueMatch.length ? 'No pieces match your filters.' : 'No pieces in this collection yet.'}</p><a className={outline} href={shop()}>Browse the collection</a></div>}</section>
}

function Choices({ p, add, buy, compact = false }: { p: Product; add: (line: Line) => boolean; buy?: (line: Line) => void; compact?: boolean }) {
  const [size, setSize] = useState(p.category === 'Perfumes' ? p.variants[0]?.size : ''), [color, setColor] = useState(p.colors[0]?.name), [quantity, setQuantity] = useState(1), [guide, setGuide] = useState(false), [error, setError] = useState('')
  const date = (days: number) => new Date(Date.now() + days * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  const submit = (direct: boolean) => { if (!size) return setError('Choose a size to continue.'); const line = { id: p.id, size, color, quantity }; if (direct && buy) buy(line); else if (!add(line)) setError('There isn’t enough stock for that quantity.') }
  return <div className="space-y-4"><div><Price product={p} size={size} large={!compact}/><p className="mt-1 text-sm text-mocha">Inclusive of all taxes.</p></div><div><p className="text-sm font-semibold">Colour: {color}</p><div className="mt-1 flex flex-wrap gap-2">{p.colors.map(c => <button key={c.name} aria-label={c.name} aria-pressed={color === c.name} onClick={() => {setColor(c.name); window.dispatchEvent(new CustomEvent('abyro-color', { detail: c.image || p.image }))}} className={`grid size-11 place-items-center rounded-full border ${color === c.name ? 'border-espresso' : 'border-transparent hover:border-espresso/30'}`}><span className="size-6 rounded-full ring-1 ring-espresso/20" style={{ background: c.hex }}/></button>)}</div></div><div><div className="flex min-h-8 items-center justify-between gap-2 text-sm font-semibold"><span>{p.category === 'Perfumes' ? 'Fragrance size' : 'Select size'}</span>{p.category !== 'Perfumes' && <button className="min-h-11 underline" aria-expanded={guide} onClick={() => setGuide(!guide)}>Size guide</button>}</div>{guide && <p className="mb-2 bg-almond p-3 text-sm">{p.category === 'Trousers' || p.category === 'Jeans' ? 'Sizes are waist measurements in inches.' : 'Chest measurements: S 36–38″, M 38–40″, L 40–42″, XL 42–44″.'}</p>}<div className="flex flex-wrap gap-2">{p.variants.map(v => <button key={v.size} type="button" aria-pressed={size === v.size} onClick={() => {setSize(v.size);setError('')}} className={`min-h-11 min-w-11 border border-espresso/30 px-3 text-sm ${size === v.size ? 'bg-espresso text-cream' : 'hover:bg-almond'}`}>{v.size}</button>)}</div></div><div className="flex flex-wrap items-center gap-3 text-sm"><Quantity value={quantity} max={p.stock} change={setQuantity}/><span className="font-semibold text-olive">{p.stock ? `${p.stock} in stock` : 'Out of stock'}</span></div>{!compact && <p className="flex items-center gap-2 text-sm text-mocha"><Truck size={17}/> Estimated delivery {date(3)} – {date(6)}</p>}{error && <p className="text-sm font-semibold" role="alert">{error}</p>}<div className="flex flex-wrap gap-2"><button disabled={!p.stock} className={`${btn} grow`} onClick={() => submit(false)}><ShoppingBag size={16}/> ADD TO BAG</button>{buy && <button disabled={!p.stock} className={`${outline} grow`} onClick={() => submit(true)}>BUY NOW <ArrowRight size={15}/></button>}</div></div>
}
function Detail({ p, add, buy, related, renderCard }: { p: Product; add: (line: Line) => boolean; buy: (line: Line) => void; related: Product[]; renderCard: (p: Product) => ReactNode }) {
  const [zoom, setZoom] = useState(false), [image, setImage] = useState(p.image), [view, setView] = useState(false)
  useEffect(() => { const fn = (e: Event) => { setImage((e as CustomEvent<string>).detail) }; window.addEventListener('abyro-color', fn); return () => window.removeEventListener('abyro-color', fn) }, [])
  return <section className={`${wrap} py-8 sm:py-12`}><div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-mocha"><a href={shop()} className="hover:underline">Collection</a><ChevronRight size={14}/><a href={shop(p.category)} className="hover:underline">{p.category}</a><ChevronRight size={14}/><span>{p.name}</span></div><div className="grid gap-8 md:grid-cols-2 lg:gap-16"><div><button onClick={() => setZoom(true)} aria-label="Zoom product image" className="group relative block aspect-[5/6] w-full overflow-hidden bg-almond"><Photo eager src={image} alt={p.name} className={`size-full object-cover transition duration-700 group-hover:scale-105 ${view ? 'scale-[1.4] group-hover:scale-[1.45]' : ''}`}/><span className={`${icon} absolute right-3 bottom-3 bg-cream`}><ZoomIn size={20}/></span></button><div className="mt-3 flex gap-2">{[false,true].map(detail => <button key={String(detail)} aria-pressed={detail === view} onClick={() => setView(detail)} className={outline}>{detail ? 'Detail view' : 'Full view'}</button>)}</div></div><div><p className={eyebrow}>{p.label} / {p.category}</p><h1 className={`${title} mt-2 mb-4`}>{p.name}</h1><p className="mb-5 max-w-md text-sm leading-6 text-mocha">{p.description}</p><Choices p={p} add={add} buy={buy}/><div className="mt-6 divide-y divide-espresso/15 border-y border-espresso/15">{[['Product details', `${p.material}. ${p.fit}. ${p.description}`],['Delivery & returns','Standard delivery in 3–6 days. Eligible unworn apparel may be returned within 14 days.'],['Reviews','Sample review · 5/5 — “Beautiful finish and a great addition to my everyday rotation.”']].map(([name, body]) => <details key={name}><summary className="min-h-11 py-3 text-sm font-semibold">{name}</summary><p className="pb-4 text-sm leading-6 text-mocha">{body}</p></details>)}</div></div></div><h2 className={`${title} mt-13 mb-6`}>You may also like</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map(renderCard)}</div>{zoom && <Modal heading={p.name} close={() => setZoom(false)}><Photo src={image} alt={p.name} className="max-h-[70dvh] w-full object-contain"/></Modal>}</section>
}

function Quantity({ value, max, change }: { value: number; max: number; change: (n: number) => void }) {
  return <div className="inline-flex items-center border border-espresso/25"><button aria-label="Decrease quantity" className={icon} disabled={value <= 1} onClick={() => change(value-1)}><Minus size={15}/></button><span className="min-w-5 text-center text-sm font-semibold" aria-live="polite">{value}</span><button aria-label="Increase quantity" className={icon} disabled={value >= max} onClick={() => change(value+1)}><Plus size={15}/></button></div>
}
type CartItem = Line & { p: Product; original: number; price: number }
type Totals = { subtotal: number; savings: number; discount: number; fee: number; total: number }
function BagItems({ items, change }: { items: CartItem[]; change?: (key: string, quantity: number) => void }) {
  return <div className="divide-y divide-espresso/15">{items.map(item => <article key={lineKey(item)} className="flex gap-3 py-4"><a href={pdp(item.p)} className="shrink-0"><Photo src={item.p.colors.find(c => c.name === item.color)?.image || item.p.image} alt={item.p.name} className="h-25 w-19 bg-almond object-cover sm:w-22"/></a><div className="min-w-0 grow"><a href={pdp(item.p)} className="font-display text-lg hover:underline">{item.p.name}</a><p className="mb-1 text-sm text-mocha">{item.color} / {item.size}{!change && ` · Qty ${item.quantity}`}</p><Price product={item.p} size={item.size}/>{change && <div className="mt-2 flex flex-wrap items-center gap-2"><Quantity value={item.quantity} max={item.p.stock} change={n => change(lineKey(item),n)}/><button className="min-h-11 px-1 text-sm underline" onClick={() => change(lineKey(item),0)}>Remove</button></div>}</div></article>)}</div>
}
function OrderTotals({ totals }: { totals: Totals }) {
  return <dl className="space-y-2 text-sm">{[['Subtotal', money(totals.subtotal)],['Product savings', money(totals.savings)],['Coupon', totals.discount ? `−${money(totals.discount)}` : '—'],['Delivery', totals.fee ? money(totals.fee) : 'Complimentary'],['Total',money(totals.total)]].map(([k,v]) => <div key={k} className={`flex justify-between gap-3 ${k === 'Total' ? 'border-t border-espresso/20 pt-3 text-lg font-bold' : ''}`}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}
function CartPage({ items, totals, change, coupon, apply }: { items: CartItem[]; totals: Totals; change: (k: string,n: number) => void; coupon: string; apply: (value: string) => boolean }) {
  const [code, setCode] = useState(coupon), [message, setMessage] = useState('')
  return <main className={`${wrap} py-11`}><PageHeading label="Your selection" heading="Shopping Bag"/>{items.length ? <div className="grid items-start gap-7 lg:grid-cols-[1.4fr_1fr]"><div className={panel}><BagItems items={items} change={change}/></div><aside className={panel}><h2 className="mb-4 font-display text-2xl">Order summary</h2><OrderTotals totals={totals}/><form className="mt-4 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); setMessage(apply(code) ? (code.trim() ? 'Coupon applied.' : 'Coupon removed.') : 'That coupon is not available.') }}><input aria-label="Coupon code" placeholder="Coupon code" className={`${input} flex-1`} value={code} onChange={e => setCode(e.target.value)}/><button className={outline}>Apply</button></form><p className="mt-2 text-sm text-mocha" aria-live="polite">{message || 'Demo offer: try STUDIO10.'}</p><a href="#/checkout" className={`${btn} mt-4 w-full`}>CHECKOUT <ArrowRight size={16}/></a></aside></div> : <EmptyBag/>}</main>
}
function EmptyBag() {
  return <div className={panel}><p className="mb-4">Your bag is empty.</p><a className={outline} href={shop()}>Explore the collection</a></div>
}
const steps = ['Contact','Address','Delivery','Payment','Review']
const methods = ['UPI','Credit card','Debit card','Net banking','Wallet','Cash on Delivery']
function Checkout({ items, profile, saved, totalFor, place }: { items: CartItem[]; profile: Profile | null; saved: Address[]; totalFor: (delivery: string) => Totals; place: (address: Address, delivery: string, payment: string) => string | undefined }) {
  const [step, setStep] = useState(0), [address, setAddress] = useState<Address>({ ...blankAddress, ...profile }), [delivery, setDelivery] = useState('Standard'), [payment, setPayment] = useState('UPI'), [error, setError] = useState('')
  const totals = totalFor(delivery)
  const fields = (keys: (keyof Address)[]) => keys.map(key => <Field key={key} label={({ name:'Full name', email:'Email', phone:'Phone', street:'Street address', city:'City', region:'State', pin:'PIN code' })[key]}><input className={input} required value={address[key]} type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'} inputMode={key === 'phone' || key === 'pin' ? 'numeric' : undefined} pattern={key === 'pin' ? '[1-9][0-9]{5}' : key === 'phone' ? '[0-9]{10}' : undefined} minLength={key === 'street' ? 5 : 2} onChange={e => setAddress({ ...address, [key]: e.target.value })}/></Field>)
  function submit(e: FormEvent) { e.preventDefault(); if (step < 4) setStep(step+1); else { const id = place(address, delivery, payment); if (id) go(`/confirmation/${id}`); else setError('A product is no longer available in that quantity. Update your bag and try again.') } }
  return <main className={`${wrap} py-10`}><PageHeading label="ABYRO checkout" heading="Complete your order" copy="This is a demo checkout. Don’t enter real payment or personal details." />{!items.length ? <EmptyBag/> : <><ol className="mb-6 flex flex-wrap gap-x-4 gap-y-2 border-b border-espresso/15 pb-4">{steps.map((label,i) => <li key={label} aria-current={step === i ? 'step' : undefined} className={`text-sm ${step === i ? 'font-bold underline underline-offset-4' : 'text-mocha'}`}>{i+1}. {label}</li>)}</ol><div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]"><form className={`${panel} space-y-4`} onSubmit={submit}><h2 className="font-display text-2xl">{steps[step]}</h2>{step === 0 && fields(['name','email','phone'])}{step === 1 && <>{saved.length > 0 && <Field label="Use a saved address"><select defaultValue="" className={input} onChange={e => { const a = saved[+e.target.value]; if (e.target.value !== '' && a) setAddress(v => ({ ...v, street: a.street, city: a.city, region: a.region, pin: a.pin })) }}><option value="">Enter manually</option>{saved.map((a,i) => <option value={i} key={i}>{a.street}, {a.city}</option>)}</select></Field>}{fields(['street','city','region','pin'])}</>}{step === 2 && <div className="space-y-2">{[['Standard','3–6 days'],['Express','1–2 days']].map(([d,estimate]) => <label className="flex min-h-11 items-center gap-3 border border-espresso/20 p-3 text-sm" key={d}><input type="radio" name="delivery" checked={d===delivery} onChange={() => setDelivery(d)}/>{d} · {estimate} · {totalFor(d).fee ? money(totalFor(d).fee) : 'Complimentary'}</label>)}</div>}{step === 3 && <><div className="bg-espresso p-4 text-cream"><p className="flex items-center gap-2 font-semibold"><ShieldCheck size={18}/> ABYRO Pay · Sandbox</p><p className="mt-1 text-sm">No payment credentials are required.</p></div><div className="grid gap-2 sm:grid-cols-2">{methods.map(m => <label className="flex min-h-11 items-center gap-3 border border-espresso/20 p-3 text-sm" key={m}><input type="radio" name="payment" checked={m===payment} onChange={() => setPayment(m)}/>{m}</label>)}</div></>}{step === 4 && <div className="space-y-2 text-sm"><p><strong>{address.name}</strong> · {address.email}</p><p>{address.street}, {address.city}, {address.region} {address.pin}</p><p>{delivery} delivery · {payment}</p><p>{payment === 'Cash on Delivery' ? 'Simulated payment due on delivery.' : 'Your selected payment method will be simulated.'}</p></div>}{error && <p role="alert" className="text-sm">{error}</p>}<div className="flex flex-wrap gap-2">{step > 0 && <button type="button" className={outline} onClick={() => setStep(step-1)}>Back</button>}<button className={btn}>{step === 4 ? (payment === 'Cash on Delivery' ? 'PLACE DEMO ORDER' : 'SIMULATE PAYMENT') : 'CONTINUE'} <ArrowRight size={15}/></button></div></form><aside className={panel}><h2 className="font-display text-2xl">Your selection</h2><BagItems items={items}/><OrderTotals totals={totals}/></aside></div></>}</main>
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/')
  const [catalogue, setCatalogue] = useDemo('catalogue-v1', products), [lines, setLines] = useDemo<Line[]>('bag', []), [orders, setOrders] = useDemo('orders', demoOrders), [wishlist, setWishlist] = useDemo<string[]>('wishlist', []), [profile, setProfile] = useDemo<Profile | null>('profile', null), [addresses, setAddresses] = useDemo<Address[]>('addresses', []), [coupons, setCoupons] = useDemo<Coupon[]>('coupons', [{ code: 'STUDIO10', percent: 10 }]), [coupon, setCoupon] = useDemo('coupon', '')
  const [overlay, setOverlay] = useState<'bag'|'search'|'menu'|null>(null), [quick, setQuick] = useState<Product|null>(null), [query,setQuery] = useState(''), [notice,setNotice] = useState('')
  useEffect(() => { const sync = () => { setRoute(window.location.hash.slice(1) || '/'); setOverlay(null); setQuick(null); window.scrollTo(0,0) }; window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync) }, [])
  useEffect(() => { if (!notice) return; const id = window.setTimeout(() => setNotice(''), 3500); return () => window.clearTimeout(id) }, [notice])
  const [path, params] = route.split('?'), [, view, tab, sub] = path.split('/'), search = new URLSearchParams(params).get('q') ?? ''
  const items = lines.flatMap(line => {const p = catalogue.find(p => p.id === line.id); return p ? [{ ...line, p, ...pricing(p,line.size) }] : [] })
  const count = items.reduce((n,item) => n+item.quantity,0)
  const totalFor = (delivery = 'Standard'): Totals => {
    const subtotal = items.reduce((n,i) => n+i.price*i.quantity,0), savings = items.reduce((n,i) => n+Math.max(0,i.original-i.price)*i.quantity,0), discount = Math.round(subtotal * (coupons.find(c => c.code === coupon)?.percent ?? 0)/100)
    const fee = !items.length ? 0 : delivery === 'Express' ? 199 : subtotal > 2999 ? 0 : 99
    return { subtotal, savings, discount, fee, total: subtotal-discount+fee }
  }
  function available(line: Line) { return catalogue.some(p => p.id === line.id && p.colors.some(c => c.name === line.color) && p.variants.some(v => v.size === line.size) && p.stock >= line.quantity) }
  function add(line: Line, drawer = true) {
    const key = lineKey(line)
    const next = lines.some(v => lineKey(v) === key) ? lines.map(v => lineKey(v) === key ? { ...v, quantity: v.quantity + line.quantity } : v) : [...lines,line]
    if (!available(line) || next.filter(v => v.id === line.id).reduce((n,v) => n+v.quantity,0) > (catalogue.find(p => p.id === line.id)?.stock ?? 0)) { setNotice('Not enough stock for that selection.'); return false }
    setLines(next); setQuick(null); if (drawer) setOverlay('bag')
    return true
  }
  function change(key: string, n: number) {
    const line = lines.find(l => lineKey(l) === key)
    if (!line) return
    const count = lines.filter(l => l.id === line.id && lineKey(l) !== key).reduce((sum,l) => sum+l.quantity,0)
    if (n > line.quantity && !available({...line,quantity:count+n})) { setNotice('Not enough stock for that selection.'); return }
    setLines(lines.flatMap(i => lineKey(i) !== key ? [i] : n > 0 ? [{ ...i, quantity:n }] : []))
  }
  function place(address: Address, delivery: string, payment: string) {
    const totals = totalFor(delivery)
    if (!items.length || items.some(i => !available(i) || lines.filter(l => l.id === i.id).reduce((n,l) => n+l.quantity,0) > i.p.stock)) return
    const id = `AB-${Date.now().toString().slice(-8)}`
    setOrders([{ id, date: new Date().toISOString(), address, delivery, payment, status: 'Confirmed', total: totals.total, subtotal: totals.subtotal, fee: totals.fee, discount: totals.discount, items: items.map(({ p, ...item }) => ({ ...item, name: p.name, image: p.colors.find(c => c.name === item.color)?.image || p.image })) }, ...orders])
    setCatalogue(catalogue.map(p => ({ ...p, stock: p.stock-lines.filter(i => i.id === p.id).reduce((n,i) => n+i.quantity,0) })))
    if (!profile || profile.email.toLowerCase() !== address.email.toLowerCase()) setProfile({ name: address.name, email: address.email })
    setLines([]); setCoupon(''); return id
  }
  const toggle = (id: string) => setWishlist(v => v.includes(id) ? v.filter(x => x !== id) : [...v,id])
  const card = (p: Product, mode?: CardProps['mode']) => <Card key={p.id} p={p} saved={wishlist.includes(p.id)} toggle={toggle} quick={setQuick} mode={mode}/>
  const product = catalogue.find(p => p.id === tab), order = orders.find(o => o.id === tab)
  let content: ReactNode
  if (!view) content = <Home catalogue={catalogue} renderCard={card} add={add}/>
  else if (view === 'shop') content = <Collection key={route} catalogue={catalogue} category={tab ?? ''} search={search} renderCard={p => card(p)}/>
  else if (view === 'product' && product) content = <Detail key={product.id} p={product} add={add} buy={line => {if (add(line,false)) go('/checkout')}} related={catalogue.filter(p => p.id !== product.id).slice(0,4)} renderCard={p => card(p)}/>
  else if (view === 'cart') content = <CartPage items={items} totals={totalFor()} change={change} coupon={coupon} apply={value => { const next = value.trim().toUpperCase(); if (next && !coupons.some(c => c.code === next)) return false;setCoupon(next);return true }}/>
  else if (view === 'checkout') content = <Checkout items={items} profile={profile} saved={addresses.filter(a => a.email.toLowerCase() === profile?.email.toLowerCase())} totalFor={totalFor} place={place}/>
  else if (view === 'confirmation' && order) content = <section className={`${wrap} py-15`}><div className={`${panel} mx-auto max-w-xl text-center`}><Check className="mx-auto mb-3 text-olive" size={35}/><PageHeading label="Demo order confirmed" heading="Thank you for your order." copy={`Order ${order.id} · ${money(order.total)} · No payment was collected.`}/><a className={btn} href={`#/account/orders/${order.id}`}>VIEW ORDER <ArrowRight size={16}/></a></div></section>
  else if (view === 'account') content = <Customer key={route} tab={tab} sub={sub} profile={profile} setProfile={setProfile} addresses={addresses} setAddresses={setAddresses} orders={orders} setOrders={setOrders} saved={catalogue.filter(p => wishlist.includes(p.id))} renderCard={p => card(p)}/>
  else if (view === 'admin') content = <Admin key={route} tab={tab} catalogue={catalogue} setCatalogue={setCatalogue} orders={orders} setOrders={setOrders} coupons={coupons} setCoupons={setCoupons}/>
  else if (view === 'story') content = <section className={`${wrap} grid items-center gap-8 py-12 md:grid-cols-2`}><div><PageHeading label="About ABYRO" heading="Dress beyond ordinary." copy="ABYRO brings together relaxed tailoring, natural textures and warm fragrances. Start with breathable linen, add a clean-cut trouser, and finish with a scent that stays close."/><a href={shop()} className={btn}>SHOP COLLECTION <ArrowUpRight size={15}/></a></div><Photo src="/products/shirt.jpeg" alt="Espresso cotton shirt from the studio collection" className="max-h-[560px] w-full object-cover"/></section>
  else content = <section className={`${wrap} py-12`}><PageHeading label="ABYRO" heading="Page not found"/><a href={shop()} className={btn}>Shop the collection</a></section>
  function searchSubmit(e: FormEvent) { e.preventDefault(); const value = query.trim(); setOverlay(null); go(value ? `/shop?q=${encodeURIComponent(value)}` : '/shop') }
  return <div className="relative min-h-screen">
    <a href="#main-content" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-cream focus:p-3">Skip to content</a>
    {!!view && <div className="flex min-h-[33px] items-center justify-center bg-espresso px-3 text-center text-sm font-medium tracking-[.075em] text-cream"><span className="mr-2 text-almond">✦</span> Complimentary shipping on orders over ₹2,999</div>}
    <header className={`z-40 ${view ? 'sticky top-0 border-b border-espresso/15 bg-cream' : 'absolute inset-x-0 top-0'}`}><div className="mx-auto flex min-h-[75px] max-w-[1720px] items-center justify-between gap-2 px-4 sm:px-8 lg:min-h-[96px] lg:px-[3.7%]">
      <div className="flex items-center gap-1"><button className={`${icon} -ml-2 lg:hidden`} aria-label="Open menu" onClick={() => setOverlay('menu')}><Menu size={22}/></button><Brand/></div>
      <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-6"><a href="#/" aria-current={!view ? 'page' : undefined} className={`flex min-h-11 items-center text-sm font-semibold hover:underline ${view ? '' : 'underline decoration-2 underline-offset-10'}`}>Home</a><button aria-expanded={overlay === 'menu'} onClick={() => setOverlay('menu')} className="flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline">Collections <ChevronDown size={14}/></button><a className="flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline" href={shop('Shirts')}>Men’s Wear <ChevronDown size={14}/></a><a className="flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline" href={shop('Accessories')}>Accessories <ChevronDown size={14}/></a><a className="flex min-h-11 items-center text-sm font-semibold hover:underline" href="#/story">About</a><a className="flex min-h-11 items-center text-sm font-semibold hover:underline" href="#/account/support">Contact</a></nav>
      <div className="flex items-center justify-end gap-0.5 sm:gap-2"><button onClick={() => setOverlay('search')} className={`${icon} hidden rounded-full sm:inline-flex`} aria-label="Search"><Search size={23}/></button><span className="hidden h-6 w-px bg-espresso/65 sm:block"/><button className={`${icon} relative rounded-full`} onClick={() => setOverlay('bag')} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={23}/><span className="absolute top-0 right-0 grid min-h-4 min-w-4 place-items-center rounded-full bg-espresso px-0.5 text-xs leading-none text-cream">{count}</span></button><a href="#/account" className={`${icon} rounded-full border-2 border-cream bg-almond/65`} aria-label="Customer account"><UserRound size={20}/></a></div>
    </div></header>
    <div id="main-content" tabIndex={-1} key={route} className="animate-enter outline-none">{content}</div>
    <section className="border-y border-espresso/15 bg-almond/50"><div className={`${wrap} grid gap-5 py-7 sm:grid-cols-3`}>{services.map(({icon: I,title,detail}) => <div className="flex items-start gap-3 sm:justify-center" key={title}><I size={23} className="mt-0.5 shrink-0 text-mocha"/><div><p className="font-semibold">{title}</p><p className="text-sm text-mocha">{detail}</p></div></div>)}</div></section>
    <footer className="bg-espresso text-cream"><div className={`${wrap} grid gap-7 py-9 sm:grid-cols-[1.4fr_1fr_1fr]`}><div><a href="#/" className="font-display text-4xl tracking-[.1em]">ABYRO.</a><p className="mt-2 text-sm tracking-widest text-almond">DRESS BEYOND ORDINARY.</p></div><div><p className="font-semibold">Explore</p><a className="flex min-h-11 items-center text-sm hover:underline" href={shop()}>The collection</a><a className="flex min-h-11 items-center text-sm hover:underline" href="#/story">About ABYRO</a></div><div><p className="font-semibold">Client services</p><a className="flex min-h-11 items-center text-sm hover:underline" href="#/account/support">Support & returns</a><a className="flex min-h-11 items-center text-sm hover:underline" href="#/admin">Demo admin <ArrowUpRight size={14} className="ml-1"/></a></div></div><div className={`${wrap} flex flex-wrap justify-between gap-2 border-t border-cream/20 py-4 text-sm text-almond`}><span>© {new Date().getFullYear()} ABYRO</span><span>Demo store · India · INR</span></div></footer>
    {overlay === 'menu' && <Modal heading="Explore ABYRO" close={() => setOverlay(null)}><form onSubmit={searchSubmit} className="mb-3 flex gap-2"><input className={input} aria-label="Search catalogue" placeholder="Search the collection" value={query} onChange={e => setQuery(e.target.value)}/><button className={btn} aria-label="Submit search"><Search size={17}/></button></form><nav aria-label="All collections" className="grid grid-cols-2 gap-x-4">{['All Collections', ...categories].map((c,i) => <a key={c} className="flex min-h-11 items-center justify-between border-b border-espresso/15 text-sm hover:underline" onClick={() => setOverlay(null)} href={shop(i ? c : '')}>{c}<ArrowUpRight size={14}/></a>)}</nav><a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm" href="#/account/wishlist" onClick={() => setOverlay(null)}><Heart size={16}/> Wishlist</a></Modal>}
    {overlay === 'search' && <Modal heading="Search ABYRO" close={() => setOverlay(null)}><form className="flex gap-2" onSubmit={searchSubmit}><input autoFocus className={input} value={query} onChange={e => setQuery(e.target.value)} aria-label="Search catalogue" placeholder="Search shirts, trousers, fragrance…"/><button className={btn} aria-label="Submit search"><Search size={17}/></button></form></Modal>}
    {overlay === 'bag' && <Modal heading={`Shopping Bag (${count})`} drawer close={() => setOverlay(null)}>{items.length ? <><BagItems items={items} change={change}/><div className="space-y-3 border-t border-espresso/15 pt-4"><OrderTotals totals={totalFor()}/><a className={`${btn} w-full`} onClick={() => setOverlay(null)} href="#/checkout">CHECKOUT <ArrowRight size={16}/></a><a className={`${outline} w-full`} onClick={() => setOverlay(null)} href="#/cart">VIEW BAG & APPLY COUPON</a></div></> : <p>Your bag is empty.</p>}</Modal>}
    {quick && <Modal heading={quick.name} close={() => setQuick(null)}><Choices p={quick} add={add} compact/></Modal>}
    {notice && <p role="status" className="fixed right-4 bottom-4 z-50 flex items-center gap-3 bg-espresso px-4 py-2 text-sm text-cream">{notice}<button className={icon} aria-label="Dismiss notice" onClick={() => setNotice('')}><X size={16}/></button></p>}
  </div>
}
