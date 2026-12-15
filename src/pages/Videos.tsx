import { useMemo, useState } from 'react'
import { Instagram } from '../components/Icons'
import Reveal from '../components/Reveal'
import VideoGallery from '../components/VideoGallery'
import { clinic, galleryVideos, hasVideos, showPreviewNotices, type Video } from '../config/site'
import BookingBand from '../components/BookingBand'

const filters: { id: Video['kind'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All videos' },
  { id: 'informational', label: 'Informational' },
  { id: 'awareness', label: 'Awareness' },
  { id: 'reel', label: 'Reels' },
]

export default function Videos() {
  const all = galleryVideos()
  const [kind, setKind] = useState<(typeof filters)[number]['id']>('all')
  const shown = useMemo(() => (kind === 'all' ? all : all.filter((v) => v.kind === kind)), [all, kind])
  const available = filters.filter((f) => f.id === 'all' || all.some((v) => v.kind === f.id))
  const instagram = clinic.social?.instagram

  return (
    <>
      <header className="page-hero relative overflow-hidden border-b border-line bg-gradient-to-b from-surface to-canvas">
        <div className="aurora" aria-hidden />
        <div className="shell relative py-14 md:py-20">
          <p className="eyebrow enter mb-4">Videos</p>
          <h1 className="display enter enter-2 max-w-[14ch] text-ink">Watch, learn, <em className="gradient-text">smile.</em></h1>
          <p className="enter enter-3 mt-5 max-w-[52ch] text-muted">Short explainers on treatments, everyday oral-care tips and reels from the clinic. Tap any video to play it full screen.</p>
          {instagram && (
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-link enter enter-4 mt-4">
              <Instagram size={18} /> Follow us on Instagram<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </header>

      <section className="py-12 md:py-16" aria-labelledby="videos-title">
        <div className="shell">
          <h2 id="videos-title" className="sr-only">All videos</h2>
          {showPreviewNotices && !hasVideos && (
            <p role="note" className="mb-8 max-w-[760px] rounded-[10px] border border-[#ecd9b4] bg-[#fdf6e9] px-5 py-4 text-[0.92rem] text-[#5c4a26]">
              <strong>Layout preview.</strong> These are samples showing how different video shapes sit together. Add real videos to <code>videos</code> in <code>src/config/site.ts</code>; the page goes live once one is published.
            </p>
          )}
          {available.length > 2 && (
            <div role="group" aria-label="Filter videos" className="mb-8 flex flex-wrap gap-2">
              {available.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={kind === f.id}
                  onClick={() => setKind(f.id)}
                  className={`min-h-[44px] rounded-full border px-5 text-[0.9rem] font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 ${kind === f.id ? 'border-transparent bg-gradient-to-r from-[#0b93c2] to-action text-white shadow-[0_8px_20px_-12px_rgba(0,107,145,0.8)]' : 'border-line bg-surface text-ink hover:border-[#9fd4e7] hover:text-action'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
          <Reveal key={kind}>
            <VideoGallery items={shown} />
          </Reveal>
        </div>
      </section>

      <BookingBand title="Have a question about something you watched?" />
    </>
  )
}
