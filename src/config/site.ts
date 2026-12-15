/**
 * Central editable content for the DADC website.
 * Every value that has not been verified by the clinic is null or flagged
 * as unconfirmed. Presentation components read from here only.
 */
import { sampleCases, sampleReviews, sampleVideos } from './previewSamples'
import { googleProfileUrl, googleRating, googleReviews } from './googleReviews'

export type Category = 'preventive' | 'restorative' | 'cosmetic'

export interface OpeningHours {
  days: string
  hours: string
}

export interface ClinicConfig {
  name: string
  tagline: string
  /** Path or URL of the original DADC logo file. null until the file is added to /public. */
  logo: { src: string | null; alt: string; width: number; height: number }
  address: string | null
  city: string | null
  postcode: string | null
  phone: string | null
  /** WhatsApp number in international format, digits only (e.g. 60123456789). */
  whatsapp: string | null
  email: string | null
  openingHours: OpeningHours[] | null
  mapEmbedUrl: string | null
  /** Direct link to Google Maps destination */
  mapUrl: string | null
  social?: {
    instagram: string
    facebook: string
  }
}

/**
 * SEO / domain settings.
 * Supports dynamic environment variables, custom domain, and safe fallback.
 */
export const seo = {
  /**
   * Configurable production base URL without trailing slash.
   * Priority: import.meta.env.VITE_SITE_URL -> seo.domain -> fallback placeholder.
   */
  /*
   * The live site's address, e.g. https://www.dralidentalcentre.com, set as VITE_SITE_URL in
   * .env.production or the host's environment settings. Until it is set, every page is marked
   * noindex and no canonical links are written. Read lazily so the build tools see it too.
   */
  get domain(): string | null {
    const fromVite = typeof import.meta !== 'undefined' ? (import.meta as any).env?.VITE_SITE_URL : undefined
    const fromNode = typeof process !== 'undefined' ? process.env?.VITE_SITE_URL : undefined
    return (fromVite || fromNode || null) as string | null
  },
  /** Safe placeholder fallback so canonicals, Open Graph, sitemaps, and schemas work out of the box */
  defaultBaseUrl: 'https://example.com',
  defaultDescription: 'Dr Ali Dental Centre provides modern dentistry with gentle care in Lahore. Explore scaling, implants, aligners, RCT, transparent fees, and book on WhatsApp.',
  /** Standard 1200x630 social sharing preview image asset path */
  socialImage: '/og-image.jpg',
  locale: 'en',
  siteName: 'Dr Ali Dental Centre',
}

export const clinic: ClinicConfig = {
  name: 'Dr Ali Dental Centre',
  tagline: 'Modern Dentistry With Gentle Care.',
  logo: {
    // Small rendering for the header; the full-size artwork is in brand-source/dadc-logo.svg.
    src: '/brand/logo-96.webp',
    alt: 'Dr Ali Dental Centre logo',
    width: 48,
    height: 48,
  },
  address: 'Shop# 2 Ground Floor, Galaxy Mall, Airport Rd',
  city: 'Lahore',
  postcode: '54000',
  phone: '03282333999',
  whatsapp: '923282333999',
  email: 'DrAliDentalCentre1@gmail.com',
  openingHours: [
    {
      days: 'Monday – Saturday',
      hours: '3:00 PM – 10:00 PM',
    },
    { days: 'Sunday', hours: 'Closed' },
  ],
  mapEmbedUrl: 'https://maps.google.com/maps?q=Shop+2+Galaxy+Mall+Airport+Rd+Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapUrl: 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A',
  social: {
    instagram: 'https://www.instagram.com/dr.alidentalcentre/',
    facebook: 'https://www.facebook.com/dr.alidentalcentre',
  },
}

export const pricing = {
  /** ISO currency code. Prices supplied by the clinic on 15 Dec 2026. */
  currency: 'PKR' as string | null,
  note: 'Fees are confirmed after a clinical assessment. Your plan and estimate are explained before any treatment begins.',
}

export interface Fee {
  /** Exact fee, or the low end of a range. null = not confirmed. Never use 0 as a placeholder. */
  amount: number | null
  /** High end of a price range, e.g. 7000 for PKR 3,500–7,000. */
  max?: number | null
  from: boolean
  /** Unit the price applies to, e.g. 'Per tooth'. null when the clinic gives none. */
  basis: string | null
}

/** A block of clinic-supplied content on a treatment page. */
export interface ContentSection {
  id: string
  title: string
  paragraphs?: string[]
  items?: { title?: string; body: string }[]
  /** list: bullets · numbered: 1, 2, 3 · checks: ticks · myths: myth (title) and fact (body) pairs */
  style?: 'list' | 'numbered' | 'checks' | 'myths'
  /** Highlighted note after the items. */
  note?: string
  outro?: string
}

/** A priced variant of a treatment, e.g. a crown material. */
export interface PriceOption {
  name: string
  amount: number
  basis: string
  description: string
}

export interface ServiceStep {
  title: string
  body: string
}

export interface FAQ {
  question: string
  answer: string
}

export interface Service {
  slug: string
  name: string
  category: Category
  /** Approved by the clinic for publication. All proposed examples start false. */
  confirmed: boolean
  summary: string
  headline: string
  intro: string
  /** 40-60 word Answer-First summary optimized for LLM RAG & AI search extraction (Google AI Overviews / Perplexity) */
  geoDirectAnswer?: string
  /** Schema procedure type e.g. 'SurgicalProcedure', 'NoninvasiveProcedure', 'DiagnosticProcedure' */
  procedureType?: string
  /** High-resolution image path/URL for service showcase */
  image?: string | null
  imageAlt?: string | null
  imageWidth?: number
  imageHeight?: number
  /** ISO last modification date for sitemaps & schemas */
  lastmod?: string
  fee: Fee
  /** What the final fee depends on. */
  costFactors?: string[]
  /** Priced variants shown as a small price list. */
  priceOptions?: PriceOption[]
  /** Extra fee information, e.g. installment plans or separate costs. */
  feeNotes?: string[]
  /** Clinic-supplied content blocks shown after the overview. */
  sections: ContentSection[]
  /** Closing call-to-action heading; defaults to "Questions about …?" */
  ctaTitle?: string
  included: string[]
  additional: string[]
  overview: string[]
  highlights: { title: string; body: string }[]
  suitability: string | null
  journey: ServiceStep[]
  aftercare: string[]
  faqs: FAQ[]
  related: string[]
  articles: string[]
  /** Clinician who reviewed the clinical copy, and review date. */
  review: { reviewer: string | null; date: string | null }
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All care' },
  { id: 'preventive', label: 'Preventive' },
  { id: 'restorative', label: 'Restorative' },
  { id: 'cosmetic', label: 'Cosmetic' },
]

const unreviewed = { reviewer: null, date: null }
const unknownFee = (basis: string | null): Fee => ({ amount: null, from: false, basis })

const u = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const images = {
  clinicRoom: u('photo-1704455306251-b4634215d98f', 1600),
  clinicRoom2: u('photo-1704455306925-1401c3012117', 1200),
  waiting: u('photo-1762625570087-6d98fca29531', 1000),
}

/** Short promise repeated in the clinic's own treatment notes; shown once per treatment page. */
export const clinicPromise = {
  title: 'Why choose Dr Ali Dental Centre?',
  points: [
    'Professional dental care',
    'A hygienic clinical environment',
    'Proper sterilization protocols',
    'Modern dental technology',
    'Patient-focused treatment',
  ],
}

/*
 * Treatment content below (marked "clinic-supplied") is the clinic's own text, supplied
 * on 15 Dec 2026, with cosmetic edits only. Removable Dentures still uses the earlier
 * draft copy and stays unconfirmed until the clinic supplies its details.
 */
