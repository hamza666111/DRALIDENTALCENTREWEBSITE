import type { FAQ } from "./site"

/** A patient concern on the Services page, written in the patient's own words. */
export interface Concern {
  id: string
  /** What the patient would say, e.g. "My tooth hurts". */
  title: string
  /** Signs the patient may recognise. Drawn from the clinic's own treatment notes. */
  signs: string
  /** Treatments that can help, in the order they are usually considered. */
  treatments: { slug: string; when: string }[]
}

export const concerns: Concern[] = [
  {
    id: "toothache",
    title: "I have a toothache or sensitive teeth",
    signs: "Pain while chewing, sensitivity to hot, cold or sweet foods, or food that keeps getting stuck in one spot.",
    treatments: [
      { slug: "composite-filling", when: "A cavity or minor fracture caught early" },
      { slug: "rct-root-canal", when: "Severe or lasting pain, deep decay or infection inside the tooth" },
      { slug: "extractions", when: "A tooth that can no longer be saved" },
    ],
  },
  {
    id: "wisdom-tooth",
    title: "My wisdom tooth is causing trouble",
    signs: "Pain, pressure or swelling at the back of the mouth, repeated gum infections, or difficulty opening your mouth.",
    treatments: [
      { slug: "wisdom-tooth-extraction", when: "Impacted or problem wisdom teeth, removed by an oral and maxillofacial surgeon" },
    ],
  },
  {
    id: "broken-tooth",
    title: "I have a chipped, broken or weak tooth",
    signs: "A chip or crack, a damaged edge, or a tooth that has had root canal treatment and needs protecting.",
    treatments: [
      { slug: "composite-filling", when: "Minor chips and fractures" },
      { slug: "veneers", when: "Chipped or worn front teeth" },
      { slug: "crowns-and-bridges", when: "A weakened tooth, especially a back tooth after root canal treatment" },
    ],
  },
  {
    id: "gums",
    title: "My gums bleed or I have bad breath",
    signs: "Bleeding when you brush, bad breath, or hard yellow or brown deposits along the gumline.",
    treatments: [
      { slug: "scaling-and-polishing", when: "Removes plaque and tartar that brushing cannot" },
    ],
  },
  {
    id: "stains",
    title: "My teeth look stained or yellow",
    signs: "Discoloration from tea, coffee, smoking, coloured foods and drinks, or natural ageing.",
    treatments: [
      { slug: "scaling-and-polishing", when: "Surface stains and tartar" },
      { slug: "teeth-whitening", when: "Natural discoloration and deeper stains" },
      { slug: "veneers", when: "Stains that do not respond well to whitening" },
    ],
  },
  {
    id: "alignment",
    title: "My teeth are crooked or have gaps",
    signs: "Crowded or crooked teeth, spaces between teeth, or certain overbites, underbites and crossbites.",
    treatments: [
      { slug: "clear-aligners", when: "Discreet, removable trays, with installment plans available" },
      { slug: "braces-and-alignment", when: "Reliable for mild to complex cases and bite problems" },
      { slug: "veneers", when: "Small gaps or slightly uneven teeth, in selected cases" },
    ],
  },
  {
    id: "missing",
    title: "I am missing one or more teeth",
    signs: "A gap from a lost or removed tooth that affects your chewing or your confidence when you smile.",
    treatments: [
      { slug: "dental-implants", when: "A fixed, long-term replacement for a missing tooth" },
      { slug: "removable-dentures", when: "Several or all teeth missing" },
    ],
  },
  {
    id: "smile",
    title: "I want a brighter, more confident smile",
    signs: "No pain, just a smile you would like to look whiter, more even or a little more you.",
    treatments: [
      { slug: "teeth-whitening", when: "A brighter shade" },
      { slug: "veneers", when: "Reshape and even out front teeth" },
      { slug: "dental-jewellery", when: "Add a small decorative gem" },
    ],
  },
]

/** Services listing FAQs, shared by visible content and FAQ structured data. */
export const servicesPageFaqs: FAQ[] = [
  {
    question: "How do I know which treatment I need?",
    answer:
      "You do not need to know in advance. Describe your concern when you get in touch and the team will suggest an appropriate first appointment. Your treatment is recommended after a dental examination.",
  },
  {
    question: "How much do treatments cost?",
    answer:
      "Our fees are listed on this page in Pakistani rupees (PKR). Most are shown as a range because the final fee depends on your teeth and the treatment you need. Your exact fee is confirmed after a clinical assessment, before any treatment begins.",
  },
  {
    question: "Do you offer installment plans?",
    answer:
      "Yes, installment plans are available for clear aligner treatment. Ask the team about payment options when you book your consultation.",
  },
  {
    question: "Can I ask a question before booking?",
    answer:
      "Yes. You are welcome to send a question on WhatsApp without committing to an appointment.",
  },
]
