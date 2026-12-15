/*
 * Content for /international-clients/. Every figure about other countries must carry a
 * source (publisher, year, URL) and be checked before launch; never add an unsourced number.
 */

export interface Source {
  id: string
  label: string
  url: string
}

export interface Market {
  id: string
  country: string
  /** Short city label for the flight-path graphic. */
  city: string
  headline: string
  points: { text: string; source?: string }[]
}

/** Problems patients report with dental care where they live. Each point is sourced (checked December 2026). */
export const markets: Market[] = [
  {
    id: 'uk',
    country: 'United Kingdom',
    city: 'LONDON',
    headline: 'An NHS appointment is not guaranteed, and private care is costly.',
    points: [
      { text: '22% of people who tried to get an NHS dental appointment in early 2025 did not get one.', source: 'nhs-gpps' },
      { text: '32% of people looking for an NHS dentist were told the practice was not taking new patients.', source: 'nhs-gpps' },
      { text: 'A quarter of people who had not tried in two years said it was because they did not expect to get an appointment.', source: 'nhs-gpps' },
      { text: 'The British Dental Association estimated that 13 million adults in England had an unmet need for NHS dentistry in 2024.', source: 'bda-2024' },
      { text: 'Even on the NHS, a course of treatment with a crown costs £332.10 from April 2026 (Band 3).', source: 'nhs-charges' },
      { text: 'The UK competition regulator found that millions of people face financial barriers to private dental care.', source: 'cma' },
    ],
  },
  {
    id: 'usa',
    country: 'United States',
    city: 'NEW YORK',
    headline: 'Without insurance, many people put dental care off.',
    points: [
      { text: 'About 1 in 5 adults (21%) delayed or went without dental care because of cost in 2023.', source: 'kff' },
      { text: 'Without insurance, a single dental implant averages about $2,143, and a molar root canal about $1,337.', source: 'carecredit' },
      { text: 'Clear aligners average about $5,108 and metal braces about $6,343.', source: 'carecredit' },
    ],
  },
  {
    id: 'canada',
    country: 'Canada',
    city: 'TORONTO',
    headline: 'One in four people avoid the dentist because of cost.',
    points: [
      { text: '24% of Canadians aged 12 and over avoided seeing an oral health professional in the past year because of the cost (2023/2024).', source: 'statcan' },
    ],
  },
  {
    id: 'australia',
    country: 'Australia',
    city: 'SYDNEY',
    headline: 'A quarter of people delay dental care they need.',
    points: [
      { text: '25% of Australians delayed or did not see a dental professional when they needed to in 2024–25.', source: 'abs' },
    ],
  },
]

/** Typical published fees abroad, next to our own PKR fees from the price list. */
export interface CostRow {
  /** Service slug: our fee comes from the price list. */
  slug: string
  label: string
  abroad: { country: string; range: string; source: string }[]
}
export const costRows: CostRow[] = [
  {
    slug: 'dental-implants',
    label: 'Single dental implant',
    abroad: [
      { country: 'UK (private)', range: '£1,700 – £2,890 (median £2,500)', source: 'whito' },
      { country: 'USA (no insurance)', range: 'about $2,143 on average', source: 'carecredit' },
    ],
  },
  {
    slug: 'crowns-and-bridges',
    label: 'Dental crown',
    abroad: [
      { country: 'UK (private)', range: '£595 – £835 (median £730)', source: 'whito' },
      { country: 'USA (no insurance)', range: 'about $1,399 on average (porcelain)', source: 'carecredit' },
    ],
  },
  {
    slug: 'rct-root-canal',
    label: 'Root canal treatment',
    abroad: [
      { country: 'UK (private)', range: '£375 – £620 (median £490)', source: 'whito' },
      { country: 'USA (no insurance)', range: 'about $1,337 on average (molar)', source: 'carecredit' },
    ],
  },
  {
    slug: 'teeth-whitening',
    label: 'Teeth whitening',
    abroad: [
      { country: 'UK (private)', range: '£300 – £410 (median £350)', source: 'whito' },
      { country: 'USA (no insurance)', range: 'about $792 on average (in-office)', source: 'carecredit' },
    ],
  },
  {
    slug: 'clear-aligners',
    label: 'Clear aligners',
    abroad: [
      { country: 'UK (private)', range: '£2,075 – £3,500 (median £2,800)', source: 'whito' },
      { country: 'USA (no insurance)', range: 'about $5,108 on average', source: 'carecredit' },
    ],
  },
]