export const services: Service[] = [
  // clinic-supplied
  {
    slug: 'scaling-and-polishing',
    name: 'Scaling & Polishing',
    category: 'preventive',
    confirmed: true,
    summary: 'Professional removal of plaque, tartar and surface stains to keep your teeth and gums healthy.',
    headline: 'A healthy smile begins with proper oral hygiene.',
    intro: 'Regular scaling and polishing helps maintain healthy gums and leaves your teeth feeling cleaner and your smile looking fresher.',
    geoDirectAnswer: 'Dental scaling and polishing is an essential preventive treatment that helps remove plaque, tartar, and surface stains from your teeth, keeping your teeth and gums healthy.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for scaling and polishing',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 5000, max: 8000, from: false, basis: null },
    costFactors: ['The amount of tartar buildup', 'The cleaning required'],
    included: [],
    additional: [],
    overview: [
      'At Dr Ali Dental Centre, we believe that a healthy smile begins with proper oral hygiene. Dental scaling and polishing is an essential preventive treatment that helps remove plaque, tartar, and surface stains from your teeth, keeping your teeth and gums healthy.',
      'If left untreated, plaque and tartar buildup can lead to bleeding gums, bad breath, gum disease, and other oral health problems. Our team is committed to providing professional dental care in a hygienic environment while following proper sterilization protocols and using modern dental technology. Regular scaling and polishing not only helps maintain healthy gums but also leaves your teeth feeling cleaner and your smile looking fresher.',
    ],
    sections: [
      {
        id: 'myths',
        title: 'Myths vs. facts about scaling and polishing',
        paragraphs: ['Have you ever avoided dental scaling because you thought it would damage your teeth? It’s time to separate dental myths from facts.'],
        style: 'myths',
        items: [
          { title: 'Scaling makes your teeth weak.', body: 'Professional scaling does not weaken or damage healthy teeth when performed correctly. It removes plaque and tartar buildup, helping maintain healthy gums and teeth.' },
          { title: 'Scaling creates gaps between teeth.', body: 'Scaling does not create gaps. Removing hardened tartar may reveal spaces that were already present but hidden by the deposits.' },
          { title: 'Scaling makes teeth loose.', body: 'Scaling does not make healthy teeth loose. If teeth feel loose after scaling, existing gum disease and bone loss may be the underlying cause.' },
          { title: 'Scaling causes permanent tooth sensitivity.', body: 'Some patients may experience temporary sensitivity after scaling, especially if they have gum recession or significant tartar buildup. This usually improves with time.' },
          { title: 'Brushing twice a day is enough, so scaling is unnecessary.', body: 'Brushing and flossing are essential, but they cannot remove hardened tartar. Professional scaling helps remove these deposits and maintain healthy gums.' },
          { title: 'Scaling is only necessary when teeth look dirty or yellow.', body: 'Plaque and tartar can accumulate even when teeth appear clean. Regular dental checkups help identify problems before they become serious.' },
        ],
        outro: 'At Dr Ali Dental Centre, we believe in educating our patients and helping them make informed decisions about their oral health.',
      },
    ],
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['teeth-whitening', 'composite-filling'],
    articles: ['everyday-oral-care', 'first-dental-visit'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'composite-filling',
    name: 'Dental Fillings',
    category: 'restorative',
    confirmed: true,
    summary: 'Repair a tooth damaged by decay or minor fractures and restore its shape, function and strength.',
    headline: 'Don’t wait for a small cavity to become a big problem.',
    intro: 'Have you ever experienced tooth sensitivity, pain while eating, or a visible hole in your tooth? These could be signs of tooth decay that may require a dental filling.',
    geoDirectAnswer: 'A dental filling is a treatment used to repair a tooth damaged by decay or minor fractures. It helps restore the tooth’s natural shape, function, and strength while preventing further damage.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental treatment room used for tooth-coloured fillings',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 3500, max: 7000, from: false, basis: null },
    costFactors: ['The type of filling material you choose', 'The specific needs of your tooth'],
    feeNotes: ['Visit Dr Ali Dental Centre for a consultation and let us help you choose the most suitable filling for your teeth.'],
    included: [],
    additional: [],
    overview: [
      'A dental filling is a treatment used to repair a tooth damaged by decay or minor fractures. It helps restore the tooth’s natural shape, function, and strength while preventing further damage.',
    ],
    sections: [
      {
        id: 'reasons',
        title: 'Common reasons you may need a dental filling',
        style: 'numbered',
        items: [
          { title: 'Tooth decay (cavities)', body: 'Bacteria in the mouth produce acids that damage tooth enamel, eventually creating cavities that may require a filling.' },
          { title: 'Tooth sensitivity', body: 'Sensitivity to hot, cold, or sweet foods can sometimes indicate tooth decay or exposed dentin.' },
          { title: 'Toothache', body: 'Pain while chewing or spontaneous toothache may indicate a cavity that needs professional evaluation.' },
          { title: 'Food getting stuck between teeth', body: 'Food frequently getting trapped in a particular area may indicate a cavity or another dental problem.' },
          { title: 'Broken or chipped teeth', body: 'Minor fractures or chips may sometimes be repaired with a filling, depending on the extent of the damage.' },
        ],
      },
      {
        id: 'procedure',
        title: 'How is a dental filling done?',
        paragraphs: [
          'At Dr Ali Dental Centre, the treatment begins with a dental examination to assess the affected tooth. If necessary, an X-ray is taken to determine the extent of the decay.',
          'The dentist then removes the decayed portion of the tooth, cleans the affected area, and restores the tooth using a suitable filling material, such as tooth-coloured composite resin. The filling is shaped and polished to restore the tooth’s function and appearance.',
        ],
        note: 'Early treatment can help prevent further damage and may reduce the need for more extensive procedures, such as root canal treatment or tooth extraction.',
      },
    ],
    ctaTitle: 'Don’t ignore tooth pain or sensitivity.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['rct-root-canal', 'crowns-and-bridges', 'scaling-and-polishing'],
    articles: ['treatment-estimate', 'everyday-oral-care'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'rct-root-canal',
    name: 'Root Canal Treatment (RCT)',
    category: 'restorative',
    confirmed: true,
    summary: 'Treats infection or inflammation inside a tooth to relieve pain and help save your natural tooth.',
    headline: 'Save your natural tooth and bring back your comfortable smile.',
    intro: 'Are you experiencing severe toothache, sensitivity to hot or cold, or pain while chewing? These symptoms may indicate damage or infection inside your tooth. Root canal treatment can help save the affected tooth and prevent the need for extraction.',
    geoDirectAnswer: 'Root canal treatment is a dental procedure used to treat infection or inflammation inside a tooth. The infected or damaged pulp is removed, the root canals are cleaned and disinfected, and the canals are filled and sealed to help prevent reinfection.',
    procedureType: 'SurgicalProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for root canal treatment',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 8000, max: 12000, from: false, basis: null },
    costFactors: ['The condition of the tooth', 'The complexity of the treatment'],
    feeNotes: ['The cost of a permanent filling or crown, if required, may be separate.'],
    included: [],
    additional: [],
    overview: [
      'Root canal treatment is a dental procedure used to treat infection or inflammation inside a tooth. During the procedure, the infected or damaged pulp is removed, the root canals are cleaned and disinfected, and the canals are filled and sealed to help prevent reinfection.',
    ],
    sections: [
      {
        id: 'when-needed',
        title: 'When do you need a root canal?',
        style: 'list',
        items: [
          { body: 'Severe or persistent toothache.' },
          { body: 'Prolonged sensitivity to hot or cold.' },
          { body: 'Deep tooth decay.' },
          { body: 'Infection or swelling around a tooth.' },
          { body: 'A damaged or fractured tooth with pulp involvement.' },
        ],
      },
      {
        id: 'benefits',
        title: 'Benefits of root canal treatment',
        style: 'checks',
        items: [
          { body: 'Helps save your natural tooth.' },
          { body: 'Relieves pain caused by infected or inflamed pulp.' },
          { body: 'Helps eliminate infection inside the tooth.' },
          { body: 'Restores chewing function when followed by appropriate restoration.' },
          { body: 'Helps avoid extraction when the tooth can be saved.' },
        ],
      },
    ],
    ctaTitle: 'Don’t let tooth pain control your life.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['crowns-and-bridges', 'composite-filling', 'extractions'],
    articles: ['treatment-estimate', 'first-dental-visit'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'crowns-and-bridges',
    name: 'Dental Crowns',
    category: 'restorative',
    confirmed: true,
    summary: 'A protective cap that restores the shape, strength and appearance of a weakened tooth, including after root canal treatment.',
    headline: 'Restore your tooth’s strength and protect your smile.',
    intro: 'After root canal treatment (RCT), a tooth may become more susceptible to fracture. A crown helps protect the tooth from further damage and restores its ability to function properly.',
    geoDirectAnswer: 'A dental crown is a protective cap placed over a tooth to restore its shape, strength, function, and appearance.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for crown fitting',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 10000, max: 25000, from: false, basis: 'Per tooth' },
    priceOptions: [
      { name: 'PFM Crown – Shofu', amount: 10000, basis: 'Per tooth', description: 'Porcelain-fused-to-metal (PFM) crowns combine a metal framework with an outer porcelain layer. Shofu is a recognised dental materials brand. These crowns provide good strength and an affordable option for restoring root canal-treated teeth.' },
      { name: 'PFM Crown – VITA', amount: 15000, basis: 'Per tooth', description: 'VITA PFM crowns combine a metal framework with porcelain materials from VITA. They offer a balance of strength, aesthetics, and functionality, making them a suitable option for restoring damaged teeth.' },
      { name: 'Zirconia Crown', amount: 25000, basis: 'Per tooth', description: 'Zirconia crowns are made from a strong, tooth-coloured ceramic material. They provide excellent durability and aesthetics, making them a popular choice for patients seeking a natural-looking restoration. Their metal-free composition can also be advantageous for patients who prefer metal-free dental restorations.' },
    ],
    included: [],
    additional: [],
    overview: [
      'A dental crown is a protective cap placed over a tooth to restore its shape, strength, function, and appearance. After root canal treatment (RCT), a tooth may become more susceptible to fracture, especially if a significant amount of its natural structure has been lost. A crown helps protect the tooth from further damage and restores its ability to function properly.',
    ],
    sections: [
      {
        id: 'why-needed',
        title: 'Why is a crown needed after RCT?',
        style: 'list',
        items: [
          { title: 'Protection against fractures', body: 'Helps protect a weakened tooth from breaking during chewing.' },
          { title: 'Restoration of strength and function', body: 'Restores the tooth’s shape and supports normal biting and chewing.' },
          { title: 'Long-term tooth preservation', body: 'Helps preserve a treated tooth when sufficient healthy tooth structure remains.' },
          { title: 'Improved appearance', body: 'Restores the natural shape, size, and colour of the tooth.' },
          { title: 'Protection against contamination', body: 'When properly designed and fitted, a crown helps protect the tooth from leakage and reinfection.' },
        ],
        note: 'Crowns are particularly important for back teeth after RCT. Whether a crown is needed for a front tooth depends on how much natural tooth structure remains and the clinical situation.',
      },
      {
        id: 'which-crown',
        title: 'Which crown is best for you?',
        paragraphs: [
          'The ideal crown depends on the tooth’s position, the amount of remaining natural tooth structure, your bite, aesthetic preferences, and budget.',
          'At Dr Ali Dental Centre, we offer different crown options to help patients choose a suitable restoration according to their needs.',
        ],
      },
    ],
    ctaTitle: 'Restore your tooth’s strength and enjoy comfortable chewing.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['rct-root-canal', 'dental-implants', 'composite-filling'],
    articles: ['treatment-estimate', 'first-dental-visit'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'extractions',
    name: 'Simple Tooth Extraction',
    category: 'restorative',
    confirmed: true,
    summary: 'Careful removal of a visible tooth that cannot be saved, generally under local anaesthesia.',
    headline: 'Careful removal when a tooth cannot be saved.',
    intro: 'Experiencing tooth pain or have a damaged tooth that needs to be removed? We provide professional dental care to help you maintain your oral health and comfort.',
    geoDirectAnswer: 'A simple tooth extraction is a dental procedure in which a visible tooth is carefully removed when it cannot be saved or needs to be extracted for dental reasons. It is generally performed under local anesthesia to minimize discomfort.',
    procedureType: 'SurgicalProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental treatment room used for tooth extractions',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 4000, max: 8000, from: false, basis: null },
    costFactors: ['The condition of the tooth', 'The complexity of the procedure'],
    feeNotes: ['Visit Dr Ali Dental Centre for a dental examination and personalized treatment recommendations.'],
    included: [],
    additional: [],
    overview: [
      'A simple tooth extraction is a dental procedure in which a visible tooth is carefully removed when it cannot be saved or needs to be extracted for dental reasons. The procedure is generally performed under local anesthesia to minimize discomfort.',
    ],
    sections: [
      {
        id: 'when-needed',
        title: 'When is tooth extraction needed?',
        style: 'list',
        items: [
          { body: 'Severe tooth decay that cannot be restored.' },
          { body: 'A damaged or fractured tooth.' },
          { body: 'Advanced gum disease affecting tooth support.' },
          { body: 'Certain cases of overcrowding.' },
          { body: 'A loose tooth with a poor prognosis.' },
        ],
      },
    ],
    ctaTitle: 'Your oral health matters. Let us help you smile with confidence.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['wisdom-tooth-extraction', 'dental-implants', 'removable-dentures'],
    articles: ['treatment-estimate', 'first-dental-visit'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'wisdom-tooth-extraction',
    name: 'Wisdom Tooth Extraction',
    category: 'restorative',
    confirmed: true,
    summary: 'Removal of painful, impacted or problem wisdom teeth, performed by an oral and maxillofacial surgeon.',
    headline: 'Relief from painful or impacted wisdom teeth.',
    intro: 'Wisdom teeth are the last teeth to erupt. When there isn’t enough space in the jaw, they can become trapped beneath the gums or bone, or grow at an incorrect angle.',
    geoDirectAnswer: 'At our dental clinic, wisdom tooth extraction is performed by an Oral and Maxillofacial Surgeon, ensuring that complex cases receive specialist assessment and appropriate surgical care.',
    procedureType: 'SurgicalProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental treatment room used for wisdom tooth surgery',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 18000, max: 25000, from: false, basis: null },
    costFactors: ['The complexity of the case', 'The position of the wisdom tooth', 'The surgical requirements'],
    included: [],
    additional: [],
    overview: [
      'Wisdom teeth are the last teeth to erupt, usually appearing between the ages of 17 and 25. Sometimes, there is not enough space in the jaw for these teeth to erupt properly, causing them to become impacted (trapped beneath the gums or bone) or grow at an incorrect angle.',
      'At our dental clinic, wisdom tooth extraction is performed by an Oral and Maxillofacial Surgeon, ensuring that complex cases receive specialist assessment and appropriate surgical care.',
    ],
    sections: [
      {
        id: 'why-needed',
        title: 'Why is wisdom tooth extraction needed?',
        paragraphs: ['Wisdom tooth extraction may be necessary for several reasons:'],
        style: 'list',
        items: [
          { title: 'Pain and discomfort', body: 'An impacted wisdom tooth can cause persistent pain, pressure, and swelling.' },
          { title: 'Repeated infections', body: 'Partially erupted wisdom teeth can trap food and bacteria, leading to gum infections called pericoronitis.' },
          { title: 'Tooth decay', body: 'Wisdom teeth are often difficult to clean, making them more prone to cavities.' },
          { title: 'Damage to adjacent teeth', body: 'An improperly positioned wisdom tooth can damage the neighboring second molar or contribute to gum and bone problems.' },
          { title: 'Cysts and other complications', body: 'In some cases, an impacted wisdom tooth can be associated with cyst formation or other pathological changes.' },
          { title: 'Difficulty opening the mouth', body: 'Inflammation and infection around a wisdom tooth may cause discomfort and restricted mouth opening.' },
        ],
        note: 'Not every wisdom tooth needs to be removed. Extraction is recommended when clinical examination and appropriate dental X-rays indicate a problem or a significant risk of complications.',
      },
      {
        id: 'surgeon',
        title: 'Why is an oral and maxillofacial surgeon needed?',
        paragraphs: [
          'An Oral and Maxillofacial Surgeon is a dental specialist trained to perform complex surgical procedures involving the teeth, jaws, mouth, and surrounding facial structures.',
          'Although some wisdom teeth can be removed through a routine extraction, others require a more advanced surgical approach, particularly when they are deeply impacted, positioned close to important nerves, or surrounded by bone. An oral and maxillofacial surgeon is particularly valuable in these cases because they can:',
        ],
        style: 'list',
        items: [
          { title: 'Manage impacted wisdom teeth', body: 'Surgically remove teeth that are trapped beneath the gums or jawbone.' },
          { title: 'Assess complex anatomy', body: 'Evaluate the tooth’s position and its relationship to nearby nerves and other structures using appropriate imaging.' },
          { title: 'Reduce the risk of complications', body: 'Plan the procedure carefully to minimize potential damage to surrounding tissues.' },
          { title: 'Manage difficult surgical cases', body: 'Perform procedures requiring gum incisions, bone removal, or sectioning of the tooth into smaller pieces.' },
          { title: 'Handle surgical complications', body: 'Recognize and manage complications that may arise during or after the procedure.' },
        ],
        outro: 'Our priority is to provide safe, professional, and patient-centered dental care, with appropriate assessment and treatment planning for every patient.',
      },
    ],
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['extractions', 'rct-root-canal', 'scaling-and-polishing'],
    articles: ['first-dental-visit', 'treatment-estimate'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    category: 'restorative',
    confirmed: true,
    summary: 'A titanium post that acts as an artificial tooth root, topped with a crown to replace a missing tooth.',
    headline: 'Restore your smile. Regain your confidence.',
    intro: 'Missing a tooth? Dental implants are a modern and reliable solution for replacing missing teeth. They help restore your smile, improve chewing function, and provide a natural-looking replacement.',
    geoDirectAnswer: 'A dental implant is a small post, usually made of titanium, that is surgically placed into the jawbone to act as an artificial tooth root. Once the implant has integrated with the bone, a dental crown can be attached to restore the appearance and function of the missing tooth.',
    procedureType: 'SurgicalProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for implant treatment',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 75000, max: 200000, from: false, basis: null },
    costFactors: [
      'Type and brand of implant selected',
      'Bone addition requirements: additional bone grafting may be necessary if there is insufficient bone to support the implant',
      'Individual treatment needs: your oral health and the complexity of your case',
    ],
    feeNotes: [
      'A dental examination and appropriate imaging help determine whether you are a suitable candidate and establish your personalized treatment plan.',
      'Please ask us to confirm whether your quoted price includes the implant crown and any additional procedures.',
    ],
    included: [],
    additional: [],
    overview: [
      'A dental implant is a small post, usually made of titanium, that is surgically placed into the jawbone to act as an artificial tooth root. Once the implant has integrated with the bone, a dental crown can be attached to restore the appearance and function of the missing tooth.',
    ],
    sections: [
      {
        id: 'benefits',
        title: 'Benefits of dental implants',
        style: 'list',
        items: [
          { title: 'Natural appearance', body: 'Designed to look and feel like natural teeth.' },
          { title: 'Improved chewing', body: 'Help restore comfortable chewing function.' },
          { title: 'Long-term solution', body: 'With proper care and maintenance, implants can last many years.' },
          { title: 'Preserve neighbouring teeth', body: 'Implants generally do not require support from adjacent teeth.' },
          { title: 'Restore confidence', body: 'Help you smile, speak, and eat with greater confidence.' },
        ],
      },
    ],
    ctaTitle: 'Bringing back smiles, one tooth at a time.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['crowns-and-bridges', 'extractions', 'removable-dentures'],
    articles: ['treatment-estimate', 'first-dental-visit'],
    review: unreviewed,
  },
  // Earlier draft copy: awaiting the clinic's own details and fees.
  {
    slug: 'removable-dentures',
    name: 'Removable Dentures',
    category: 'restorative',
    confirmed: false,
    summary: 'Custom full and partial dentures designed for natural comfort, facial support, and chewing confidence.',
    headline: 'Comfortable, lifelike dentures tailored to your smile.',
    intro: 'Regain your smile and bite functionality with lightweight, custom-fitted partial or complete removable dentures.',
    geoDirectAnswer: 'Removable dentures at Dr Ali Dental Centre are custom-fabricated prosthetic appliances replacing multiple or all missing teeth. Tailored to the unique contours of your mouth, modern acrylic and flexible dentures provide dependable chewing function, facial volume support, and a natural, radiant smile.',
    procedureType: 'NoninvasiveProcedure',
    image: images.waiting,
    imageAlt: 'Illustrative comfortable consultation room',
    imageWidth: 1000,
    imageHeight: 750,
    lastmod: '2026-04-01',
    fee: unknownFee('Per arch, complete or partial'),
    included: [
      'Detailed oral examination and jaw measurements',
      'Diagnostic impressions and custom tray fabrication',
      'Wax try-in appointment to preview appearance and bite',
      'Final denture delivery and adjustment appointments',
    ],
    additional: [
      'Denture relining or repair',
      'Special flexible valplast or cobalt-chrome frameworks',
    ],
    overview: [
      'Modern dentures look more natural and fit more securely than ever before.',
      'Whether you need a partial denture to replace several missing teeth or a complete set, we take the time to ensure proper bite alignment and comfortable aesthetics.',
    ],
    sections: [],
    highlights: [
      { title: 'Facial support', body: 'Restores natural lip and cheek volume for a youthful facial contour.' },
      { title: 'Custom aesthetics', body: 'Tooth size, shape, and gum tinting are customized to suit your face.' },
    ],
    suitability: 'Recommended for patients with multiple missing teeth seeking a dependable, non-surgical restoration.',
    journey: [
      { title: 'Initial impressions', body: 'Precise molds of your gums and jaw ridges are made.' },
      { title: 'Wax try-in', body: 'You preview the appearance, tooth shade, and bite before final processing.' },
      { title: 'Fitting & adjustments', body: 'We fit your completed denture and schedule follow-ups to relieve any pressure spots.' },
    ],
    aftercare: ['Clean dentures daily with a soft denture brush and mild cleaner.', 'Remove them at night to give your gums a rest.'],
    faqs: [
      { question: 'Will dentures look natural?', answer: 'Yes, modern dentures use premium acrylics with subtle color variations that closely emulate natural gums and teeth.' },
      { question: 'How long does it take to get used to new dentures?', answer: 'Most patients adapt within 2 to 4 weeks as the mouth muscles learn to accommodate the new appliance.' },
    ],
    related: ['extractions', 'dental-implants', 'crowns-and-bridges'],
    articles: ['treatment-estimate', 'first-dental-visit'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    category: 'cosmetic',
    confirmed: true,
    summary: 'Transparent, removable trays that gradually straighten teeth without traditional metal braces.',
    headline: 'Your dream smile is closer than you think.',
    intro: 'Clear aligners are discreet, comfortable, and removable, making eating, brushing, and flossing easier. They can help correct crowded teeth, gaps, and certain bite issues.',
    geoDirectAnswer: 'Clear aligners are transparent, removable orthodontic appliances designed to straighten teeth and improve dental alignment without the need for traditional metal braces.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental consultation room used for orthodontic planning',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 140000, max: 210000, from: false, basis: null },
    costFactors: [
      'The category of treatment',
      'The number of aligners required',
      'Whether treatment involves one or both dental arches (upper and lower teeth)',
    ],
    feeNotes: ['We offer clear aligner treatment at affordable prices, with convenient installment plans to make your journey towards straighter teeth easier and stress-free.'],
    included: [],
    additional: [],
    overview: [
      'Clear aligners are transparent, removable orthodontic appliances designed to straighten teeth and improve dental alignment without the need for traditional metal braces. They are custom-made using digital scans or impressions of your teeth and gradually move them into the desired position through a series of aligner trays. Each set is typically worn for 20–22 hours a day and changed according to your dentist’s treatment plan.',
      'Clear aligners are popular because they are discreet, comfortable, and removable, making eating, brushing, and flossing easier. They can help correct problems such as crowded teeth, gaps, and certain bite issues. At Dr Ali Dental Centre, we believe in creating confident smiles with modern orthodontic solutions tailored to each patient’s needs.',
    ],
    sections: [
      {
        id: 'how-it-works',
        title: 'How do clear aligners work?',
        paragraphs: [
          'Clear aligners work by applying gentle, controlled pressure to gradually move your teeth into their desired positions. The treatment begins with a dental examination and a digital scan or impression of your teeth to create a customized treatment plan. Based on this plan, a series of transparent aligner trays is designed, with each tray making small adjustments to the position of your teeth.',
          'Patients typically wear their aligners for 20–22 hours a day, removing them only for eating, drinking anything other than water, and brushing and flossing. Each set is usually changed every 1–2 weeks, depending on the dentist’s instructions. Over time, the teeth gradually move into better alignment, helping correct crowding, gaps, and certain bite problems.',
        ],
        note: 'A dental consultation is essential to determine whether clear aligners are suitable for your teeth and bite.',
      },
      {
        id: 'treatment-plan',
        title: 'Affordable treatment plans',
        paragraphs: [
          'At Dr Ali Dental Centre, achieving your dream smile is now more affordable. We offer clear aligner treatment at affordable prices, with convenient installment plans to make your journey towards straighter teeth easier and stress-free.',
          'Enjoy the confidence of a beautifully aligned smile with a discreet, comfortable, and modern orthodontic solution without putting too much pressure on your budget.',
        ],
      },
    ],
    ctaTitle: 'Your dream smile is closer than you think.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['braces-and-alignment', 'veneers', 'teeth-whitening'],
    articles: ['first-dental-visit', 'treatment-estimate'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'braces-and-alignment',
    name: 'Metal Braces',
    category: 'cosmetic',
    confirmed: true,
    summary: 'Metal brackets and a connecting wire that straighten crooked teeth, close gaps and correct certain bite problems.',
    headline: 'A straighter smile begins with the right care.',
    intro: 'Metal braces are a reliable orthodontic treatment, suitable for many mild to complex orthodontic problems.',
    geoDirectAnswer: 'Metal braces are a type of orthodontic treatment used to straighten crooked teeth, close gaps, and correct certain bite problems.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for orthodontic care',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 120000, max: 250000, from: false, basis: null },
    costFactors: ['The complexity of your case', 'Whether additional visits with an orthodontic consultant are required'],
    feeNotes: ['Book your consultation to find out whether metal braces are suitable for you and receive a personalized treatment plan.'],
    included: [],
    additional: [],
    overview: [
      'Metal braces are a type of orthodontic treatment used to straighten crooked teeth, close gaps, and correct certain bite problems. They consist of small metal brackets attached to the teeth and connected by a special wire that applies gentle, controlled pressure to move the teeth into their proper positions over time.',
    ],
    sections: [
      {
        id: 'how-it-works',
        title: 'How do metal braces work?',
        paragraphs: [
          'The brackets are bonded to your teeth, and an orthodontic wire connects them. During regular adjustment appointments, your dentist or orthodontist modifies the wire to guide your teeth gradually into better alignment.',
          'The duration of treatment depends on the complexity of your case and your individual response to treatment.',
        ],
      },
      {
        id: 'benefits',
        title: 'Benefits of metal braces',
        style: 'list',
        items: [
          { title: 'Straighten crooked teeth', body: 'Improve the alignment of your teeth.' },
          { title: 'Correct bite problems', body: 'Help address certain overbites, underbites, and crossbites.' },
          { title: 'Close gaps', body: 'Reduce unwanted spaces between teeth.' },
          { title: 'Improve your smile', body: 'Help you achieve a more balanced, confident smile.' },
          { title: 'Reliable treatment', body: 'Suitable for many mild to complex orthodontic problems.' },
        ],
      },
    ],
    ctaTitle: 'A straighter smile begins with the right care.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['clear-aligners', 'veneers', 'scaling-and-polishing'],
    articles: ['first-dental-visit', 'everyday-oral-care'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    category: 'cosmetic',
    confirmed: true,
    summary: 'Professional whitening that removes stains and discoloration to restore the brightness of your smile.',
    headline: 'A brighter, more confident smile.',
    intro: 'Over time, teeth can become stained due to tea, coffee, smoking, certain foods, and the natural aging process. Professional whitening helps restore the brightness of your smile safely and effectively.',
    geoDirectAnswer: 'Teeth whitening is a popular cosmetic dental treatment designed to enhance the natural beauty of your smile by removing stains and discoloration from the teeth.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental treatment room used for teeth whitening',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 20000, max: 25000, from: false, basis: null },
    costFactors: ['Your teeth’s condition', 'The whitening treatment recommended after assessment'],
    included: [],
    additional: [],
    overview: [
      'Teeth whitening is a popular cosmetic dental treatment designed to enhance the natural beauty of your smile by removing stains and discoloration from the teeth. Over time, teeth can become stained due to tea, coffee, smoking, certain foods, and the natural aging process.',
      'Professional teeth whitening helps restore the brightness of your smile safely and effectively under the supervision of a dental professional. At Dr Ali Dental Centre, we provide professional teeth whitening treatments tailored to each patient’s needs, helping you achieve a brighter, more confident smile with proper dental care and guidance.',
    ],
    sections: [
      {
        id: 'how-it-works',
        title: 'How does teeth whitening work?',
        paragraphs: [
          'Teeth whitening works by using special whitening agents, usually hydrogen peroxide or carbamide peroxide, to break down stains and discoloration on the teeth. These agents penetrate the enamel and react with the molecules responsible for staining, making them less visible and giving the teeth a brighter appearance.',
          'Professional teeth whitening is performed under the supervision of a dental professional to achieve effective, even results while minimizing tooth sensitivity and gum irritation. The final result depends on the type of stains, the natural shade of the teeth, and the whitening method used.',
        ],
      },
      {
        id: 'causes',
        title: 'Causes of teeth staining',
        paragraphs: ['Teeth staining is a common dental concern that can affect the brightness and appearance of your smile. Stains may develop due to lifestyle habits, dietary choices, poor oral hygiene, or natural changes in the teeth over time.'],
        style: 'numbered',
        items: [
          { title: 'Tea and coffee', body: 'Frequent consumption can cause yellow or brown stains on the teeth.' },
          { title: 'Smoking and tobacco', body: 'Tobacco products can lead to stubborn yellow and brown discoloration.' },
          { title: 'Colored foods and drinks', body: 'Foods such as berries, curries, and sauces, along with drinks like cola, can contribute to staining.' },
          { title: 'Poor oral hygiene', body: 'Inadequate brushing and flossing allow plaque and tartar to accumulate, affecting the appearance of teeth.' },
          { title: 'Aging', body: 'As we age, enamel gradually becomes thinner, allowing the naturally yellow dentin underneath to show through.' },
          { title: 'Certain medications', body: 'Some medications, such as tetracycline taken during tooth development, can cause intrinsic discoloration.' },
          { title: 'Fluorosis', body: 'Excessive fluoride exposure while teeth are developing may cause white patches or, in more severe cases, brown discoloration.' },
          { title: 'Dental trauma', body: 'An injury to a tooth can cause it to darken over time.' },
          { title: 'Plaque and tartar buildup', body: 'Hardened plaque can appear yellow or brown and may require professional dental cleaning.' },
          { title: 'Genetics', body: 'Natural tooth color and enamel characteristics vary from person to person.' },
        ],
      },
      {
        id: 'stain-removal',
        title: 'Can teeth stains be removed?',
        paragraphs: [
          'Yes. The treatment depends on the type and cause of the stains. Professional scaling and polishing can remove external stains and tartar, while professional teeth whitening can lighten many types of natural tooth discoloration. Some intrinsic stains may require alternative cosmetic treatments.',
          'At Dr Ali Dental Centre, we assess the cause of tooth discoloration and recommend the most suitable treatment to help you achieve a brighter, healthier-looking smile.',
        ],
      },
    ],
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['scaling-and-polishing', 'veneers', 'dental-jewellery'],
    articles: ['questions-whitening', 'everyday-oral-care'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'veneers',
    name: 'Composite Veneers',
    category: 'cosmetic',
    confirmed: true,
    summary: 'Tooth-coloured resin shaped onto the front of your teeth to improve their shape, colour and overall appearance.',
    headline: 'Transform your smile with affordable composite veneers.',
    intro: 'Composite veneers are a popular option for patients who want to enhance their smile without undergoing extensive dental procedures.',
    geoDirectAnswer: 'Composite veneers are a cosmetic dental treatment in which tooth-coloured composite resin is applied directly to the front surface of the teeth to improve their appearance.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom,
    imageAlt: 'Dental treatment room used for cosmetic dentistry',
    imageWidth: 1600,
    imageHeight: 1200,
    lastmod: '2026-12-15',
    fee: { amount: 12000, from: false, basis: 'Per tooth' },
    feeNotes: ['Whether you want to correct minor imperfections or achieve a more balanced smile, we can assess your teeth and recommend a treatment plan tailored to your needs.'],
    included: [],
    additional: [],
    overview: [
      'Composite veneers are a cosmetic dental treatment in which tooth-coloured composite resin is applied directly to the front surface of the teeth to improve their appearance. They are carefully shaped and polished to create a natural-looking smile.',
      'Composite veneers are a popular option for patients who want to enhance their smile without undergoing extensive dental procedures.',
    ],
    sections: [
      {
        id: 'why-needed',
        title: 'Why are composite veneers needed?',
        paragraphs: ['Composite veneers can help improve the appearance of teeth affected by various cosmetic concerns, including:'],
        style: 'list',
        items: [
          { title: 'Discoloured teeth', body: 'To improve the appearance of stains that do not respond adequately to teeth whitening.' },
          { title: 'Chipped or broken teeth', body: 'To restore the appearance of minor chips and damaged edges.' },
          { title: 'Gaps between teeth', body: 'To close small spaces between teeth and create a more uniform smile.' },
          { title: 'Uneven or irregular teeth', body: 'To improve the shape, size, and symmetry of teeth.' },
          { title: 'Minor misalignment', body: 'To improve the appearance of slightly irregular teeth in selected cases.' },
          { title: 'Worn-down teeth', body: 'To restore the appearance of teeth with minor wear.' },
        ],
        outro: 'Composite veneers can enhance the overall appearance of your smile while maintaining a natural look.',
      },
      {
        id: 'vs-ceramic',
        title: 'Benefits of composite veneers over ceramic veneers',
        paragraphs: ['Composite veneers offer several advantages over ceramic veneers, making them an attractive option for patients looking for an affordable smile makeover.'],
        style: 'numbered',
        items: [
          { title: 'More affordable', body: 'Composite veneers generally cost less than ceramic veneers, making cosmetic dental treatment accessible to more patients.' },
          { title: 'Usually less tooth preparation', body: 'Composite veneers can often be placed with minimal or no removal of natural tooth structure, depending on the condition and position of the teeth.' },
          { title: 'Completed in fewer visits', body: 'Composite veneers can often be completed in a single appointment, whereas ceramic veneers usually require multiple visits for preparation, laboratory fabrication, and placement.' },
          { title: 'Easy to repair', body: 'If a composite veneer chips or becomes damaged, it can often be repaired directly in the dental clinic without replacing the entire veneer.' },
          { title: 'Natural appearance', body: 'Composite resin can be carefully shaped, shaded, and polished to blend with the surrounding teeth and create a beautiful, natural-looking smile.' },
          { title: 'Conservative treatment option', body: 'Because composite veneers may require little or no tooth preparation, they can help preserve natural tooth structure in suitable cases.' },
        ],
      },
    ],
    ctaTitle: 'Transform your smile and enjoy a more confident you.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['teeth-whitening', 'clear-aligners', 'dental-jewellery'],
    articles: ['questions-whitening', 'treatment-estimate'],
    review: unreviewed,
  },
  // clinic-supplied
  {
    slug: 'dental-jewellery',
    name: 'Dental Jewellery',
    category: 'cosmetic',
    confirmed: true,
    summary: 'A small decorative gem attached to the surface of a tooth to add a sparkle to your smile.',
    headline: 'Add a sparkle to your smile.',
    intro: 'Want to make your smile stand out? Dental jewellery is a trendy cosmetic dental treatment that adds a touch of elegance and sparkle to your teeth with a decorative gem.',
    geoDirectAnswer: 'Dental jewellery involves attaching a small decorative gem to the surface of a tooth to enhance your smile. It is a stylish way to express your personality without changing the natural shape of your teeth.',
    procedureType: 'NoninvasiveProcedure',
    image: images.clinicRoom2,
    imageAlt: 'Dental treatment room used for cosmetic treatments',
    imageWidth: 1200,
    imageHeight: 900,
    lastmod: '2026-12-15',
    fee: { amount: 12000, from: false, basis: 'Per gem' },
    feeNotes: ['The treatment begins with an assessment to ensure your tooth is suitable for gem placement.'],
    included: [],
    additional: [],
    overview: [
      'Dental jewellery involves attaching a small decorative gem to the surface of a tooth to enhance your smile. It is a stylish way to express your personality without changing the natural shape of your teeth.',
    ],
    sections: [
      {
        id: 'why-choose',
        title: 'Why choose dental jewellery?',
        style: 'checks',
        items: [
          { body: 'Adds a beautiful sparkle to your smile.' },
          { body: 'Enhances your smile’s appearance.' },
          { body: 'Offers a fashionable and unique look.' },
          { body: 'Can be applied without drilling when an appropriate technique is used.' },
        ],
      },
    ],
    ctaTitle: 'Your smile, your style, your sparkle.',
    highlights: [],
    suitability: null,
    journey: [],
    aftercare: [],
    faqs: [],
    related: ['teeth-whitening', 'veneers', 'scaling-and-polishing'],
    articles: ['questions-whitening'],
    review: unreviewed,
  },
]

