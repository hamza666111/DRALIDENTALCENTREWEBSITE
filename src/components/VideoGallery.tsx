import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { getService, showPreviewNotices, type Video } from '../config/site'
import { Close } from './Icons'
import './videos.css'

const kindLabel: Record<Video['kind'], string> = { informational: 'Informational', awareness: 'Awareness', reel: 'Reel' }

function posterOf(v: Video) {
  if (v.poster) return v.poster
  if (v.source.type === 'youtube') return `https://i.ytimg.com/vi/${v.source.id}/hqdefault.jpg`
  return null
}

const isSample = (v: Video) => v.id.startsWith('sample-')

/** The cover: poster image, the video's first frame, or a neutral placeholder. Keeps the video's own shape. */
function Cover({ v }: { v: Video }) {
  const poster = posterOf(v)
  if (poster) return <img src={poster} alt="" loading="lazy" />
  if (v.source.type === 'file' && v.source.src) return <video src={`${v.source.src}#t=0.1`} preload="metadata" muted playsInline tabIndex={-1} aria-hidden />
  return <span className="vg-placeholder" aria-hidden><span className="data">{ratioLabel(v.aspect)}</span></span>
}

function ratioLabel(a: number) {
  const known: [number, string][] = [[16 / 9, '16:9'], [9 / 16, '9:16'], [1, '1:1'], [4 / 5, '4:5'], [4 / 3, '4:3'], [3 / 4, '3:4']]
  return known.find(([r]) => Math.abs(r - a) < 0.02)?.[1] ?? `${a.toFixed(2)}:1`
}

/** A video card. The frame matches the video's aspect ratio, so reels stay tall and landscape stays wide. */
export function VideoCard({ v, onOpen, showTreatments = true }: { v: Video; onOpen: (v: Video) => void; showTreatments?: boolean }) {
  const treatments = v.treatments.map(getService).filter((s) => !!s)
  return (
    <article className="vg-card">
      <button type="button" className="vg-frame" style={{ aspectRatio: String(v.aspect) }} onClick={() => onOpen(v)} aria-label={`Play video: ${v.title}`}>
        <Cover v={v} />
        <span className="vg-shade" aria-hidden />
        <span className="vg-play" aria-hidden>
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        </span>
        <span className="vg-kind data" aria-hidden>{kindLabel[v.kind]}</span>
        {showPreviewNotices && isSample(v) && <span className="vg-sample">Sample</span>}
      </button>
      <div className="vg-meta">
        <h3 className="vg-title">{v.title}</h3>
        {v.description && <p className="vg-desc">{v.description}</p>}
        {showTreatments && treatments.length > 0 && (
          <p className="vg-tags">{treatments.map((s) => <span key={s!.slug}>{s!.name}</span>)}</p>
        )}
      </div>
    </article>
  )
}

/** Full-screen player sized to the video's shape, over a blurred copy of its cover. */
export function VideoLightbox({ v, onClose }: { v: Video; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [closing, setClosing] = useState(false)
  const close = () => { setClosing(true); window.setTimeout(onClose, 260) }

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    document.documentElement.classList.add('cx-sheet-open')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab') {
        const els = Array.from(document.querySelectorAll<HTMLElement>('.vg-lightbox button, .vg-lightbox a[href], .vg-lightbox video, .vg-lightbox iframe'))
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.documentElement.classList.remove('cx-sheet-open')
      opener?.focus({ preventScroll: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const poster = posterOf(v)
  let player
  if (v.source.type === 'youtube') {
    player = <iframe src={`https://www.youtube-nocookie.com/embed/${v.source.id}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
  } else if (v.source.type === 'file' && v.source.src) {
    player = <video src={v.source.src} poster={poster ?? undefined} controls autoPlay playsInline />
  } else if (v.source.type === 'instagram') {
    player = (
      <div className="vg-external">
        {poster && <img src={poster} alt="" />}
        <a href={v.source.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">Watch on Instagram<span className="sr-only"> (opens in a new tab)</span></a>
      </div>
    )
  } else {
    player = <div className="vg-external"><span className="vg-placeholder"><span className="data">Sample video: add a real file or link in site.ts</span></span></div>
  }

  return createPortal(
    <div className="vg-lightbox" data-closing={closing} role="dialog" aria-modal="true" aria-label={v.title}>
      <div className="vg-backdrop" onClick={close} aria-hidden>
        {poster && <img src={poster} alt="" />}
      </div>
      <figure className="vg-stage" style={{ ['--ar' as string]: String(v.aspect) }}>
        <div className="vg-player">{player}</div>
        <figcaption>
          <span className="data">{kindLabel[v.kind]}</span>
          <strong>{v.title}</strong>
          {v.description && <span>{v.description}</span>}
        </figcaption>
      </figure>
      <button ref={closeRef} type="button" className="vg-close" onClick={close}>
        <Close size={22} />
        <span className="sr-only">Close video</span>
      </button>
    </div>,
    document.body,
  )
}

/** Masonry-style gallery: every card keeps its own shape and the columns stay balanced. */
export default function VideoGallery({ items, showTreatments = true }: { items: Video[]; showTreatments?: boolean }) {
  const [open, setOpen] = useState<Video | null>(null)
  return (
    <>
      <div className="vg-grid">
        {items.map((v) => <VideoCard key={v.id} v={v} onOpen={setOpen} showTreatments={showTreatments} />)}
      </div>
      {open && <VideoLightbox v={open} onClose={() => setOpen(null)} />}
    </>
  )
}