export const sources: Source[] = [
  { id: 'nhs-gpps', label: 'NHS England, GP Patient Survey: supplementary dental analysis, January–March 2025 (published July 2025)', url: 'https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2025/07/GP-Patient-Survey-Supplementary-Dental-Analysis-January-to-March-2025.pdf' },
  { id: 'bda-2024', label: 'British Dental Association estimate, July 2024, as reported by PA Media', url: 'https://www.irishnews.com/news/uk/millions-struggle-to-get-appointment-with-nhs-dentist-survey-suggests-37PVCYM5NNJ23BCY7GKYZ56DC4/' },
  { id: 'nhs-charges', label: 'NHS, Understanding NHS dental charges (charges from 1 April 2026)', url: 'https://www.nhs.uk/nhs-services/dentists/dental-costs/understanding-nhs-dental-charges/' },
  { id: 'cma', label: 'Competition and Markets Authority, private dentistry market study interim report, November 2026', url: 'https://www.gov.uk/government/news/cma-study-reveals-catalogue-of-concerns-in-private-dentistry-market' },
  { id: 'kff', label: 'Peterson-KFF Health System Tracker, How does cost affect access to healthcare? (NHIS 2023 data, published March 2026)', url: 'https://www.healthsystemtracker.org/chart-collection/cost-affect-access-care/' },
  { id: 'carecredit', label: 'CareCredit, average dental procedure costs (Synchrony Average Procedural Cost Study)', url: 'https://www.carecredit.com/dentistry/avgcost/' },
  { id: 'statcan', label: 'Statistics Canada, Canadian Oral Health Survey 2023/2024 (January 2025)', url: 'https://www.statcan.gc.ca/o1/en/plus/7613-one-four-canadians-aged-12-and-older-avoided-oral-health-care-services-because-cost' },
  { id: 'abs', label: 'Australian Bureau of Statistics, Patient Experiences 2024–25 (November 2025)', url: 'https://www.abs.gov.au/media-centre/media-releases/fewer-australians-delaying-use-health-services' },
  { id: 'whito', label: 'Whito, UK Private Dental Price Index (an independent sample of 208 practice websites in 13 UK towns and cities; prices read December 2026). Median “from” prices, middle half of practices shown as the range.', url: 'https://whito.co.uk/dentists/uk-private-dental-price-index/' },
  { id: 'nhs-rct', label: 'NHS, Root canal treatment', url: 'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/' },
  { id: 'cleveland-implants', label: 'Cleveland Clinic, Dental implants', url: 'https://my.clevelandclinic.org/health/treatments/10903-dental-implants' },
  { id: 'fda-aligners', label: 'U.S. Food and Drug Administration, Clear dental aligners', url: 'https://www.fda.gov/medical-devices/dental-devices/clear-dental-aligners' },
  { id: 'gdc-abroad', label: 'General Dental Council, Going abroad for dental treatment', url: 'https://www.gdc-uk.org/standards-guidance/information-for-patients-public/going-abroad-for-dental-treatment' },
]

