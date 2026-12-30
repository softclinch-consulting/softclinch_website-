import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

const products = [
  { id: 'original', name: 'Original', family: 'Signature', price: 12, color: '#56e5f5', note: 'The signature edition. Midnight blue, with crisp aqua accents.', stock: true },
  { id: 'eucalyptus', name: 'Eucalyptus', family: 'Botanical', price: 14, color: '#84f3bd', note: 'The botanical edition. Deep green, with a bright eucalyptus-inspired palette.', stock: true },
  { id: 'ocean', name: 'Ocean Mist', family: 'Aquatic', price: 14, color: '#acbdff', note: 'The aquatic edition. Deep indigo, with cool ocean-inspired accents.', stock: false },
];
type Product = typeof products[number];
type Line = { id: string; size: string; qty: number };
const sizes = ['500 mL', '750 mL'];
const pageTitles: Record<string, string> = { shop: 'Shop All', story: 'Our Story', how: 'How It Works', ingredients: 'Ingredients & Technology', reviews: 'Reviews & Community', journal: 'The Journal', contact: 'Contact' };
const price = (p: Product, size = sizes[0]) => p.price + (size === sizes[1] ? 5 : 0);
const money = (n: number) => `$${n.toFixed(2)}`;
const nav = [['Shop All', 'shop'], ['Our Story', 'story'], ['How It Works', 'how'], ['Ingredients', 'ingredients'], ['The Journal', 'journal']];
const steps = [
  ['Apply the cleaning liquid.', 'Read the actual product label before use. Apply only where and as directed.'],
  ['Let the solution spread.', 'The illustration shows the idea, not a coverage or performance test.'],
  ['Follow the label.', 'Use the directions, precautions and contact time printed on your product.'],
  ['Rinse as directed.', 'Follow the label’s rinsing directions. Never mix cleaning products.'],
];
const articles = [
  { id: 'read-the-label', name: 'Start with the label', category: 'Care Guide', image: 'bath', intro: 'A few minutes with the label can make your cleaning routine easier to follow.', sections: [['Read before you start', 'Check which surfaces the product is intended for and take note of any precautions. Use the protective equipment specified on the label.'], ['Follow the directions', 'Use only the amount and contact time listed on the label. Never combine cleaning products.'], ['Put it away safely', 'Store cleaning products in their original containers, following label storage instructions.']] },
  { id: 'make-a-routine', name: 'A routine worth keeping', category: 'Rituals', image: 'water', intro: 'Make bathroom care a repeatable part of your week rather than a task you have to remember.', sections: [['Pick a regular day', 'Pair your bathroom routine with something already in your schedule.'], ['Keep supplies organized', 'Keep cleaning products together in a safe storage area, in their original containers.'], ['Clean one surface at a time', 'Check the directions for each surface and product before moving on.']] },
  { id: 'bathroom-reset', name: 'The bathroom reset', category: 'Care Guide', image: 'bath', intro: 'Start with three small changes that make the room easier to maintain.', sections: [['Clear the surfaces', 'Remove items from the counter before wiping it with a product appropriate for the material.'], ['Refresh the textiles', 'Follow the care tags when washing towels and bath mats.'], ['Finish with the details', 'Put items back only after surfaces are dry and keep the supplies you need accessible but safely stored.']] },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    diagonal: <><path d="M6 18 18 6"/><path d="M7 6h11v11"/></>,
    down: <path d="M12 4v15m-6-6 6 6 6-6"/>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    bag: <><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    drop: <path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13ZM8 15a4 4 0 0 0 3 4"/>,
    shield: <><path d="m12 2 8 4v6c0 5-8 9-8 9s-8-4-8-9V6l8-4Z"/><path d="m9 12 2 2 4-4"/></>,
    sparkle: <><path d="M12 2c0 7-3 10-10 10 7 0 10 3 10 10 0-7 3-10 10-10-7 0-10-3-10-10Z"/><path d="M19 2v4m-2-2h4"/></>,
    waves: <path d="M2 7c3-4 7 4 10 0s7 4 10 0M2 12c3-4 7 4 10 0s7 4 10 0M2 17c3-4 7 4 10 0s7 4 10 0"/>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    close: <path d="m5 5 14 14M19 5 5 19"/>,
    plus: <path d="M5 12h14M12 5v14"/>,
    minus: <path d="M5 12h14"/>,
    play: <path d="m9 5 11 7-11 7V5Z"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-[72px]';
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 bg-lime px-6 text-sm font-bold text-night transition-colors hover:bg-white';
const outline = 'inline-flex min-h-12 items-center justify-center gap-3 border border-[#426074] px-5 text-sm font-bold text-white transition-colors hover:border-aqua hover:text-aqua';
const field = 'min-h-12 w-full border border-line bg-night px-4 py-3 text-sm text-white placeholder:text-mist';
const title = 'font-display font-bold uppercase leading-[.88] tracking-[-.02em]';
const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center text-white transition-colors hover:text-aqua';
const link = (page = '') => `#/${page}`;

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[.19em] text-aqua"><span className="h-px w-6 shrink-0 bg-aqua" />{children}</div>;
}

