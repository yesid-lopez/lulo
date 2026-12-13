import type { CaseStudySeed } from './index'

export const slug = 'would-you-rather'

export const data: CaseStudySeed = {
  type: 'featured-project',
  title: 'Would You Rather — iOS Party Game',
  slug,
  description:
    'A free iOS party game of impossible choices built for dinners, couch nights, and road trips. Over 1,500 hand-written dilemmas across 11 categories keep the group debating, and players can write their own cards. No account, no subscription, and it works fully offline — just pass the phone around the table.',
  category: 'entertainment',
  platform: 'mobile',
  keyFeatures: [
    {
      number: '01',
      title: '1,500+ Hand-Written Questions',
      description:
        'A deep library of curated dilemmas that players can shuffle, skip, and favorite, so every round feels fresh.',
    },
    {
      number: '02',
      title: '11 Categories',
      description:
        'From Classic, Funny, and Hard Choices to Philosophical, Relationships, Money, Moral Dilemmas, Pop Culture, and Fantasy & Superpowers — pick the mood for the group.',
    },
    {
      number: '03',
      title: 'Write Your Own Cards',
      description:
        'Players add their own questions in "My Cards" and mix them into the deck for inside jokes and custom game nights.',
    },
    {
      number: '04',
      title: 'Pass-the-Phone Play',
      description:
        'One phone, the whole table. Choose a side, reveal the answer, and hand it to the next person — no setup required.',
    },
    {
      number: '05',
      title: 'Offline & No Sign-Up',
      description:
        'Works without an internet connection and never asks for an account, making it ready for road trips and spotty Wi-Fi.',
    },
    {
      number: '06',
      title: 'Playable Web Demo',
      description:
        'The landing page includes an interactive demo so visitors can try a few rounds before downloading the app.',
    },
  ],
  technologies: [{ name: 'iOS', category: 'platform' }],
  tags: [{ tag: 'Party Game' }, { tag: 'iOS App' }, { tag: 'Offline' }, { tag: 'Social' }],
  links: {
    demo: 'https://apps.apple.com/app/would-you-rather-choice-game/id6757448801',
    website: 'https://wouldyourather.luloai.com',
  },
  status: 'published',
  featured: false,
}