/** What usually fits a short trip, a longer stay, or needs two visits. Confirmed at assessment. */
export const stayPlans: { id: string; stay: string; title: string; slugs: string[]; note: string; source?: string }[] = [
  {
    id: 'short',
    stay: 'About a week',
    title: 'Fits a short trip',
    slugs: ['scaling-and-polishing', 'composite-filling', 'extractions', 'teeth-whitening', 'veneers', 'dental-jewellery'],
    note: 'Usually completed in one or two visits. Composite veneers can often be done in a single appointment.',
  },
  {
    id: 'longer',
    stay: 'Two weeks or more',
    title: 'Plan a longer stay',
    slugs: ['rct-root-canal', 'crowns-and-bridges', 'wisdom-tooth-extraction'],
    note: 'Root canal treatment usually takes two or more appointments, and a crown may be needed afterwards. Allow time to heal after a surgical extraction before you fly; your dentist will advise.',
    source: 'nhs-rct',
  },
  {
    id: 'multi',
    stay: 'Across more than one trip',
    title: 'Start now, finish next visit',
    slugs: ['dental-implants', 'clear-aligners', 'braces-and-alignment'],
    note: 'The bone needs to fuse with an implant before its crown is fitted, which can take three to nine months. Aligners and braces need periodic in-person reviews; we plan these around your trips.',
    source: 'cleveland-implants',
  },
]

export const steps = [
  { title: 'Message us before you fly', body: 'Tell us where you live, your travel dates and what is bothering you. Recent X-rays or photos help if you have them.' },
  { title: 'We plan around your dates', body: 'The team suggests what can realistically be done during your stay and books your first appointment.' },
  { title: 'Assessment in Lahore', body: 'Your dentist examines your teeth, explains the options and confirms your fee in PKR before any treatment begins.' },
  { title: 'Treatment and aftercare', body: 'Treatment is completed within your stay where possible, with clear aftercare advice for your journey home.' },
]

export const faqs = [
  { question: 'Can I speak to a dentist before I travel?', answer: 'Yes. Book an online consultation on WhatsApp to talk your concern through with a dentist by video, share photos or X-rays, and plan what can be done during your stay. Your plan is confirmed once you are examined in the clinic.' },
  { question: 'How far ahead should I get in touch?', answer: 'As early as you can, ideally a few weeks before you travel, so the team can plan appointments around your dates. Visits during Eid, weddings and other busy seasons fill up quickly.' },
  { question: 'Are your fees in pounds or dollars?', answer: 'Our fees are listed in Pakistani rupees (PKR) on the Services page. Your exact fee is confirmed after a clinical assessment, before any treatment begins. Ask the team about payment options when you book.' },
  { question: 'Can I start treatment on one trip and finish it on the next?', answer: 'For some treatments, yes. Implants, aligners and braces often span more than one visit. Your dentist will explain what is needed and plan the stages around your future trips.' },
  { question: 'What if I have a problem after I fly back?', answer: 'Contact the clinic on WhatsApp and the team will advise you. For an urgent problem, see a local dentist where you live.' },
  { question: 'Should I tell my dentist at home?', answer: 'Yes. The UK’s General Dental Council advises telling your own dentist about treatment you have abroad, in case of any later complications. Keep a note of the treatment you had.' },
]

/** Online consultation before travelling. Fees and availability are confirmed by the team on WhatsApp. */
export const onlineConsultation = {
  points: [
    'Talk your concern through with a dentist by video before you book flights',
    'Share photos of your teeth and any recent X-rays beforehand',
    'Find out which treatments may suit you and roughly how many visits they need',
    'Leave with a provisional plan that fits your travel dates',
  ],
  steps: [
    { title: 'Request on WhatsApp', body: 'Tell us your concern, where you live and a few times that suit you.' },
    { title: 'Share photos or X-rays', body: 'Send clear photos of your teeth and any recent X-rays, if you have them.' },
    { title: 'Video consultation', body: 'Meet the dentist online at the agreed time, in Pakistan time (PKT).' },
    { title: 'Plan your visit', body: 'Book your in-clinic appointments around your trip home.' },
  ],
  note: 'An online consultation cannot replace an examination in the clinic. Your treatment plan and exact fee are confirmed once your dentist has examined you in Lahore.',
}