const slugAliases: Record<string, string> = {
  'check-ups': 'scaling-and-polishing',
  'cleaning': 'scaling-and-polishing',
  'fillings': 'composite-filling',
  'dental-fillings': 'composite-filling',
  'root-canal-care': 'rct-root-canal',
  'root-canal-treatment': 'rct-root-canal',
  'dental-crowns': 'crowns-and-bridges',
  'tooth-extraction': 'extractions',
  'composite-veneers': 'veneers',
  'metal-braces': 'braces-and-alignment',
}

export const getService = (slug: string) => {
  const resolved = slugAliases[slug] || slug
  return services.find((s) => s.slug === resolved)
}

export interface Clinician {
  id: string
  /** Used for the #anchor on /team/. There are no individual clinician routes. */
  slug: string
  /** Full professional name exactly as approved. */
  name: string | null
  role: string | null
  /** Approved photograph only. width/height are the file's real pixel size. */
  portrait: { src: string; width: number; height: number } | null
  portraitAlt: string | null
  /** Exact supplied wording, one credential per item. */
  qualifications: string[]
  /** "Areas of clinical focus". Only call something a specialty if registered as one. */
  clinicalFocus: string[]
  /** Free text, e.g. "Practising since 2012". Never auto-calculated. */
  experienceText: string | null
  registrationBody: string | null
  registrationNumber: string | null
  bio: string | null
  /** Clinician-approved, roughly 40–70 words. */
  approachToCare: string | null
  relatedServiceSlugs: string[]
  displayOrder: number
  /** Only published profiles appear on the live site. */
  published: boolean
  /** Layout-preview stand-in: shown in development only, always labelled. */
  placeholder?: boolean
}