function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState('');
  return failed === image
    ? <div className={`${className} grid place-items-center bg-panel text-center text-sm text-mist`} role="img" aria-label={alt || 'Campaign artwork unavailable'}>VANTA / Image unavailable</div>
    : <img src={`/images/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(image)} className={className} />;
}

function useRoute() {
  const readRoute = () => window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const change = () => { setRoute(readRoute()); window.scrollTo(0, 0); requestAnimationFrame(() => document.querySelector<HTMLElement>('#content')?.focus({ preventScroll: true })); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  return route;
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={bar} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-aqua" />;
}

function Header({ route, count, openCart }: { route: string; count: number; openCart: () => void }) {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState('');
  useEffect(() => { setMenu(false); setSearch(false); }, [route]);
  const active = (id: string) => route === id || (id === 'shop' && route.startsWith('product/')) || (id === 'journal' && route.startsWith('article/'));
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030812]/95 backdrop-blur-md">
    <a href="#content" onClick={e => { e.preventDefault(); document.querySelector<HTMLElement>('#content')?.focus(); }} className="sr-only z-50 bg-white p-3 text-night focus:not-sr-only focus:absolute">Skip to content</a>
    <div className={`${wrap} flex h-[70px] items-center justify-between gap-3`}>
      <a href={link()} aria-label="Vanta home" className="inline-flex min-h-11 items-center gap-1.5 text-[27px] font-bold tracking-[.23em]">VANTA<span className="-mt-3 size-1.5 bg-aqua" /></a>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
        {nav.map(([label, id]) => <a key={id} href={link(id)} aria-current={active(id) ? 'page' : undefined} className={`inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-aqua ${active(id) ? 'text-aqua' : 'text-[#d4deea]'}`}>{label}</a>)}
      </nav>
      <div className="flex items-center sm:gap-2">
        <button aria-label="Search products" aria-expanded={search} className={iconButton} onClick={() => { setSearch(!search); setMenu(false); }}><Icon name="search" /></button>
        <button aria-label={`Shopping bag, ${count} items`} className={`${iconButton} gap-1.5`} onClick={openCart}><Icon name="bag" /><span className="grid min-w-[17px] place-items-center rounded-full bg-lime px-1 text-xs font-bold text-night">{count}</span></button>
        <button aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} className={`${iconButton} lg:hidden`} onClick={() => { setMenu(!menu); setSearch(false); }}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </div>
    {menu && <nav aria-label="Mobile navigation" className={`${wrap} grid border-t border-line py-3 lg:hidden`}>{[...nav, ['Reviews', 'reviews'], ['Contact', 'contact']].map(([label, id]) => <a className="flex min-h-11 items-center hover:text-aqua" key={id} href={link(id)} onClick={() => setMenu(false)}>{label}</a>)}</nav>}
    {search && <div className={`${wrap} border-t border-line py-5`} onKeyDown={e => { if (e.key === 'Escape') { setSearch(false); (e.currentTarget.parentElement?.querySelector('button[aria-label="Search products"]') as HTMLElement | null)?.focus(); } }}>
      <label className="block max-w-xl"><span className="mb-2 block text-sm">Search products</span><input autoFocus type="search" className={field} value={query} onChange={e => setQuery(e.target.value)} placeholder="Try Original or Ocean Mist" /></label>
      <div className="mt-2 flex flex-wrap gap-2">{products.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase())).map(p => <a className="inline-flex min-h-11 items-center px-2 text-sm text-aqua" key={p.id} href={link(`product/${p.id}`)} onClick={() => setSearch(false)}>{p.name} <Icon name="diagonal" size={16} /></a>)}{!products.some(p => p.name.toLowerCase().includes(query.trim().toLowerCase())) && <p className="py-3 text-sm text-mist">No products match your search.</p>}</div>
    </div>}
    <ScrollProgress />
  </header>;
}

function Hero() {
  const section = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = section.current?.getBoundingClientRect().top ?? 0;
        const p = reduce.matches ? 0 : Math.min(1, Math.max(0, (70 - top) / 620));
        if (art.current) art.current.style.transform = `translateY(${p * 85}px) scale(${1 + p * .13}) rotate(${p * -3}deg)`;
        if (copy.current) copy.current.style.transform = `translateY(${p * 27}px)`;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    reduce.addEventListener('change', update);
    update();
    return () => { window.removeEventListener('scroll', update); reduce.removeEventListener('change', update); cancelAnimationFrame(frame); };
  }, []);
  return <section ref={section} className="relative isolate flex min-h-[710px] flex-col justify-end overflow-hidden bg-[#020610] sm:min-h-[650px] sm:justify-center xl:min-h-[min(700px,calc(100svh-155px))]">
    <div ref={art} className="absolute inset-0 -z-20 origin-[75%_50%] lg:left-[17%] xl:left-auto xl:w-[min(83%,1120px)]">
      <Photo image="hero" alt="VANTA Original concept bottle suspended in illuminated water" eager className="h-[65%] w-full object-cover object-[76%_center] sm:h-full sm:object-[center_53%]" />
    </div>
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#020610_10%,#020610_25%,transparent_65%)] sm:bg-[linear-gradient(90deg,#020610_0%,rgba(2,6,16,.76)_26%,transparent_64%)]" />
    <div className={`${wrap} pb-24 pt-[330px] sm:pt-14`}>
      <div ref={copy}>
        <Eyebrow>THE NEXT GENERATION OF CLEAN</Eyebrow>
        <h1 className={`${title} mt-5 text-[clamp(3.7rem,10vw,8.2rem)] sm:text-[clamp(5rem,8.55vw,8.2rem)]`}>THE SCIENCE OF<br />A <span className="text-aqua">FRESHER CLEAN.</span></h1>
        <p className="mt-6 max-w-[370px] text-base leading-relaxed text-[#c4d2e1] sm:text-[17px]">A premium toilet cleaner concept that rethinks the most overlooked space in your home.</p>
        <div className="mt-7 flex flex-wrap gap-3"><a className={primary} href={link('shop')}>Shop the Collection <Icon name="arrow" size={18} /></a><a className={outline} href={link('how')}><Icon name="play" size={16} /> See How It Works</a></div>
      </div>
    </div>
    <div className={`${wrap} pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between sm:bottom-6`}>
      <button className="pointer-events-auto inline-flex min-h-11 items-center gap-3 text-sm font-bold uppercase tracking-[.15em] text-[#bacade] hover:text-aqua" onClick={() => document.getElementById('chapter-one')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><span className="grid size-8 place-items-center rounded-full border border-line text-aqua"><Icon name="down" size={15} /></span> Scroll to discover</button>
      <span className="hidden items-center gap-3 text-sm tabular-nums tracking-[.14em] text-mist sm:flex"><span className="text-aqua">01</span><span className="h-px w-10 bg-[#497080]" />08</span>
    </div>
  </section>;
}

function FeatureStrip() {
  const features = [['drop', 'TOILET CARE', 'A dedicated bathroom ritual'], ['shield', 'LABEL-LED USE', 'Clear directions come first'], ['sparkle', 'SIGNATURE EDITIONS', 'Three expressions of fresh'], ['waves', 'PRECISION FORMAT', 'An angled-neck bottle concept']];
  return <div className="border-y border-[#1a3346] bg-[#07121e]"><div className={`${wrap} grid grid-cols-2 gap-x-3 gap-y-5 py-5 sm:py-6 lg:grid-cols-4 lg:gap-0`}>
    {features.map(([icon, name, note], i) => <div key={name} className={`flex items-center gap-2.5 sm:gap-4 ${i ? 'lg:border-l lg:border-line lg:pl-7' : ''}`}><span className="shrink-0 text-aqua"><Icon name={icon} size={24} /></span><div><div className="text-sm font-bold tracking-[.06em]">{name}</div><div className="mt-0.5 text-sm text-mist">{note}</div></div></div>)}
  </div></div>;
}

function DesignNotes() {
  const notes = [['01', 'Under-rim format', 'An angled neck and ribbed cap give the bottle its distinctive silhouette.'], ['02', 'A label with a clear hierarchy', 'The edition name and product type are easy to distinguish on the concept label.'], ['03', 'Three editions', 'Aqua, botanical green and ocean indigo distinguish the collection at a glance.']];
  return <section className="border-y border-line bg-panel"><div className={`${wrap} grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-20`}>
    <div><Eyebrow>04 / DESIGN DETAILS</Eyebrow><h2 className={`${title} mt-4 text-[clamp(3.6rem,6vw,6rem)]`}>A closer look.</h2><dl className="mt-7 divide-y divide-line border-y border-line">{notes.map(([n, name, note]) => <div key={n} className="py-4"><dt className="text-lg font-bold"><span className="mr-3 text-sm text-aqua">{n}</span>{name}</dt><dd className="ml-8 mt-2 text-sm leading-relaxed text-mist">{note}</dd></div>)}</dl></div>
    <div className="group relative overflow-hidden border border-line bg-night"><Photo image="original" alt="Close view of the angled neck and label on the Original bottle concept" className="h-[360px] w-full object-cover object-[center_40%] transition-transform duration-700 motion-safe:group-hover:scale-105 lg:h-[450px]" /><a className={`${outline} absolute bottom-4 right-4 bg-night`} href={link('product/original')}>Explore the bottle <Icon name="diagonal" size={17} /></a></div>
  </div></section>;
}

function Scene({ image, label, heading, children, id, tall = false }: { image: string; label: string; heading: ReactNode; children?: ReactNode; id?: string; tall?: boolean }) {
  return <section id={id} className={`relative isolate flex scroll-mt-[70px] items-center overflow-hidden border-b border-line ${tall ? 'min-h-[min(760px,90svh)]' : 'min-h-[510px]'}`}>
    <Photo image={image} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[67%_center] motion-safe:[animation:scene-pan_linear_both] motion-safe:[animation-timeline:view()] max-sm:object-[63%_center]" />
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#030812_0%,rgba(3,8,18,.82)_32%,rgba(3,8,18,.26)_100%)]" />
    <div className={`${wrap} py-20`}><Eyebrow>{label}</Eyebrow><h2 className={`${title} mt-5 max-w-3xl text-[clamp(3.5rem,7.2vw,7rem)]`}>{heading}</h2>{children && <div className="mt-6 max-w-md text-base leading-relaxed text-[#d4e0ed]">{children}</div>}</div>
  </section>;
}

function PageIntro({ label, heading, children }: { label: string; heading: ReactNode; children?: ReactNode }) {
  return <section className="border-b border-line bg-panel"><div className={`${wrap} py-14 sm:py-[84px]`}><Eyebrow>{label}</Eyebrow><h1 className={`${title} mt-5 max-w-5xl text-[clamp(3.8rem,8vw,8rem)]`}>{heading}</h1>{children && <div className="mt-5 max-w-xl leading-relaxed text-mist">{children}</div>}</div></section>;
}

function Demo() {
  const body = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (manual) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!body.current || reduce.matches) return;
        const box = body.current.getBoundingClientRect();
        const p = Math.max(0, Math.min(.999, (window.innerHeight * .53 - box.top) / box.height));
        setSelected(Math.floor(p * steps.length));
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, [manual]);
  return <div className={`${wrap} grid gap-8 py-16 lg:grid-cols-[1.12fr_.88fr] lg:py-24`}>
    <div className="self-start lg:sticky lg:top-24">
      <div className="relative aspect-[5/4] overflow-hidden border border-line bg-panel sm:aspect-[4/3]">
        <Photo image={selected === 0 ? 'bath' : selected === 1 ? 'water' : selected === 2 ? 'hero' : 'bath'} alt={['Concept bathroom with an open toilet', 'Illustrative water detail', 'Concept product bottle', 'Illustrative bathroom scene'][selected]} className={`size-full object-cover transition-transform duration-700 ${selected % 2 ? 'scale-105' : 'scale-100'}`} />
        <div className="absolute bottom-4 left-4 bg-night px-3 py-2 text-xs font-bold uppercase tracking-[.14em] text-aqua">Illustrative sequence / 0{selected + 1}</div>
      </div>
    </div>
    <div ref={body}><Eyebrow>THE ROUTINE / 01—04</Eyebrow>
      <div className="mt-5 divide-y divide-line border-y border-line">{steps.map(([name, description], i) => <div key={name} className={`p-4 sm:p-6 ${i === selected ? 'bg-panel' : ''}`}>
        <button type="button" aria-expanded={i === selected} className="flex min-h-11 w-full items-center gap-4 text-left" onClick={() => { setManual(true); setSelected(i); }}><span className="text-sm font-bold text-aqua">0{i + 1}</span><span className={`${title} flex-1 text-3xl`}>{name}</span><Icon name={i === selected ? 'minus' : 'plus'} size={18} /></button>
        {i === selected && <p className="ml-8 mt-2 text-sm leading-relaxed text-mist">{description}</p>}
      </div>)}</div>
      {manual && <button className="mt-2 min-h-11 text-sm font-bold text-aqua" onClick={() => setManual(false)}>Resume scroll-controlled preview</button>}
    </div>
  </div>;
}

type Add = (product: Product, size: string, qty: number, buy?: boolean) => void;
function Card({ product, add, quick }: { product: Product; add: Add; quick: (p: Product) => void }) {
  return <article className="group min-w-0 border border-line bg-panel">
    <div className="relative overflow-hidden bg-night">
      <a href={link(`product/${product.id}`)} aria-label={`View VANTA ${product.name}`} className="block overflow-hidden"><Photo image={product.id} alt={`VANTA ${product.name} concept bottle`} className="h-[330px] w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:rotate-2 xl:h-[390px]" /></a>
      <span className="absolute left-3 top-3 border border-line bg-night px-2 py-1 text-xs font-bold uppercase tracking-widest" style={{ color: product.color }}>{product.stock ? product.family : 'Preview only'}</span>
      <button className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 border border-line bg-night px-3 text-sm hover:border-aqua" onClick={() => quick(product)}>Quick view <Icon name="diagonal" size={15} /></button>
    </div>
    <div className="p-4 sm:p-5"><div className="flex flex-wrap items-baseline justify-between gap-2"><a href={link(`product/${product.id}`)} className={`${title} text-3xl hover:text-aqua`}>{product.name}</a><span className="text-sm font-bold">{money(product.price)}</span></div>
      <p className="mt-2 text-sm text-mist">Toilet cleaner concept · 500 mL</p>
      <button disabled={!product.stock} onClick={() => add(product, sizes[0], 1)} className="mt-4 flex min-h-11 w-full items-center justify-between border border-line px-3 text-sm font-bold hover:border-aqua disabled:text-mist">{product.stock ? 'Add to bag' : 'Unavailable'}<Icon name={product.stock ? 'plus' : 'minus'} size={17} /></button></div>
  </article>;
}

function ProductShelf({ label, heading, add, quick, featured = false }: { label: string; heading: string; add: Add; quick: (p: Product) => void; featured?: boolean }) {
  const shelf = useRef<HTMLDivElement>(null);
  const move = (dir: number) => shelf.current?.scrollBy({ left: dir * (shelf.current.firstElementChild?.clientWidth || 300), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return <section className={`${wrap} py-16 sm:py-24`}><Eyebrow>{label}</Eyebrow>
    <div className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-5"><h2 className={`${title} text-[clamp(3.2rem,6vw,6rem)]`}>{heading}</h2>{featured ? <div className="flex gap-2"><button className={`${iconButton} rotate-180 border border-line`} aria-label="Previous products" onClick={() => move(-1)}><Icon name="arrow" /></button><button className={`${iconButton} border border-line`} aria-label="Next products" onClick={() => move(1)}><Icon name="arrow" /></button></div> : <a className={outline} href={link('shop')}>View all products <Icon name="arrow" size={18} /></a>}</div>
    <div ref={shelf} className={featured ? 'mx-auto flex max-w-[720px] snap-x gap-4 overflow-x-auto pb-4 [&>*]:w-[min(85%,390px)] [&>*]:flex-none [&>*]:snap-start' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'}>{(featured ? products.filter(p => p.stock) : products).map(p => <Card key={p.id} product={p} add={add} quick={quick} />)}</div>
  </section>;
}

function Home({ add, quick }: { add: Add; quick: (p: Product) => void }) {
  return <>
    <Hero /><FeatureStrip />
    <Scene id="chapter-one" image="bath" label="02 / THE CHALLENGE" heading={<>YOU SEE A STAIN.<br />WE SEE A <span className="text-aqua">CHALLENGE.</span></>}><p>Toilet care rarely gets the same attention as the rest of the home. We wanted to change that.</p></Scene>
    <Demo /><DesignNotes />
    <ProductShelf label="05 / THE COLLECTION" heading="Find your kind of fresh." add={add} quick={quick} />
    <Scene image="water" label="06 / THE VANTA STORY" heading={<>DESIGNED FOR THE<br /><span className="text-aqua">OVERLOOKED.</span></>}><a className={outline} href={link('story')}>Read our story <Icon name="arrow" size={18} /></a></Scene>
    <ProductShelf label="07 / FEATURED EDITIONS" heading="Start with these." add={add} quick={quick} featured />
    <Scene image="hero" label="08 / MAKE IT VANTA" heading={<>A FRESH SPACE<br />STARTS <span className="text-aqua">HERE.</span></>} tall><a className={primary} href={link('shop')}>Shop Now <Icon name="arrow" size={18} /></a></Scene>
  </>;
}

function Shop({ add, quick }: { add: Add; quick: (p: Product) => void }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [available, setAvailable] = useState(false);
  const filtered = products.filter(p => (category === 'All' || p.family === category) && (!available || p.stock) && `${p.name} ${p.family}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0);
  return <><PageIntro label="01 / THE COLLECTION" heading={<>FIND YOUR KIND OF <span className="text-aqua">FRESH.</span></>}>Explore three concept editions. Prices and availability are for this storefront preview.</PageIntro>
    <div className={`${wrap} py-10 sm:py-14`}>
      <div className="grid gap-4 md:grid-cols-[1fr_220px_auto] md:items-end">
        <label className="text-sm">Search products<input type="search" placeholder="Search the collection" className={`${field} mt-2`} value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label className="text-sm">Sort by<select className={`${field} mt-2`} value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        <label className="flex min-h-12 items-center gap-2 text-sm"><input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} className="size-5 accent-aqua" /> Available only</label>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">{['All', ...products.map(p => p.family)].map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)} className={`min-h-11 border px-4 text-sm ${category === c ? 'border-aqua bg-aqua text-night' : 'border-line hover:border-aqua'}`}>{c}</button>)}</div>
      <p aria-live="polite" className="my-5 text-sm text-mist">{filtered.length} {filtered.length === 1 ? 'edition' : 'editions'}</p>
      {filtered.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(p => <Card key={p.id} product={p} add={add} quick={quick} />)}</div> : <div className="border border-line p-6"><p>No editions match your filters.</p><button className={`${outline} mt-4`} onClick={() => { setQuery(''); setCategory('All'); setAvailable(false); setSort('featured'); }}>Clear filters</button></div>}
    </div></>;
}

