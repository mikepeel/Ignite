export interface ToyItem {
  id: string;
  name: string;
  category: string;
  description: string;
  why: string;
}

export const TOYS: ToyItem[] = [
  {
    id: 'T01',
    name: 'Couples Massage Set',
    category: 'Massage',
    description:
      'A curated kit of warming massage oils, a soy candle, and a simple technique guide. Everything you need to give a proper massage at home.',
    why: 'Touch is the fastest path to connection. A massage set makes the ritual feel intentional.',
  },
  {
    id: 'T02',
    name: 'Romantic Card Game',
    category: 'Games',
    description:
      'A deck of prompt cards designed for couples: questions, dares, and conversation starters organized by intensity.',
    why: 'Structure takes the awkwardness out of going deeper. A good card game does the asking for you.',
  },
  {
    id: 'T03',
    name: 'Sensory Exploration Kit',
    category: 'Sensual',
    description:
      'A soft blindfold, a feather wand, and a small selection of scented oils for guided sensory play.',
    why: 'Removing one sense sharpens all the others. This kit makes exploration feel safe and intentional.',
  },
  {
    id: 'T04',
    name: 'Love Letters Kit',
    category: 'Romantic',
    description:
      'High-quality stationery, a wax seal, and a booklet of prompts for writing heartfelt letters to each other.',
    why: 'A handwritten letter is rare now. Receiving one is something people keep for years.',
  },
  {
    id: 'T05',
    name: 'Couples Yoga Guide',
    category: 'Connection',
    description:
      'A beginner-friendly guide to partner yoga poses that build trust, synchronize breathing, and require real physical cooperation.',
    why: 'Moving your bodies in sync -- especially while laughing at the hard poses -- builds closeness fast.',
  },
  {
    id: 'T06',
    name: 'Intimacy Dice Set',
    category: 'Games',
    description:
      'A premium set of wooden dice with actions, locations, and durations. Roll for a spontaneous moment anytime.',
    why: 'Sometimes all you need is something to break the routine. Dice make it playful and low-pressure.',
  },
  {
    id: 'T07',
    name: 'Relationship Journal',
    category: 'Communication',
    description:
      'A shared journal with guided prompts for both partners. Write separately, then read each other\'s entries aloud.',
    why: 'Writing creates space for things that are hard to say out loud. Reading them together closes the gap.',
  },
];