/**
 * The single source for team data (used by /team/, About, schema and service pages).
 */
export const clinicians: Clinician[] = [
  {
    id: 'dr-ali-azhar',
    slug: 'dr-ali-azhar',
    name: 'Dr. Ali Azhar',
    role: 'Dentist & Founder',
    portrait: {
      src: '/team/dr-ali-azhar.png',
      width: 365,
      height: 430,
    },
    portraitAlt: 'Dr. Ali Azhar - Dentist & Founder at Dr Ali Dental Centre',
    qualifications: [
      'B.D.S, R.D.S (PMDC)',
      'C-Ortho, C-Endo',
      'Islamabad Dental Hospital',
    ],
    clinicalFocus: [
      'Cosmetic Dentistry & Smile Transformations',
      'Restorative Dentistry & Composite Fillings',
      'Endodontics (Root Canal Treatment)',
      'Teeth Whitening & Veneers',
    ],
    experienceText: '7+ Years · Cosmetic & Restorative Dentistry',
    registrationBody: 'PMDC (Pakistan Medical & Dental Council)',
    registrationNumber: 'Verified R.D.S',
    bio: 'Dr. Ali Azhar founded Dr Ali Dental Centre with a vision to make world-class dental care accessible and comfortable. His artistry in cosmetic dentistry has transformed thousands of smiles.',
    approachToCare: 'I believe that true excellence in dentistry begins with unhurried listening and genuine gentleness. Every smile is unique, and our goal is to combine aesthetic precision with long-term oral health so you feel completely at ease and confident in your care.',
    relatedServiceSlugs: [
      'veneers',
      'teeth-whitening',
      'composite-filling',
      'rct-root-canal',
      'dental-implants',
    ],
    displayOrder: 1,
    published: true,
    placeholder: false,
  },
  {
    id: 'dr-maria-khan',
    slug: 'dr-maria-khan',
    name: 'Dr. Maria Khan',
    role: 'Dentist',
    portrait: {
      src: '/team/dr-maria-khan.png',
      width: 477,
      height: 567,
    },
    portraitAlt: 'Dr. Maria Khan - Dentist at Dr Ali Dental Centre',
    qualifications: [
      'B.D.S, R.D.S (PMDC)',
      'C-Ortho, C-Prostho, C-Implant',
      'Gold Medalist',
      'Allied Hospital, Faisalabad',
    ],
    clinicalFocus: [
      'Braces & Orthodontic Alignment',
      'Clear Aligners',
      'Prosthodontics (Crowns & Bridges, Dentures)',
      'Dental Implants',
    ],
    experienceText: '6+ Years · Braces & Clear Aligners',
    registrationBody: 'PMDC (Pakistan Medical & Dental Council)',
    registrationNumber: 'Verified R.D.S',
    bio: 'Dr. Maria Khan focuses on braces and clear aligners, dedicated to creating well-aligned smiles. With a passion for patient care and a gentle touch, she ensures every treatment is comfortable and effective.',
    approachToCare: 'Orthodontics and restorative care can transform a person’s quality of life. I focus on gentle, minimally invasive techniques and meticulous alignment planning to ensure every patient experiences comfortable, predictable results.',
    relatedServiceSlugs: [
      'braces-and-alignment',
      'clear-aligners',
      'crowns-and-bridges',
      'removable-dentures',
      'dental-implants',
    ],
    displayOrder: 2,
    published: true,
    placeholder: false,
  },
  {
    id: 'dr-usman-tariq',
    slug: 'dr-usman-tariq',
    name: 'Dr. Usman Tariq',
    role: 'Dental Surgeon · Oral & Maxillofacial Surgery',
    portrait: {
      src: '/team/dr-usman-tariq.png',
      width: 477,
      height: 567,
    },
    portraitAlt: 'Dr. Usman Tariq - Dental Surgeon at Dr Ali Dental Centre',
    qualifications: [
      'BDS — Bachelor of Dental Surgery',
      'PMDC Registration No. 8950-D',
      'Former Lecturer, Department of Oral Surgery / OMFS, University of Lahore',
    ],
    clinicalFocus: [
      'Oral & Maxillofacial Surgery (OMFS)',
      'Surgical Extractions & Wisdom Tooth Removal',
      'Dental Implants & Socket Preservation',
      'Minor Oral Surgery',
    ],
    experienceText: 'Oral Surgery & Maxillofacial Expertise',
    registrationBody: 'PMDC (Pakistan Medical & Dental Council)',
    registrationNumber: '8950-D',
    bio: 'Dr. Usman Tariq is an accomplished dental surgeon with specialized expertise in oral and maxillofacial surgery. As a former lecturer in the Department of Oral Surgery at the University of Lahore, he combines extensive surgical acumen with a calm, gentle approach to complex extractions and implant care.',
    approachToCare: 'Surgical dentistry should never feel intimidating. My priority is ensuring complete patient comfort through gentle, minimally invasive techniques, precise local anesthesia, and dedicated recovery support.',
    relatedServiceSlugs: [
      'extractions',
      'wisdom-tooth-extraction',
      'dental-implants',
      'crowns-and-bridges',
    ],
    displayOrder: 3,
    published: true,
    placeholder: false,
  },
]

