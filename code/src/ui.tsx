import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ImageOff, X } from 'lucide-react'
import { money, pricing, type Product } from './commerce'

export const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-14'
export const btn = 'inline-flex min-h-11 items-center justify-center gap-3 border border-espresso bg-espresso px-5 py-2.5 text-sm font-semibold tracking-[.09em] text-cream transition hover:bg-mocha'
export const outline = 'inline-flex min-h-11 items-center justify-center gap-3 border border-espresso/40 px-5 py-2.5 text-sm font-semibold tracking-[.09em] hover:border-espresso hover:bg-almond'
export const icon = 'inline-flex size-11 shrink-0 items-center justify-center hover:bg-espresso/5'
export const input = 'min-h-11 w-full border border-espresso/25 bg-cream px-3 py-2 text-sm'
export const eyebrow = 'text-sm font-semibold uppercase tracking-[.19em] text-mocha'
export const title = 'font-display text-4xl leading-tight sm:text-5xl'
export const panel = 'border border-espresso/15 bg-cream p-5 sm:p-7'
export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState('')
  return !src || failed === src ? <span className={`flex items-center justify-center gap-2 bg-almond text-sm ${className}`}><ImageOff size={18}/> Image unavailable</span> : <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(src)} />
}
export function Price({ product, size, large }: { product: Product; size?: string; large?: boolean }) {
  const { original, price, off } = pricing(product, size)
  return <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">{off > 0 && <del className="text-sm text-mocha">{money(original)}</del>}<strong className={large ? 'font-display text-3xl font-medium' : 'text-[17px] font-bold'}>{money(price)}</strong>{off > 0 && <span className="bg-almond px-2 py-1 text-xs font-semibold tracking-wide text-mocha">{off}% OFF</span>}</div>
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-1.5 text-sm font-semibold">{label}{children}</label>
}
export function PageHeading({ label, heading, copy }: { label: string; heading: string; copy?: string }) {
  return <div className="mb-8 space-y-2"><p className={eyebrow}>{label}</p><h1 className={title}>{heading}</h1>{copy && <p className="max-w-xl text-sm leading-6 text-mocha">{copy}</p>}</div>
}
export function Modal({ heading, children, close, drawer = false }: { heading: string; children: ReactNode; close: () => void; drawer?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog?.close(); document.body.style.overflow = previous }
  }, [])
  return <dialog ref={ref} aria-label={heading} onCancel={(e) => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className={`fixed max-h-[100dvh] max-w-full overflow-auto border-none bg-cream p-0 text-espresso backdrop:bg-espresso/45 ${drawer ? 'inset-y-0 right-0 left-auto m-0 h-[100dvh] w-[min(100%,480px)] animate-drawer' : 'inset-0 m-auto w-[min(92%,570px)] animate-enter'}`}><div className="p-5 sm:p-7"><div className="mb-5 flex items-center justify-between gap-3 border-b border-espresso/15 pb-3"><h2 className="font-display text-2xl">{heading}</h2><button className={icon} onClick={close} aria-label="Close"><X size={21}/></button></div>{children}</div></dialog>
}
