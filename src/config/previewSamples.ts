import type { CaseStudy, Review, Video } from './site'

/*
 * Layout-preview stand-ins for the Results and Videos pages. Development builds only,
 * always labelled "Sample", never real patients or real reviews. They disappear as soon
 * as real items are added to `cases`, `reviews` or `videos` in site.ts.
 */

export const sampleCases: CaseStudy[] = [
  { id: 'sample-veneers', title: 'Sample case: composite veneers', treatment: 'veneers', clinician: null, consentConfirmed: true, before: '', after: '', summary: 'Sample text. Real cases need documented patient consent.' },
  { id: 'sample-whitening', title: 'Sample case: teeth whitening', treatment: 'teeth-whitening', clinician: null, consentConfirmed: true, before: '', after: '', summary: 'Sample text. Real cases need documented patient consent.' },
  { id: 'sample-aligners', title: 'Sample case: clear aligners', treatment: 'clear-aligners', clinician: null, consentConfirmed: true, before: '', after: '', summary: 'Sample text. Real cases need documented patient consent.' },
  { id: 'sample-implant', title: 'Sample case: dental implant', treatment: 'dental-implants', clinician: null, consentConfirmed: true, before: '', after: '', summary: 'Sample text. Real cases need documented patient consent.' },
]

const sampleText = [
  'Sample review. Replace with a real Google review, copied word for word, with the reviewer’s name as shown on Google.',
  'Sample review. Real reviews scroll here automatically and pause when a visitor hovers or presses pause.',
  'Sample review. Only genuine reviews from the clinic’s Google profile should ever appear on this page.',
]
export const sampleReviews: Review[] = Array.from({ length: 6 }, (_, i) => ({
  author: `Sample reviewer ${i + 1}`,
  source: 'Google',
  date: 'Sample date',
  text: sampleText[i % sampleText.length],
  url: null,
  rating: 5,
}))

export const sampleVideos: Video[] = [
  { id: 'sample-landscape', title: 'Sample: landscape video (16:9)', description: 'Informational videos, e.g. what happens during a root canal.', kind: 'informational', source: { type: 'file', src: '' }, aspect: 16 / 9, treatments: ['rct-root-canal'], published: true },
  { id: 'sample-reel', title: 'Sample: Instagram reel (9:16)', description: 'Reels keep their tall shape.', kind: 'reel', source: { type: 'file', src: '' }, aspect: 9 / 16, treatments: ['teeth-whitening'], published: true },
  { id: 'sample-square', title: 'Sample: square post (1:1)', description: 'Awareness clips of any shape.', kind: 'awareness', source: { type: 'file', src: '' }, aspect: 1, treatments: ['scaling-and-polishing'], published: true },
  { id: 'sample-portrait', title: 'Sample: portrait post (4:5)', kind: 'reel', source: { type: 'file', src: '' }, aspect: 4 / 5, treatments: ['clear-aligners'], published: true },
  { id: 'sample-landscape-2', title: 'Sample: awareness video (16:9)', kind: 'awareness', source: { type: 'file', src: '' }, aspect: 16 / 9, treatments: ['composite-filling'], published: true },
  { id: 'sample-reel-2', title: 'Sample: reel (9:16)', kind: 'reel', source: { type: 'file', src: '' }, aspect: 9 / 16, treatments: ['veneers'], published: true },
]