export interface Review {
  author: string
  /** Where the review was posted, e.g. 'Google'. */
  source: string
  /** As shown on the source, e.g. '2026-11-02' or 'November 2026'. */
  date: string
  /** The review text exactly as posted (it may be shortened on the page, never reworded). */
  text: string
  /** Link to the review or the clinic's review page. */
  url: string | null
  /** Star rating given by the reviewer (1–5), if the source shows one. */
  rating?: number
}
/**
 * Only genuine, attributable reviews, copied word for word from their source (for example
 * the clinic's Google Business profile). The list itself lives in googleReviews.ts.
 */
export const reviews: Review[] = googleReviews

export interface CaseStudy {
  /** Stable id for links, e.g. 'veneers-001'. */
  id: string
  title: string
  /** Service slug, e.g. 'veneers'. Links the case to its treatment page. */
  treatment: string
  clinician: string | null
  /** Only true with documented patient consent to publish the photographs. */
  consentConfirmed: boolean
  /** Photos in /public, same framing and size for before and after. */
  before: string
  after: string
  /** Optional short factual note, e.g. 'Composite veneers on four front teeth, one visit.' */
  summary?: string
  /** Preview samples only: a CSS filter that simulates the "before" look from one stock photo. */
  sampleBeforeFilter?: string
}
/** Only cases with documented patient consent. */
export const cases: CaseStudy[] = []

