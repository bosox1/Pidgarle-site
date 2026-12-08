import { useCallback, useEffect, useRef, useState } from 'react'
import SectionDivider from './SectionDivider'
import { PHOTOS, PHOTO_CREDIT } from '../data/site'

// Розміри клітинок сітки. Повні назви класів — щоб Tailwind їх побачив при збірці.
// Мобілка: 2 колонки, десктоп (md+): 4 колонки.
const LAYOUT = {
  big:     'col-span-2 md:col-span-3 md:row-span-2',
  feature: 'col-span-2 row-span-2',
  wide:    'col-span-2',
  tall:    'row-span-2',
  cell:    '',
}

const src = (file, w) => `/photos/${file}-${w}.webp`
const pad = (n) => String(n).padStart(2, '0')

export default function Gallery() {
  const [open, setOpen] = useState(null) // індекс відкритого фото або null
  const total = PHOTOS.length

  const close = useCallback(() => setOpen(null), [])
  const step  = useCallback((d) => setOpen((i) => (i + d + total) % total), [total])

  return (
    <section id="photos" className="px-6 md:px-12 py-20 md:py-32 relative">
      <SectionDivider label="/ / Фото" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2 [grid-auto-flow:dense]"
        style={{ gridAutoRows: 'clamp(150px, 17vw, 300px)' }}>
        {PHOTOS.map((p, i) => (
          <button key={p.file} type="button" onClick={() => setOpen(i)}
            aria-label={`Відкрити фото: ${p.alt}`}
            className={`reveal group relative overflow-hidden bg-grey ${LAYOUT[p.layout] ?? ''}`}
            style={{ transitionDelay: `${(i % 4) * 80}ms`, cursor: 'crosshair' }}>

            <img src={src(p.file, 800)} alt={p.alt} loading="lazy" decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition duration-500 ease-out
                         brightness-[0.85] group-hover:brightness-100 group-hover:scale-[1.04]"
              style={{ objectPosition: p.pos }} />

            {/* номер кадру, як у Склад */}
            <span aria-hidden="true"
              className="absolute top-2 left-3 font-vt323 text-2xl leading-none text-cream/60 group-hover:text-red transition-colors">
              {pad(i + 1)}
            </span>

            {/* червона лінія знизу при наведенні */}
            <span aria-hidden="true"
              className="absolute bottom-0 left-0 w-full h-[2px] bg-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </button>
        ))}
      </div>

      <p className="reveal mt-4 text-right text-[0.6rem] tracking-[0.3em] uppercase text-cream/40">
        Фото:{' '}
        <a href={PHOTO_CREDIT.url} target="_blank" rel="noopener noreferrer"
          className="no-underline normal-case tracking-[0.15em] text-red hover:text-cream transition-colors">
          {PHOTO_CREDIT.handle} ↗
        </a>
      </p>

      {open !== null && (
        <Lightbox index={open} onClose={close} onStep={step} />
      )}
    </section>
  )
}

function Lightbox({ index, onClose, onStep }) {
  const photo = PHOTOS[index]
  const touchX = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft')  onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden' // не скролимо сторінку під лайтбоксом
    closeBtn.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onStep])

  // свайп на телефоні
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) onStep(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  const navBtn = 'absolute top-1/2 -translate-y-1/2 font-vt323 text-5xl md:text-6xl px-3 md:px-6 py-4 text-cream/50 hover:text-red transition-colors'

  return (
    <div role="dialog" aria-modal="true" aria-label={photo.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'rgba(8,8,8,0.96)' }}
      onClick={onClose} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>

      <img key={photo.file} src={src(photo.file, 1600)} alt={photo.alt}
        className="max-w-[92vw] max-h-[82vh] object-contain"
        style={{ boxShadow: '0 0 0 1px rgba(192,57,43,0.3)' }}
        onClick={(e) => e.stopPropagation()} />

      <button type="button" aria-label="Попереднє фото" className={`${navBtn} left-0`}
        onClick={(e) => { e.stopPropagation(); onStep(-1) }}>‹</button>
      <button type="button" aria-label="Наступне фото" className={`${navBtn} right-0`}
        onClick={(e) => { e.stopPropagation(); onStep(1) }}>›</button>

      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 md:px-12 py-5">
        <span className="font-vt323 text-2xl text-red tracking-widest">
          {pad(index + 1)} / {pad(PHOTOS.length)}
        </span>
        <button ref={closeBtn} type="button" aria-label="Закрити"
          className="text-[0.65rem] tracking-[0.4em] uppercase text-cream/60 hover:text-red transition-colors"
          onClick={onClose}>
          закрити ✕
        </button>
      </div>

      <p className="absolute bottom-5 left-0 right-0 text-center text-[0.65rem] tracking-[0.2em] uppercase text-cream/40 px-6">
        {photo.alt}
      </p>
    </div>
  )
}
