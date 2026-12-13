import type { CaseStudySeed } from './index'

export const slug = 'dibs'

export const data: CaseStudySeed = {
  type: 'real-implementation',
  title: 'Dibs — Shared Chore App',
  slug,
  description:
    'A shared to-do list for the home that helps couples, roommates, and families split housework fairly. Everyone sees the same chores synced through iCloud, can call dibs or leave tasks open for anyone, and earns points and rewards for finished work. Chores can be added and completed by voice in English and Spanish — with no ads, tracking, or in-app purchases.',
  category: 'other',
  platform: 'mobile',
  keyFeatures: [
    {
      number: '01',
      title: 'One Shared List',
      description:
        'The same chores show up on every phone in the household, synced through iCloud, and each device keeps its own copy for offline use.',
    },
    {
      number: '02',
      title: 'Call Dibs',
      description:
        'Assign a task to a specific person or leave it for "Anyone" to claim, so work gets picked up without nagging.',
    },
    {
      number: '03',
      title: 'Voice Commands',
      description:
        'Add, complete, reassign, or thank someone just by speaking — in English or Spanish — using on-device speech recognition and Apple Intelligence when available.',
    },
    {
      number: '04',
      title: 'Repeating Chores',
      description:
        'Schedule tasks daily, weekly, every two weeks, monthly, or on a custom interval, organized into categories like Kitchen, Bathroom, Laundry, and Groceries.',
    },
    {
      number: '05',
      title: 'Points & Rewards',
      description:
        'Small, medium, and big tasks earn 1, 2, or 3 points that fill stamp cards toward rewards the household chooses together.',
    },
    {
      number: '06',
      title: 'Stats & Thank-You Notes',
      description:
        'Weekly and monthly point totals plus a board of short thank-you notes keep the effort visible and appreciated.',
    },
  ],
  technologies: [
    { name: 'iOS', category: 'platform' },
    { name: 'iCloud', category: 'service' },
    { name: 'Apple Intelligence', category: 'service' },
  ],
  tags: [
    { tag: 'Productivity' },
    { tag: 'Household' },
    { tag: 'iOS App' },
    { tag: 'Voice' },
    { tag: 'Gamification' },
  ],
  links: {
    website: 'https://dibs.luloai.com',
  },
  status: 'published',
  featured: false,
}