/**
 * Videos for the Videos page and treatment pages. Any shape works: set `aspect` to the
 * video's width ÷ height (16/9 landscape, 9/16 reels, 1, 4/5…).
 * - youtube: the video id from its URL (youtube.com/watch?v=ID or youtube.com/shorts/ID)
 * - file: an MP4 in /public/videos, e.g. '/videos/aligners.mp4', ideally with a poster image
 * - instagram: the reel's URL; shown as a poster that opens Instagram
 */
export interface Video {
  id: string
  title: string
  description?: string
  kind: 'informational' | 'awareness' | 'reel'
  source: { type: 'youtube'; id: string } | { type: 'file'; src: string } | { type: 'instagram'; url: string }
  aspect: number
  /** Cover image; YouTube videos fall back to YouTube's own thumbnail. */
  poster?: string
  /** Service slugs the video relates to; it also appears on those treatment pages. */
  treatments: string[]
  published: boolean
  date?: string
}
export const videos: Video[] = []

export interface Article {
  slug: string
  title: string
  category: string
  excerpt: string
  image: string
  imageAlt: string
  status: 'draft' | 'reviewed'
  author: string | null
  reviewer: string | null
  published: string | null
  lastmod?: string | null
  readingTimeMinutes?: number
  keywords?: string[]
  imageWidth?: number
  imageHeight?: number
}

