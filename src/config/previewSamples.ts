import type { CaseStudy, Review, Video } from './site'

/*
 * Layout-preview stand-ins for the Results and Videos pages. Development builds only,
 * always labelled "Sample", never real patients or real reviews. They disappear as soon
 * as real items are added to `cases`, `reviews` or `videos` in site.ts.
 */

/*
 * Sample before/after cases, several per treatment. Stock photos from Unsplash (free licence),
 * some cropped differently; the "before" side is the same photo with a CSS filter, so these are
 * simulations, not treatment results. Photos: Kamal Hoseinianzade, Ozkan Guner, Tony Litvyak.
 */
export const sampleCases: CaseStudy[] = [
  { id: 'sample-whitening-1', title: 'Sample case 1: teeth whitening', treatment: 'teeth-whitening', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop', sampleBeforeFilter: 'sepia(.55) saturate(1.35) brightness(.86) contrast(.92) hue-rotate(-6deg)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-whitening-2', title: 'Sample case 2: teeth whitening', treatment: 'teeth-whitening', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.42&fp-y=0.6&fp-z=1.7', after: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.42&fp-y=0.6&fp-z=1.7', sampleBeforeFilter: 'sepia(.55) saturate(1.35) brightness(.86) contrast(.92) hue-rotate(-6deg)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-whitening-3', title: 'Sample case 3: teeth whitening', treatment: 'teeth-whitening', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?w=1400&q=72&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?w=1400&q=72&auto=format&fit=crop', sampleBeforeFilter: 'sepia(.55) saturate(1.35) brightness(.86) contrast(.92) hue-rotate(-6deg)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-veneers-1', title: 'Sample case 1: composite veneers', treatment: 'veneers', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-veneers-2', title: 'Sample case 2: composite veneers', treatment: 'veneers', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.6', after: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.6', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-scaling-1', title: 'Sample case 1: scaling and polishing', treatment: 'scaling-and-polishing', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=1400&q=72&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=1400&q=72&auto=format&fit=crop', sampleBeforeFilter: 'sepia(.55) saturate(1.35) brightness(.86) contrast(.92) hue-rotate(-6deg)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-scaling-2', title: 'Sample case 2: scaling and polishing', treatment: 'scaling-and-polishing', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=1.5', after: 'https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&fp-z=1.5', sampleBeforeFilter: 'sepia(.55) saturate(1.35) brightness(.86) contrast(.92) hue-rotate(-6deg)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-aligners-1', title: 'Sample case 1: clear aligners', treatment: 'clear-aligners', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?w=1400&q=72&auto=format&fit=crop', after: 'https://images.unsplash.com/photo-1654373535457-383a0a4d00f9?w=1400&q=72&auto=format&fit=crop', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-aligners-2', title: 'Sample case 2: clear aligners', treatment: 'clear-aligners', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.38&fp-y=0.5&fp-z=1.9', after: 'https://images.unsplash.com/photo-1663182234283-28941e7612da?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.38&fp-y=0.5&fp-z=1.9', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-implant-1', title: 'Sample case 1: dental implant', treatment: 'dental-implants', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.6', after: 'https://images.unsplash.com/photo-1769559893692-c6d0623bf8e4?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.6&fp-z=1.6', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
  { id: 'sample-implant-2', title: 'Sample case 2: dental implant', treatment: 'dental-implants', clinician: null, consentConfirmed: true, before: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.66&fp-y=0.5&fp-z=1.8', after: 'https://images.unsplash.com/photo-1670250492416-570b5b7343b1?w=1400&q=72&auto=format&fit=crop&crop=focalpoint&fp-x=0.66&fp-y=0.5&fp-z=1.8', sampleBeforeFilter: 'sepia(.35) saturate(1.2) brightness(.9) contrast(.9)', summary: 'Simulated preview. Real cases need documented patient consent.' },
]

/*
 * Sample reviews: written to show how real ones will look. Not real patients, never published
 * (development builds only) and each card is marked "Sample". Replace with genuine Google
 * reviews copied word for word.
 */
export const sampleReviews: Review[] = [
  { author: 'Ayesha (sample)', source: 'Google', date: 'Sample · 2 weeks ago', rating: 5, url: null, text: 'I was nervous about my root canal but the dentist explained every step before starting and checked on me throughout. Barely felt a thing, and the follow-up was quick.' },
  { author: 'Bilal (sample)', source: 'Google', date: 'Sample · 1 month ago', rating: 5, url: null, text: 'Visited from Manchester for two weeks and got my crown done in time for my flight back. They planned everything on WhatsApp before I arrived.' },
  { author: 'Sana (sample)', source: 'Google', date: 'Sample · 3 weeks ago', rating: 5, url: null, text: 'Very clean clinic and friendly staff. The scaling and polishing made a real difference, and they showed me how to brush properly near the gums.' },
  { author: 'Hamid (sample)', source: 'Google', date: 'Sample · 2 months ago', rating: 4, url: null, text: 'Clear about the fee before treatment, which I appreciated. Parking at the mall was busy in the evening, so arrive a little early.' },
  { author: 'Mariam (sample)', source: 'Google', date: 'Sample · 1 week ago', rating: 5, url: null, text: 'Started clear aligners here. They took scans, showed me the plan and offered instalments, which made it much easier to go ahead.' },
  { author: 'Usman (sample)', source: 'Google', date: 'Sample · 1 month ago', rating: 5, url: null, text: 'Had a painful wisdom tooth removed by the surgeon. Calm, gentle and quick, with clear aftercare instructions. Healed well.' },
  { author: 'Fatima (sample)', source: 'Google', date: 'Sample · 5 days ago', rating: 5, url: null, text: 'Composite veneers on my front teeth in a single appointment. They look natural and the dentist took time to match the shade.' },
  { author: 'Omar (sample)', source: 'Google', date: 'Sample · 3 months ago', rating: 5, url: null, text: 'Booked on WhatsApp and was seen the same evening for a toothache. A filling sorted it. Professional and reassuring.' },
  { author: 'Zainab (sample)', source: 'Google', date: 'Sample · 6 weeks ago', rating: 5, url: null, text: 'Whitening results were better than I expected and there was very little sensitivity. Lovely, relaxed atmosphere.' },
  { author: 'Kamran (sample)', source: 'Google', date: 'Sample · 2 months ago', rating: 5, url: null, text: 'Online consultation from Dubai before my trip saved me a lot of time. I knew exactly what to expect when I walked in.' },
]

/*
 * Sample videos: real, embeddable YouTube videos by other organisations, used only to preview
 * the layout locally. Replace with the clinic's own videos before launch.
 */
const yt = (id: string) => ({ type: 'youtube' as const, id })
export const sampleVideos: Video[] = [
  { id: 'sample-rct', title: 'What is a root canal and how is it treated?', description: 'Sample · University of Lancashire on YouTube', kind: 'informational', source: yt('KTgi8OPeTHw'), aspect: 16 / 9, treatments: ['rct-root-canal'], published: true },
  { id: 'sample-whitening-short', title: 'Does whitening toothpaste work?', description: 'Sample · Men’s Health on YouTube', kind: 'reel', source: yt('7c5QLJUMkOM'), aspect: 9 / 16, treatments: ['teeth-whitening'], published: true },
  { id: 'sample-implant', title: 'The different parts of a dental implant', description: 'Sample · SGT University on YouTube', kind: 'informational', source: yt('ZsSKTzEwizQ'), aspect: 16 / 9, treatments: ['dental-implants'], published: true },
  { id: 'sample-scaling-short', title: 'Ultrasonic scaling, up close', description: 'Sample · Teeth Talk Girl on YouTube', kind: 'reel', source: yt('cZcg6Y48NjY'), aspect: 9 / 16, treatments: ['scaling-and-polishing'], published: true },
  { id: 'sample-braces', title: 'How do braces work?', description: 'Sample · American Association of Orthodontists on YouTube', kind: 'informational', source: yt('NprvD7ipuQg'), aspect: 16 / 9, treatments: ['braces-and-alignment'], published: true },
  { id: 'sample-bonding-short', title: 'Minimal composite bonding', description: 'Sample · Ridgway Dental on YouTube', kind: 'reel', source: yt('dXYNs-HTKh4'), aspect: 9 / 16, treatments: ['veneers'], published: true },
  { id: 'sample-brushing', title: 'How to brush your teeth', description: 'Sample · NHS England on YouTube', kind: 'awareness', source: yt('BapR9J86ZZw'), aspect: 16 / 9, treatments: ['scaling-and-polishing'], published: true },
  { id: 'sample-aligners', title: 'How does clear aligner treatment work?', description: 'Sample · Invisalign on YouTube', kind: 'informational', source: yt('p_q0G4GhMnI'), aspect: 16 / 9, treatments: ['clear-aligners'], published: true },
  { id: 'sample-floss-short', title: 'The right way to floss', description: 'Sample · Dr James Gill on YouTube', kind: 'awareness', source: yt('jJANXPJcGWE'), aspect: 9 / 16, treatments: ['composite-filling'], published: true },
]
