import type { CaseStudySeed } from './index'

export const slug = 'studio-macondo'

export const data: CaseStudySeed = {
  type: 'real-implementation',
  title: 'Studio Macondo — AI Fashion Visuals',
  slug,
  description:
    'A fashion AI tool that turns clothing designs into photos and videos on AI models in seconds — no photoshoot required. Built for designers testing new collections, e-commerce stores that need product imagery, and marketing teams producing campaign content. Currently open for early access through a waitlist.',
  category: 'ecommerce',
  platform: 'mobile',
  keyFeatures: [
    {
      number: '01',
      title: 'Upload & Generate',
      description:
        'Upload a clothing design and get back photos or videos of it worn by AI models.',
    },
    {
      number: '02',
      title: 'Diverse Models',
      description:
        'Preview outfits on male and female models across ethnicities and body types to see how a garment works for different customers.',
    },
    {
      number: '03',
      title: 'Dynamic Presentation',
      description: 'Go beyond static shots with videos that show clothing in motion.',
    },
    {
      number: '04',
      title: 'Seconds, Not Shoots',
      description:
        'Move from upload to finished visuals in seconds, skipping the cost and scheduling of a traditional photoshoot.',
    },
    {
      number: '05',
      title: 'Built for Fashion Teams',
      description:
        'Supports designers validating collections, e-commerce product pages, and marketing campaigns from the same workflow.',
    },
    {
      number: '06',
      title: 'Early Access Waitlist',
      description:
        'A waitlist signup with an optional category selector lets interested brands and designers request early access.',
    },
  ],
  technologies: [{ name: 'Generative AI', category: 'service' }],
  tags: [{ tag: 'Fashion' }, { tag: 'Generative AI' }, { tag: 'E-commerce' }, { tag: 'Waitlist' }],
  links: {
    website: 'https://studiomacondo.luloai.com',
  },
  status: 'published',
  featured: false,
}