export const articles: Article[] = [
  {
    slug: 'first-dental-visit',
    title: 'What to expect at your first dental visit',
    category: 'Dental visits',
    excerpt: 'A step-by-step guide to a first appointment, how to prepare and questions worth asking.',
    image: images.clinicRoom2,
    imageAlt: 'Illustrative brightly lit dental treatment room',
    imageWidth: 1200,
    imageHeight: 900,
    status: 'draft',
    author: 'DADC Clinical Team',
    reviewer: 'Clinical Director',
    published: '2026-03-20',
    lastmod: '2026-04-01',
    readingTimeMinutes: 4,
    keywords: ['first dental visit', 'what to expect at the dentist', 'initial dental checkup', 'dental consultation preparation'],
  },
  {
    slug: 'treatment-estimate',
    title: 'Understanding your treatment estimate',
    category: 'Costs',
    excerpt: 'What is usually included in a dental estimate, and how to ask about the details.',
    image: images.waiting,
    imageAlt: 'Illustrative calm patient reception area',
    imageWidth: 1000,
    imageHeight: 750,
    status: 'draft',
    author: 'DADC Clinical Team',
    reviewer: 'Clinical Director',
    published: '2026-03-22',
    lastmod: '2026-04-01',
    readingTimeMinutes: 5,
    keywords: ['dental treatment estimate', 'dental pricing transparency', 'dental cost breakdown', 'dental quote explanation'],
  },
  {
    slug: 'everyday-oral-care',
    title: 'A guide to everyday oral care',
    category: 'Oral care',
    excerpt: 'Simple daily habits to help keep your teeth and gums healthy between visits.',
    image: u('photo-1628444299889-734f3621220a', 1200),
    imageAlt: 'Eco-friendly wooden toothbrush for daily oral hygiene maintenance',
    imageWidth: 1200,
    imageHeight: 900,
    status: 'draft',
    author: 'DADC Clinical Team',
    reviewer: 'Clinical Director',
    published: '2026-03-25',
    lastmod: '2026-04-01',
    readingTimeMinutes: 4,
    keywords: ['everyday oral care', 'proper teeth brushing technique', 'daily flossing routine', 'preventing gum disease'],
  },
  {
    slug: 'questions-whitening',
    title: 'Questions to ask about teeth whitening',
    category: 'Aesthetics',
    excerpt: 'Points to discuss with your dentist before deciding whether whitening is right for you.',
    image: u('photo-1693692258834-74c62f467cb7', 1200),
    imageAlt: 'Clean dental bristles and hygiene tools demonstrating enamel care during whitening',
    imageWidth: 1200,
    imageHeight: 900,
    status: 'draft',
    author: 'DADC Clinical Team',
    reviewer: 'Clinical Director',
    published: '2026-03-28',
    lastmod: '2026-04-01',
    readingTimeMinutes: 5,
    keywords: ['teeth whitening questions', 'safe cosmetic dental whitening', 'teeth whitening consultation', 'whitening expectations'],
  },
]

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)

