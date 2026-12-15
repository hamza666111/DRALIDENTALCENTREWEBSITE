/** Responsive srcset for Unsplash URLs (auto=format serves AVIF/WebP where supported). */
export const srcSet = (src: string) =>
  src.includes('images.unsplash.com') ? [480, 800, 1200, 1600].map((w) => `${src.replace(/w=\d+/, `w=${w}`)} ${w}w`).join(', ') : undefined

// Optimised WebP copies of the supplied portrait PNGs (same pixels, a fraction of the size).
const portraitWidths: Record<string, number> = {
  '/team/dr-ali-azhar.png': 365,
  '/team/dr-maria-khan.png': 477,
  '/team/dr-usman-tariq.png': 477,
}
/** src/srcSet for a clinician portrait: WebP when an optimised copy exists, else the original. */
export function portraitImage(src: string, sizes: string) {
  const width = portraitWidths[src]
  if (!width) return { src }
  const base = src.replace('/team/', '/team/home/').replace('.png', '')
  return { src: `${base}-${width}.webp`, srcSet: `${base}-160.webp 160w, ${base}-${width}.webp ${width}w`, sizes }
}
