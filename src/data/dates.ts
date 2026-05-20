export type DateType = 'home' | 'out';

export interface DateIdea {
  id: string;
  title: string;
  description: string;
  type: DateType;
  duration: string;
  mood: string[];
}

export const DATE_IDEAS: DateIdea[] = [
  {
    id: 'D01',
    title: 'Rooftop Picnic',
    description:
      'Find the highest accessible point near you -- a rooftop, a hill, a parking garage. Pack something simple to eat. Watch the city or the horizon together.',
    type: 'out',
    duration: '2 hours',
    mood: ['romantic', 'adventurous'],
  },
  {
    id: 'D02',
    title: 'Home Cooking Class',
    description:
      'Pick a cuisine neither of you knows well. Find a video tutorial, gather ingredients, and cook together start to finish. Eat at a properly set table.',
    type: 'home',
    duration: '2 hours',
    mood: ['playful', 'romantic'],
  },
  {
    id: 'D03',
    title: 'Movie Marathon',
    description:
      'Pick a theme -- a director, a decade, a genre. Make a real event of it: blankets, snacks, phones off. Watch at least two films back to back.',
    type: 'home',
    duration: '4 hours',
    mood: ['cozy', 'playful'],
  },
  {
    id: 'D04',
    title: 'Portrait Night',
    description:
      'Get two canvases, cheap paints, and spend an hour painting each other. No skill required. Hang what you make somewhere in your home.',
    type: 'home',
    duration: '1.5 hours',
    mood: ['playful', 'romantic'],
  },
  {
    id: 'D05',
    title: 'Board Game Night',
    description:
      'Pull out a game neither of you has played in a while -- or a new one. Make a bet: loser plans the next date.',
    type: 'home',
    duration: '2 hours',
    mood: ['playful', 'competitive'],
  },
  {
    id: 'D06',
    title: 'Night Drive',
    description:
      'Get in the car with no destination. Let one person choose the music, the other choose the roads. Drive until you find something interesting or just drive.',
    type: 'out',
    duration: '1 hour',
    mood: ['adventurous', 'romantic'],
  },
  {
    id: 'D07',
    title: 'Home Spa Night',
    description:
      'Set up a proper spa: candles, soft music, oils, face masks. Take turns treating each other. Phones go in a different room.',
    type: 'home',
    duration: '2 hours',
    mood: ['sensual', 'romantic'],
  },
  {
    id: 'D08',
    title: 'Farmers Market Morning',
    description:
      'Wake up early and wander a local market together. No plan -- just walk, sample, and let whatever looks good become breakfast.',
    type: 'out',
    duration: '2 hours',
    mood: ['casual', 'playful'],
  },
  {
    id: 'D09',
    title: 'Live Comedy',
    description:
      'Find a local comedy night or open mic and go. Laughing together hard is underrated. Grab a drink before or after.',
    type: 'out',
    duration: '3 hours',
    mood: ['playful', 'fun'],
  },
  {
    id: 'D10',
    title: 'Sunrise Hike',
    description:
      'Set the alarm early. Find a trail or a hill that faces east. Watch the sun come up together. Bring coffee.',
    type: 'out',
    duration: '2 hours',
    mood: ['adventurous', 'romantic'],
  },
  {
    id: 'D11',
    title: 'Bookshop Browse',
    description:
      'Spend an hour in a bookshop. Each person finds one book they want the other to read. Buy them. Read the first page aloud to each other.',
    type: 'out',
    duration: '2 hours',
    mood: ['cozy', 'romantic'],
  },
  {
    id: 'D12',
    title: 'Backyard Stargazing',
    description:
      'Lay out a blanket, turn off the porch light, and spend an hour looking up. Download a star map app if you want to learn the sky.',
    type: 'home',
    duration: '1 hour',
    mood: ['romantic', 'peaceful'],
  },
];