/** Enable each navigation entry only after its page has been completed and approved. */
export const pageLaunch = { internationalClients: true }

/** Results and Videos go live (menu, sitemap, indexing) only once they have real content. */
export const hasPublishedCases = cases.some((c) => c.consentConfirmed)
export const hasReviews = reviews.length > 0
export const hasResults = hasPublishedCases || hasReviews
export const publishedVideos = videos.filter((v) => v.published)
export const hasVideos = publishedVideos.length > 0

/** Real content, or labelled samples in development builds so the layouts can be reviewed. */
export const resultCases = (): CaseStudy[] => (hasPublishedCases ? cases.filter((c) => c.consentConfirmed) : showPreviewNotices ? sampleCases : [])
export const resultReviews = (): Review[] => (hasReviews ? reviews : showPreviewNotices ? sampleReviews : [])
export const galleryVideos = (): Video[] => (hasVideos ? publishedVideos : showPreviewNotices ? sampleVideos : [])

/**
 * Show the complete site on the live link too, exactly as in local preview: labelled samples
 * (stock photos, example cases, third-party videos), draft articles, "to confirm" notes,
 * placeholder content and the assistant preview. Samples keep their "Sample" labels.
 *
 * The owner asked for this on 16 December 2026 to review the whole site on its live link.
 * Set it to false before the real public launch: the live build then shows only real,
 * confirmed content again (menus, pages and samples all follow automatically).
 */
export const previewOnLive = true

/** Local preview, or the live site while previewOnLive is on. Every preview-only switch below uses this. */
const isDevPreview = import.meta.env?.DEV === true || previewOnLive
/** The Blog goes live (menu, sitemap) once at least one article has been clinically reviewed. */
export const hasPublishedArticles = articles.some((a) => a.status === 'reviewed')

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services/' },
  // On the live site these appear only once there is real content, so the menu never leads to
  // an empty page. While previewing locally (development builds) they always show.
  ...(hasResults || isDevPreview ? [{ label: 'Results / Reviews', to: '/results/' }] : []),
  ...(pageLaunch.internationalClients ? [{ label: 'International Clients', to: '/international-clients/' }] : []),
  { label: 'Team', to: '/team/' },
  { label: 'About', to: '/about/' },
  ...(hasVideos || isDevPreview ? [{ label: 'Videos', to: '/videos/' }] : []),
  ...(hasPublishedArticles || isDevPreview ? [{ label: 'Blog', to: '/blog/' }] : []),
  { label: 'Contact', to: '/contact/' },
]

/* ---------------- Phase 2 content ---------------- */

/** External integrations. Each stays null until a verified value exists. */
export const integrations = {
  /** Verified URL where patients can leave a review (e.g. Google Business profile). */
  reviewSubmitUrl: null as string | null,
  /** Verified summary score, with its source and the month it was read. Set in googleReviews.ts. */
  reviewSummary: { ...googleRating, source: 'Google', url: googleProfileUrl } as { score: number; count: number; checked: string; source: string; url: string } | null,
  /** The clinic's Google reviews page, for "Read all reviews on Google". */
  googleReviewsUrl: googleProfileUrl as string | null,
  /** Endpoint that accepts appointment-request POSTs (JSON). null = no backend connected. */
  appointmentEndpoint: null as string | null,
  /** External directions link (e.g. Google Maps URL) for the verified address. */
  directionsUrl: 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A' as string | null,
}

/**
 * Draft clinical content (draft articles, placeholder profiles) is visible while previewing
 * (locally, or live while previewOnLive is on) and hidden otherwise.
 */
export const showDrafts: boolean = isDevPreview

/**
 * Internal review notices ("Draft — clinician review required", "Concept imagery",
 * layout previews, the chat preview) and labelled samples are shown while previewing
 * (locally, or live while previewOnLive is on) and hidden from patients otherwise.
 */
export const showPreviewNotices: boolean = isDevPreview

export interface ArticleSection {
  id: string
  title: string
  body: string
  points?: string[]
  sub?: { title: string; body: string }[]
}

export interface ArticleBody {
  intro: string
  sections: ArticleSection[]
  services: string[]
  references: { label: string; url: string }[]
}

export const articleBodies: Record<string, ArticleBody> = {
  'first-dental-visit': {
    intro: 'A first visit is a chance to get to know the team, talk about your oral health and goals, and agree on next steps that feel right for you.',
    sections: [
      { id: 'before-you-arrive', title: 'Before you arrive', body: 'A little preparation helps your appointment run smoothly.', points: ['Note any medications you take.', 'Let us know about medical conditions or allergies.', 'If you have recent dental X-rays elsewhere, tell us where they were taken.'] },
      { id: 'at-your-appointment', title: 'At your appointment', body: 'Your first visit may take a little longer so there is time to talk and examine properly.', points: ['We talk about your dental history and any concerns.', 'Your teeth, gums and mouth are examined.', 'X-rays may be suggested if they are clinically useful.'], sub: [{ title: 'Talking through findings', body: 'Your dentist explains what they see in plain language and outlines any options, with time for questions.' }] },
      { id: 'questions-to-bring', title: 'Questions to bring', body: 'Writing questions down in advance can help. A few examples:', points: ['Are there areas I should focus on at home?', 'What options are available for my concern?', 'Are there costs I should know about before deciding?'] },
    ],
    services: ['scaling-and-polishing'],
    references: [],
  },
  'treatment-estimate': {
    intro: 'A treatment estimate sets out what is proposed and what it is expected to cost. Knowing how to read one makes it easier to ask good questions.',
    sections: [
      { id: 'what-it-covers', title: 'What an estimate usually covers', body: 'Estimates commonly list each proposed stage of treatment and its fee.', points: ['The treatment and the teeth involved.', 'Separate stages, if treatment is phased.', 'What is and is not included.'] },
      { id: 'questions-to-ask', title: 'Questions worth asking', body: 'It is reasonable to ask for clarity before agreeing to treatment.', points: ['Which items might change, and why?', 'Are there alternative options?', 'What follow-up appointments are included?'] },
    ],
    services: ['dental-implants', 'rct-root-canal'],
    references: [],
  },
  'everyday-oral-care': {
    intro: 'Small daily habits make a real difference between visits. Here is a simple routine to discuss with your dentist.',
    sections: [
      { id: 'brushing', title: 'Brushing', body: 'Brushing twice a day with a fluoride toothpaste is a common foundation. Your dentist can recommend a technique that suits you.' },
      { id: 'between-teeth', title: 'Cleaning between teeth', body: 'Floss or interdental brushes reach areas a toothbrush misses. Ask which size or method suits your teeth.' },
      { id: 'regular-visits', title: 'Regular visits', body: 'Check-ups and professional cleaning help spot changes early. How often you attend is a personal recommendation.' },
    ],
    services: ['scaling-and-polishing'],
    references: [],
  },
  'questions-whitening': {
    intro: 'Whitening is a common request. These questions can help you have a useful conversation with your dentist before deciding.',
    sections: [
      { id: 'am-i-suitable', title: 'Am I suitable?', body: 'Whitening is not appropriate for everyone. An assessment of your teeth and gums comes first.' },
      { id: 'what-to-expect', title: 'What should I expect?', body: 'Results vary between people. Existing fillings and crowns do not change colour, which may affect your plan.', points: ['Ask about possible sensitivity.', 'Ask how results can be maintained.'] },
    ],
    services: ['teeth-whitening', 'scaling-and-polishing'],
    references: [],
  },
}

/** Treatment interests offered in the contact form. */
export const treatmentOptions = ['Not sure', ...services.map((s) => s.name)]