function Quantity({ value, set, name = 'Quantity' }: { value: number; set: (n: number) => void; name?: string }) {
  return <div role="group" aria-label={name} className="inline-flex items-center border border-line">
    <button type="button" className={`${iconButton} disabled:text-mist`} disabled={value <= 1} aria-label={`Decrease ${name.toLowerCase()}`} onClick={() => set(value - 1)}><Icon name="minus" size={16} /></button>
    <output className="min-w-8 text-center text-sm tabular-nums">{value}</output>
    <button type="button" className={`${iconButton} disabled:text-mist`} disabled={value >= 99} aria-label={`Increase ${name.toLowerCase()}`} onClick={() => set(value + 1)}><Icon name="plus" size={16} /></button>
  </div>;
}

function Purchase({ product, add, preview = false }: { product: Product; add: Add; preview?: boolean }) {
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  return <div className="min-w-0">
    <p className="text-sm font-bold uppercase tracking-widest" style={{ color: product.color }}>{product.family} / {product.stock ? 'Available in preview' : 'Unavailable'}</p>
    <h2 className={`${title} mt-3 text-6xl`}>VANTA {product.name}</h2>
    <p className="mt-4 text-xl font-bold">{money(price(product, size))}</p><p className="mt-3 text-mist">{product.note}</p>
    {!preview && <fieldset className="mt-6"><legend className="mb-2 text-sm font-bold">Fragrance edition</legend><div className="flex flex-wrap gap-2">{products.map(p => <a key={p.id} href={link(`product/${p.id}`)} aria-current={p.id === product.id ? 'true' : undefined} className={`inline-flex min-h-11 items-center border px-3 text-sm ${p.id === product.id ? 'border-aqua text-aqua' : 'border-line hover:border-aqua'}`}>{p.name}</a>)}</div></fieldset>}
    <fieldset className="mt-5"><legend className="mb-2 text-sm font-bold">Size</legend><div className="flex gap-2">{sizes.map(s => <button type="button" key={s} aria-pressed={s === size} onClick={() => setSize(s)} className={`min-h-11 border px-4 text-sm ${s === size ? 'border-aqua text-aqua' : 'border-line hover:border-aqua'}`}>{s}</button>)}</div></fieldset>
    <div className="mt-5"><p className="mb-2 text-sm font-bold">Quantity</p><Quantity value={qty} set={setQty} /></div>
    <div className="mt-5 grid gap-2 sm:grid-cols-2"><button disabled={!product.stock} onClick={() => add(product, size, qty)} className={`${primary} disabled:bg-line disabled:text-white`}>{product.stock ? 'Add to Cart' : 'Unavailable'} <Icon name="bag" size={17} /></button>{!preview && <button disabled={!product.stock} className={`${outline} disabled:text-mist`} onClick={() => add(product, size, qty, true)}>Buy Now <Icon name="arrow" size={17} /></button>}</div>
    {preview && <a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-aqua" href={link(`product/${product.id}`)}>Full product details <Icon name="arrow" size={16} /></a>}
  </div>;
}

function ProductPage({ product, add, quick }: { product: Product; add: Add; quick: (p: Product) => void }) {
  const [view, setView] = useState(false);
  const [angle, setAngle] = useState(0);
  const info = [
    ['Specifications', 'Concept packaging: angled-neck bottle shown in two proposed sizes, 500 mL and 750 mL. Final packaging has not been verified.'],
    ['Usage instructions', 'Follow the application, contact time and rinsing instructions on the actual product label. This storefront preview is not a substitute for those directions.'],
    ['Ingredients & safety', 'The verified ingredient list and safety documentation have not been supplied. Never mix cleaning products and always follow the actual product’s precautions.'],
    ['Benefits', 'The angled-neck format is a packaging concept. No efficacy, surface compatibility or disinfection claims are made.'],
    ['Reviews', 'No verified reviews have been supplied.'],
    ['FAQs', 'Can I purchase this product today? No. This is a storefront preview; no orders or payments are taken.'],
  ];
  return <><PageIntro label="VANTA / PRODUCT DESIGN" heading={<>POWER THAT <span className="text-aqua">YOU CAN SEE.</span></>} />
    <div className={`${wrap} grid gap-8 py-12 lg:grid-cols-[1.14fr_.86fr] lg:gap-14`}>
      <div>
        <div className="relative overflow-hidden border border-line bg-night">
          <Photo image={product.id} alt={`VANTA ${product.name} ${view ? 'label close-up' : 'front packaging concept'}`} className={`h-[450px] w-full transition-transform duration-500 motion-safe:[animation:product-float_linear_both] motion-safe:[animation-timeline:view()] ${view ? 'object-cover object-[center_55%]' : 'object-contain'}`} />
          <span className="absolute bottom-3 left-3 bg-night px-2 py-1 text-xs uppercase tracking-wider text-mist">Concept packaging</span>
        </div>
        <div className="my-3 flex flex-wrap gap-2">{['Front view', 'Label close-up'].map((v, i) => <button key={v} aria-pressed={view === Boolean(i)} className={`${outline} ${view === Boolean(i) ? 'border-aqua text-aqua' : ''}`} onClick={() => setView(Boolean(i))}>{v}</button>)}</div>
        <label className="mt-5 block max-w-sm text-sm text-mist">Preview angle <span className="text-white">{angle}°</span><input className="block h-11 w-full accent-aqua" type="range" min="-25" max="25" value={angle} onChange={e => setAngle(Number(e.target.value))} /></label>
        <div className="grid h-45 place-items-center overflow-hidden border border-line bg-night" style={{ perspective: '400px' }}><div style={{ transform: `rotateY(${angle}deg) rotateZ(${angle / 5}deg)` }}><Photo image={product.id} alt="" className="h-44 object-contain" /></div></div>
        <div className="mt-10 divide-y divide-line border-y border-line">{info.map(([name, body]) => <details key={name}><summary className="min-h-12 py-4 text-base font-bold marker:text-aqua">{name}</summary><p className="pb-5 text-sm leading-relaxed text-mist">{body}</p>{name === 'Reviews' && <a className="inline-flex min-h-11 items-center text-sm text-aqua" href={link('reviews')}>Visit Reviews &amp; Community</a>}</details>)}</div>
      </div>
      <div className="row-start-1 self-start border border-line bg-panel p-5 sm:p-8 lg:sticky lg:top-24 lg:col-start-2"><Purchase product={product} add={add} /></div>
    </div>
    <section className={`${wrap} pb-20`}><Eyebrow>EXPLORE OTHER EDITIONS</Eyebrow><h2 className={`${title} mb-6 mt-4 text-5xl`}>Related products</h2><div className="grid gap-4 sm:grid-cols-2">{products.filter(p => p.id !== product.id).map(p => <Card key={p.id} product={p} add={add} quick={quick} />)}</div></section>
  </>;
}

function Story() {
  const [chapter, setChapter] = useState(0);
  const chapters = [
    ['The brief', 'Make an overlooked routine feel considered, from the shape of the bottle to the clarity of the directions.'],
    ['The form', 'Explore a curved-neck format and use an editorial palette to distinguish the three concept editions.'],
    ['The standard', 'Keep verified formulation, usage and customer feedback separate from visual storytelling.'],
  ];
  return <>
    <PageIntro label="VANTA / OUR STORY" heading={<>BEHIND EVERY FRESH SPACE, <span className="text-aqua">THERE’S A STORY.</span></>}>A design study for a space we use every day.</PageIntro>
    <Scene image="water" label="01 / THE PHILOSOPHY" heading={<>CARE FOR WHAT<br />GETS <span className="text-aqua">OVERLOOKED.</span></>} tall><p>We started with the bathroom: a private, everyday space that deserves as much thought as any other room.</p></Scene>
    <section className={`${wrap} py-20`}><Eyebrow>02 / CONCEPT DEVELOPMENT</Eyebrow><h2 className={`${title} mb-7 mt-4 text-6xl`}>From brief to bottle</h2>
      <div className="flex gap-2 overflow-x-auto pb-3" role="group" aria-label="Development chapters">{chapters.map(([name], i) => <button className={`min-h-12 shrink-0 border px-4 text-sm font-bold ${i === chapter ? 'border-aqua bg-aqua text-night' : 'border-line'}`} aria-pressed={i === chapter} key={name} onClick={() => setChapter(i)}>0{i + 1} / {name}</button>)}</div>
      <div className="relative mt-4 overflow-hidden border border-line bg-panel p-7 sm:p-12"><div className="absolute inset-x-0 top-0 h-0.5 origin-left bg-aqua transition-transform" style={{ transform: `scaleX(${(chapter + 1) / chapters.length})` }} /><h3 className={`${title} text-5xl`}>{chapters[chapter][0]}</h3><p className="mt-4 max-w-lg text-mist">{chapters[chapter][1]}</p></div>
    </section>
    <Scene image="hero" label="03 / THE DESIGN" heading={<>MEET <span className="text-aqua">VANTA.</span></>}><a className={primary} href={link('shop')}>Browse the collection <Icon name="arrow" size={18} /></a></Scene>
  </>;
}

function Ingredients() {
  const [current, setCurrent] = useState(0);
  const topics = [
    ['Ingredient list', 'A verified ingredient declaration has not been provided. This page does not identify any specific ingredients or concentrations.'],
    ['Formulation', 'The molecular artwork is decorative. It does not represent the formula or demonstrate how the product performs.'],
    ['Safety documents', 'Refer to the actual product label and safety information when available. No compatibility or efficacy claims are made here.'],
  ];
  return <><PageIntro label="VANTA / INGREDIENTS & TECHNOLOGY" heading={<>WHAT GOES INTO A <span className="text-aqua">POWERFUL CLEAN?</span></>}>What we can share about the concept, and what still needs verification.</PageIntro>
    <section className={`${wrap} grid items-center gap-8 py-16 lg:grid-cols-2`}>
      <div className="overflow-hidden border border-line bg-panel">
        <svg aria-hidden="true" viewBox="0 0 640 420" className="w-full">
          <defs><radialGradient id="orb"><stop stopColor="#bffcff"/><stop offset="0.34" stopColor="#3dcbef"/><stop offset="1" stopColor="#123c68"/></radialGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#183a50" /></pattern></defs>
          <rect width="640" height="420" fill="url(#grid)" />
          <g className="origin-center transition-transform duration-500" style={{ transform: `rotate(${current * 25}deg)` }}>
            <g fill="none" stroke="#387d9c" strokeWidth="2"><ellipse cx="320" cy="210" rx="190" ry="74" transform="rotate(28 320 210)" /><ellipse cx="320" cy="210" rx="190" ry="74" transform="rotate(-38 320 210)" /><ellipse cx="320" cy="210" rx="190" ry="74" transform="rotate(90 320 210)" /></g>
            <circle cx="320" cy="210" r="64" fill="url(#orb)" />
            {[[157, 122, 19], [461, 106, 18], [477, 292, 25], [321, 367, 15], [316, 54, 12], [183, 301, 16]].map(([x,y,r]) => <circle key={x} cx={x} cy={y} r={r} fill="url(#orb)" />)}
          </g>
        </svg>
      </div>
      <div><Eyebrow>FORMULATION NOTES</Eyebrow><div className="mt-5 divide-y divide-line border-y border-line">{topics.map(([label, description], i) => <div key={label}><button aria-expanded={i === current} onClick={() => setCurrent(i)} className="flex min-h-14 w-full items-center justify-between gap-2 text-left text-lg font-bold">{label}<span className="text-aqua"><Icon name={i === current ? 'minus' : 'plus'} /></span></button>{i === current && <p className="pb-5 leading-relaxed text-mist">{description}</p>}</div>)}</div></div>
    </section>
    <Scene image="hero" label="VANTA / THE BOTTLE" heading={<>THE FINISHED <span className="text-aqua">CONCEPT.</span></>}><a href={link('product/original')} className={outline}>Explore the packaging <Icon name="arrow" size={18} /></a></Scene>
  </>;
}

function Reviews() {
  return <><PageIntro label="VANTA / REVIEWS & COMMUNITY" heading={<>REAL HOMES. <span className="text-aqua">REAL PERSPECTIVES.</span></>}>We only publish feedback and gallery submissions once they can be verified.</PageIntro>
    <section className={`${wrap} grid gap-6 py-16 md:grid-cols-2`}>
      <div className="border border-line bg-panel p-6 sm:p-10"><Eyebrow>01 / CUSTOMER REVIEWS</Eyebrow><h2 className={`${title} mt-4 text-5xl`}>No verified reviews yet</h2><p className="mt-4 text-mist">Customer ratings and quotes will appear here when verified feedback is available.</p></div>
      <div className="border border-line bg-panel p-6 sm:p-10"><Eyebrow>02 / COMMUNITY GALLERY</Eyebrow><h2 className={`${title} mt-4 text-5xl`}>No customer photos yet</h2><p className="mt-4 text-mist">The images elsewhere on this site are campaign concepts, not customer photos.</p></div>
    </section>
    <Scene image="bath" label="VANTA / CAMPAIGN ARTWORK" heading={<>TAKE CARE OF <span className="text-aqua">YOUR SPACE.</span></>}><a className={outline} href={link('journal')}>Explore care guides <Icon name="arrow" size={18} /></a></Scene>
  </>;
}

function JournalCard({ article }: { article: typeof articles[number] }) {
  return <article className="group min-w-0 border border-line bg-panel"><a href={link(`article/${article.id}`)} className="block">
    <div className="overflow-hidden"><Photo image={article.image} alt="" className="aspect-[16/10] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></div>
    <div className="p-5"><p className="text-sm font-bold uppercase tracking-widest text-aqua">{article.category}</p><div className="mt-2 flex items-center justify-between gap-2"><h2 className={`${title} text-4xl`}>{article.name}</h2><Icon name="diagonal" size={18} /></div><p className="mt-3 text-sm text-mist">{article.intro}</p></div>
  </a></article>;
}

function Journal() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const results = articles.filter(a => (category === 'All' || a.category === category) && `${a.name} ${a.intro}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <><PageIntro label="VANTA / THE JOURNAL" heading={<>THE FRESH <span className="text-aqua">EDIT.</span></>}>A field guide to caring for the space you use every day.</PageIntro><section className={`${wrap} py-12 sm:py-16`}>
    <label className="block max-w-lg text-sm">Search articles<input type="search" className={`${field} mt-2`} value={q} onChange={e => setQ(e.target.value)} placeholder="Search the journal" /></label>
    <div className="my-5 flex flex-wrap gap-2">{['All', 'Care Guide', 'Rituals'].map(c => <button aria-pressed={c === category} onClick={() => setCategory(c)} key={c} className={`min-h-11 border px-4 text-sm ${c === category ? 'border-aqua bg-aqua text-night' : 'border-line'}`}>{c}</button>)}</div>
    <p className="my-4 text-sm text-mist" aria-live="polite">{results.length} {results.length === 1 ? 'article' : 'articles'}</p>
    {results.length ? <div className="flex snap-x gap-4 overflow-x-auto pb-4 [&>*]:min-w-[min(84%,320px)] [&>*]:flex-1 [&>*]:snap-start">{results.map(a => <JournalCard key={a.id} article={a} />)}</div> : <p className="border border-line p-6">No articles match. Try another search or category.</p>}
  </section></>;
}

function Article({ article }: { article: typeof articles[number] }) {
  return <><PageIntro label={`THE JOURNAL / ${article.category}`} heading={article.name}>{article.intro}</PageIntro>
    <Photo image={article.image} alt="" className="h-[clamp(260px,42vw,550px)] w-full object-cover" />
    <article className="mx-auto max-w-[720px] px-5 py-14 sm:py-20">
      <a className="inline-flex min-h-11 items-center text-sm font-bold text-aqua" href={link('journal')}>← Back to the journal</a>
      {article.sections.map(([name, text], i) => <section key={name} className="mt-8 border-t border-line pt-7"><p className="text-sm font-bold text-aqua">0{i + 1}</p><h2 className={`${title} mt-3 text-5xl`}>{name}</h2><p className="mt-4 leading-relaxed text-mist">{text}</p></section>)}
    </article>
    <section className={`${wrap} pb-20`}><Eyebrow>KEEP READING</Eyebrow><h2 className={`${title} mb-6 mt-4 text-5xl`}>Related articles</h2><div className="grid gap-4 sm:grid-cols-2">{articles.filter(a => a.id !== article.id).map(a => <JournalCard key={a.id} article={a} />)}</div></section>
  </>;
}

function Contact() {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setCopied(false);
    setDraft(`From: ${data.get('name')} <${data.get('email')}>\nTopic: ${data.get('topic')}\n\n${data.get('message')}`);
  };
  return <><PageIntro label="VANTA / SUPPORT" heading={<>LET’S <span className="text-aqua">TALK.</span></>}>Questions about the concept, care directions or the storefront preview?</PageIntro>
    <section className={`${wrap} grid gap-8 py-14 md:grid-cols-[.75fr_1.25fr]`}>
      <div><Eyebrow>SUPPORT INFORMATION</Eyebrow><p className="mt-5 max-w-sm leading-relaxed text-mist">There’s no published support address for this preview. You can prepare and copy a draft below, but the site won’t send or store your message.</p><a className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-aqua" href={link('how')}>Read the usage guide <Icon name="arrow" size={17} /></a></div>
      <form className="grid gap-4 border border-line bg-panel p-5 sm:p-8" onSubmit={submit}>
        <label className="text-sm">Name<input name="name" autoComplete="name" required maxLength={120} className={`${field} mt-2`} /></label>
        <label className="text-sm">Email<input name="email" type="email" autoComplete="email" required maxLength={180} className={`${field} mt-2`} /></label>
        <label className="text-sm">Topic<select name="topic" className={`${field} mt-2`}><option>Product question</option><option>Shopping preview</option><option>General feedback</option></select></label>
        <label className="text-sm">Message<textarea name="message" rows={5} required maxLength={2000} className={`${field} mt-2`} /></label>
        <button className={`${primary} justify-self-start`}>Prepare message <Icon name="arrow" size={18} /></button>
        {draft && <div aria-live="polite" className="grid gap-3 border-t border-line pt-4"><label className="text-sm font-bold">Your draft<textarea className={`${field} mt-2`} rows={5} value={draft} readOnly onFocus={e => e.currentTarget.select()} /></label><button type="button" className={`${outline} justify-self-start`} onClick={async e => { const box = e.currentTarget.parentElement?.querySelector('textarea'); try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { box?.focus(); box?.select(); } }}>{copied ? 'Draft copied' : 'Copy draft'}</button></div>}
      </form>
    </section></>;
}

function Footer() {
  return <footer className="border-t border-line bg-panel"><div className={`${wrap} grid gap-8 py-12 md:grid-cols-[1.3fr_1fr_1fr]`}>
    <div><a href={link()} className="inline-flex min-h-11 items-center text-2xl font-bold tracking-[.23em]">VANTA<span className="ml-1 -mt-3 size-1.5 bg-aqua" /></a><p className="mt-2 max-w-xs text-sm leading-relaxed text-mist">A premium toilet care concept. This preview does not take orders or payments.</p></div>
    <div><p className="text-sm font-bold uppercase tracking-widest text-aqua">Explore</p><div className="mt-2 flex flex-wrap gap-x-5">{nav.map(([name, to]) => <a className="inline-flex min-h-11 items-center text-sm hover:text-aqua" key={to} href={link(to)}>{name}</a>)}</div></div>
    <div><p className="text-sm font-bold uppercase tracking-widest text-aqua">Support</p><div className="mt-2 flex flex-wrap gap-x-5">{[['Reviews & Community', 'reviews'], ['Contact', 'contact']].map(([name, to]) => <a className="inline-flex min-h-11 items-center text-sm hover:text-aqua" key={to} href={link(to)}>{name}</a>)}</div></div>
  </div><div className={`${wrap} border-t border-line py-5 text-sm text-mist`}>© {new Date().getFullYear()} VANTA · Concept storefront</div></footer>;
}

function Modal({ label, children, close }: { label: string; children: ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    el?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { el?.close(); document.body.style.overflow = old; if (previous?.isConnected) previous.focus(); };
  }, []);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [label]);
  return <dialog ref={dialog} aria-label={label} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[620px] overflow-y-auto border border-line bg-panel text-white backdrop:bg-black/75">
    <div className="p-5 sm:p-8"><div className="mb-4 flex items-center justify-between gap-3"><h2 ref={heading} tabIndex={-1} className={`${title} text-4xl focus:outline-none`}>{label}</h2><button className={iconButton} aria-label={`Close ${label.toLowerCase()}`} onClick={close}><Icon name="close" /></button></div>{children}</div>
  </dialog>;
}

function Bag({ lines, setLines, checkout, setCheckout, close }: { lines: Line[]; setLines: (lines: Line[]) => void; checkout: boolean; setCheckout: (checkout: boolean) => void; close: () => void }) {
  const total = lines.reduce((sum, item) => sum + price(products.find(p => p.id === item.id)!, item.size) * item.qty, 0);
  return <Modal label={checkout ? 'Checkout preview' : 'Your bag'} close={close}>
    {!lines.length ? <><p className="text-mist">Your bag is empty.</p><a className={`${primary} mt-5`} href={link('shop')} onClick={close}>Browse products <Icon name="arrow" size={18} /></a></> : <>
      {checkout && <p className="mb-4 border border-line bg-night p-4 text-sm text-mist">This is a checkout preview. No order will be placed, and no payment or delivery details are collected.</p>}
      <div className="divide-y divide-line">{lines.map((item, i) => {
        const product = products.find(p => p.id === item.id)!;
        return <div className="flex gap-3 py-3" key={`${item.id}-${item.size}`}><Photo image={product.id} alt="" className="h-24 w-16 shrink-0 object-cover" /><div className="flex-1"><p className="font-bold">{product.name}</p><p className="text-sm text-mist">{item.size} · {money(price(product, item.size))}{checkout ? ` × ${item.qty}` : ''}</p>
          {!checkout && <div className="mt-2 flex flex-wrap items-center gap-2"><Quantity value={item.qty} name={`${product.name} ${item.size} quantity`} set={qty => setLines(lines.map((row, n) => n === i ? { ...row, qty } : row))} /><button className="min-h-11 px-2 text-sm text-aqua" onClick={() => setLines(lines.filter((_, n) => n !== i))}>Remove</button></div>}</div><span className="text-sm font-bold">{money(price(product, item.size) * item.qty)}</span></div>;
      })}</div>
      <div className="mt-3 flex items-center justify-between border-t border-line py-4 font-bold"><span>Subtotal</span><span>{money(total)}</span></div>
      {checkout ? <button className={outline} onClick={() => setCheckout(false)}>Back to bag</button> : <button className={primary} onClick={() => setCheckout(true)}>Preview checkout <Icon name="arrow" size={18} /></button>}
    </>}
  </Modal>;
}

export default function App() {
  const route = useRoute();
  const [modal, setModal] = useState<'bag' | 'quick' | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [checkout, setCheckout] = useState(false);
  const count = lines.reduce((n, item) => n + item.qty, 0);
  const close = () => setModal(null);
  useEffect(() => { setModal(null); }, [route]);
  const add: Add = (product, size, qty, buy) => {
    if (!product.stock) return;
    setLines(old => old.some(item => item.id === product.id && item.size === size)
      ? old.map(item => item.id === product.id && item.size === size ? { ...item, qty: Math.min(99, item.qty + qty) } : item)
      : [...old, { id: product.id, size, qty }]);
    setCheckout(Boolean(buy));
    setModal('bag');
  };
  const quick = (product: Product) => { setSelected(product); setModal('quick'); };
  const product = route.startsWith('product/') ? products.find(p => p.id === route.split('/')[1]) : undefined;
  const article = route.startsWith('article/') ? articles.find(a => a.id === route.split('/')[1]) : undefined;
  useEffect(() => { document.title = route ? `${product?.name ?? article?.name ?? pageTitles[route] ?? 'Page not found'} | VANTA` : 'VANTA — The Science of a Fresher Clean'; }, [route, product, article]);
  let page: ReactNode;
  if (!route) page = <Home add={add} quick={quick} />;
  else if (route === 'shop') page = <Shop add={add} quick={quick} />;
  else if (route === 'story') page = <Story />;
  else if (route === 'how') page = <><PageIntro label="VANTA / HOW IT WORKS" heading={<>THE CLEANING <span className="text-aqua">SEQUENCE.</span></>}>Explore four label-led steps. The visuals illustrate the process; they do not demonstrate verified results.</PageIntro><Demo /></>;
  else if (route === 'ingredients') page = <Ingredients />;
  else if (route === 'reviews') page = <Reviews />;
  else if (route === 'journal') page = <Journal />;
  else if (route === 'contact') page = <Contact />;
  else if (product) page = <ProductPage product={product} add={add} quick={quick} />;
  else if (article) page = <Article article={article} />;
  else page = <PageIntro label="VANTA / 404" heading="Page not found"><a className={primary} href={link()}>Back to home <Icon name="arrow" size={18} /></a></PageIntro>;
  return <>
    <Header route={route} count={count} openCart={() => { setCheckout(false); setModal('bag'); }} />
    <main id="content" tabIndex={-1} key={route} className={`min-h-[55vh] focus:outline-none ${route ? 'motion-safe:[animation:page-in_240ms_ease-out]' : ''}`}>{page}</main>
    <Footer />
    {modal === 'quick' && selected && <Modal key="quick" label="Quick view" close={close}><Purchase product={selected} add={add} preview /></Modal>}
    {modal === 'bag' && <Bag key="bag" lines={lines} setLines={setLines} checkout={checkout} setCheckout={setCheckout} close={close} />}
  </>;
}
