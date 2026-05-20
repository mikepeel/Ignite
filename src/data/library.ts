export type Tag =
  | 'romantic'
  | 'playful'
  | 'sensual'
  | 'massage'
  | 'role-play'
  | 'games'
  | 'challenge'
  | 'fantasy'
  | 'outdoors'
  | 'communication'
  | 'touch';

export interface Card {
  id: string;
  title: string;
  description: string;
  level: 1 | 2 | 3 | 4 | 5;
  tags: Tag[];
  duration: string;
  points: number;
}

export const ALL_TAGS: Tag[] = [
  'massage',
  'role-play',
  'games',
  'challenge',
  'fantasy',
  'outdoors',
];

export const FILTERABLE_TAG_LABELS: Record<string, string> = {
  'massage': 'Massage',
  'role-play': 'Role Play',
  'games': 'Games',
  'challenge': 'Challenges',
  'fantasy': 'Fantasy',
  'outdoors': 'Outdoors',
};

export const library: Card[] = [
  // Level 1 - Sparks
  {
    id: 'L1-01',
    title: 'Love Letter',
    description:
      'Write a love note by hand. No texts, no shortcuts. Read it aloud to your partner while they listen without interrupting.',
    level: 1,
    tags: ['communication', 'romantic'],
    duration: '15 min',
    points: 10,
  },
  {
    id: 'L1-02',
    title: 'Slow Dance',
    description:
      'Pick one song that means something to both of you. Hold each other close and move without talking until the last note fades.',
    level: 1,
    tags: ['romantic', 'touch'],
    duration: '5 min',
    points: 10,
  },
  {
    id: 'L1-03',
    title: 'Eye Contact',
    description:
      'Sit facing each other. Maintain eye contact for three full minutes without speaking. Notice what comes up.',
    level: 1,
    tags: ['communication', 'romantic'],
    duration: '5 min',
    points: 10,
  },
  {
    id: 'L1-04',
    title: 'Hand Massage',
    description:
      'Give your partner a ten-minute hand and forearm massage. Use slow, intentional pressure. No rush.',
    level: 1,
    tags: ['massage', 'touch', 'romantic'],
    duration: '10 min',
    points: 10,
  },
  {
    id: 'L1-05',
    title: 'Compliment Rain',
    description:
      'Take turns giving five specific, heartfelt compliments. No generic lines -- name something real you love about them.',
    level: 1,
    tags: ['communication', 'romantic'],
    duration: '10 min',
    points: 10,
  },
  {
    id: 'L1-06',
    title: 'Memory Lane',
    description:
      'Each of you shares your single favorite memory of the other. Describe it in detail: what you saw, felt, and why it stayed with you.',
    level: 1,
    tags: ['communication', 'romantic'],
    duration: '15 min',
    points: 10,
  },
  {
    id: 'L1-07',
    title: 'Forehead Kisses',
    description:
      'Give ten slow, deliberate forehead kisses. Between each one, pause and hold your partner gently.',
    level: 1,
    tags: ['romantic', 'touch'],
    duration: '5 min',
    points: 10,
  },
  {
    id: 'L1-08',
    title: 'Stargazing',
    description:
      'Head outside and lie together looking up. Find one constellation together. Talk about wherever the sky takes the conversation.',
    level: 1,
    tags: ['romantic', 'outdoors'],
    duration: '20 min',
    points: 10,
  },
  {
    id: 'L1-09',
    title: 'Cook Together',
    description:
      'Pick a recipe neither of you has made before. Work through it together from start to finish. Eat what you make.',
    level: 1,
    tags: ['romantic', 'playful'],
    duration: '45 min',
    points: 10,
  },
  {
    id: 'L1-10',
    title: 'Love Map',
    description:
      'Ask each other five questions you have never asked before. Go deeper than the surface. Listen without planning your answer.',
    level: 1,
    tags: ['communication'],
    duration: '20 min',
    points: 10,
  },

  // Level 2 - Playful
  {
    id: 'L2-01',
    title: 'Truth or Dare',
    description:
      'Couples edition. Each truth must be something you have never admitted before. Each dare must be something you would actually do.',
    level: 2,
    tags: ['games', 'playful', 'communication'],
    duration: '30 min',
    points: 20,
  },
  {
    id: 'L2-02',
    title: 'Blindfold Tasting',
    description:
      'Blindfold one partner. Feed them five mystery foods one at a time. Switch. No peeking.',
    level: 2,
    tags: ['playful', 'sensual'],
    duration: '15 min',
    points: 20,
  },
  {
    id: 'L2-03',
    title: 'Two Truths, One Wish',
    description:
      'Each person shares two true things about themselves and one thing they wish were true. The other guesses which is the wish.',
    level: 2,
    tags: ['playful', 'communication'],
    duration: '15 min',
    points: 20,
  },
  {
    id: 'L2-04',
    title: 'First Date Replay',
    description:
      'Pretend you are meeting for the very first time. Go somewhere, introduce yourselves, and spend an hour as strangers falling for each other.',
    level: 2,
    tags: ['role-play', 'romantic', 'playful'],
    duration: '60 min',
    points: 20,
  },
  {
    id: 'L2-05',
    title: 'Would You Rather',
    description:
      'Ask each other increasingly intimate "would you rather" questions. No skipping. No judging.',
    level: 2,
    tags: ['games', 'playful', 'communication'],
    duration: '20 min',
    points: 20,
  },
  {
    id: 'L2-06',
    title: 'Treasure Hunt',
    description:
      'Hide five clues around your home, each leading to the next. The final clue leads to something meaningful you prepared for your partner.',
    level: 2,
    tags: ['playful', 'games', 'romantic'],
    duration: '45 min',
    points: 20,
  },
  {
    id: 'L2-07',
    title: 'Portrait Session',
    description:
      'Take turns posing for each other using only your phone. Be the photographer, then the subject. Delete nothing.',
    level: 2,
    tags: ['playful'],
    duration: '20 min',
    points: 20,
  },
  {
    id: 'L2-08',
    title: 'Roleplay: Strangers',
    description:
      'Pick a fictional setting -- a bar, a train, a bookshop. Meet as strangers and see where the conversation goes. Stay in character as long as you can.',
    level: 2,
    tags: ['role-play', 'playful', 'fantasy'],
    duration: '30 min',
    points: 20,
  },
  {
    id: 'L2-09',
    title: 'Playlist Duel',
    description:
      'Each of you picks five songs that describe how you feel about the other. Play them back to back. Talk about every choice.',
    level: 2,
    tags: ['romantic', 'playful', 'communication'],
    duration: '30 min',
    points: 20,
  },
  {
    id: 'L2-10',
    title: 'Paint Each Other',
    description:
      'Get cheap canvases and paint your partner\'s portrait. No artistic skill required. Hang what you make.',
    level: 2,
    tags: ['playful', 'games'],
    duration: '45 min',
    points: 20,
  },

  // Level 3 - Sensual
  {
    id: 'L3-01',
    title: 'Shoulder and Neck Massage',
    description:
      'Fifteen minutes. No talking. Focus entirely on releasing every knot you find. Let your partner drift wherever they go.',
    level: 3,
    tags: ['massage', 'sensual', 'touch'],
    duration: '15 min',
    points: 30,
  },
  {
    id: 'L3-02',
    title: 'Candlelight Only',
    description:
      'Turn off every light in your home. Light candles in one room. Spend the evening there together with no screens.',
    level: 3,
    tags: ['sensual', 'romantic'],
    duration: '2 hours',
    points: 30,
  },
  {
    id: 'L3-03',
    title: 'Whisper Session',
    description:
      'For fifteen minutes, speak only in whispers. Tell each other things you have been holding back. Closeness makes honesty easier.',
    level: 3,
    tags: ['sensual', 'communication'],
    duration: '15 min',
    points: 30,
  },
  {
    id: 'L3-04',
    title: 'Two-Minute Kiss',
    description:
      'Set a timer for two minutes. Kiss slowly, without rushing, without stopping. No hands below the waist until the timer ends.',
    level: 3,
    tags: ['sensual', 'touch', 'challenge'],
    duration: '5 min',
    points: 30,
  },
  {
    id: 'L3-05',
    title: 'Body Mapping',
    description:
      'One partner closes their eyes. The other traces a slow path on their skin with a fingertip. Describe aloud what each place feels like to touch.',
    level: 3,
    tags: ['sensual', 'touch', 'communication'],
    duration: '20 min',
    points: 30,
  },
  {
    id: 'L3-06',
    title: 'Draw a Bath',
    description:
      'Run a bath for your partner. Add something to it -- bubbles, oils, salts, petals. Sit beside the tub and talk while they soak.',
    level: 3,
    tags: ['sensual', 'romantic'],
    duration: '30 min',
    points: 30,
  },
  {
    id: 'L3-07',
    title: 'Moonlit Walk',
    description:
      'Walk outside after dark. Hold hands. Walk slowly. Let the quiet do the talking.',
    level: 3,
    tags: ['sensual', 'romantic', 'outdoors'],
    duration: '30 min',
    points: 30,
  },
  {
    id: 'L3-08',
    title: 'Sensory Blindfold',
    description:
      'Blindfold one partner. Guide them through an experience using only touch, scent, sound, and taste. Switch after ten minutes.',
    level: 3,
    tags: ['sensual', 'challenge'],
    duration: '20 min',
    points: 30,
  },
  {
    id: 'L3-09',
    title: 'Mirror Game',
    description:
      'Stand facing each other. One leads with slow movements, the other mirrors exactly. Switch every two minutes. No talking.',
    level: 3,
    tags: ['sensual', 'touch', 'games'],
    duration: '15 min',
    points: 30,
  },
  {
    id: 'L3-10',
    title: 'Desire Map',
    description:
      'Each of you draws an outline of a body and marks, with words or symbols, the places you love to be touched. Share the maps.',
    level: 3,
    tags: ['sensual', 'communication'],
    duration: '20 min',
    points: 30,
  },

  // Level 4 - Passionate
  {
    id: 'L4-01',
    title: 'Fantasy Sharing',
    description:
      'Each of you shares one intimate fantasy you have never said aloud. No judgment. No pressure to act on it -- just honesty.',
    level: 4,
    tags: ['fantasy', 'communication'],
    duration: '20 min',
    points: 50,
  },
  {
    id: 'L4-02',
    title: 'Full Back Massage',
    description:
      'Twenty minutes. Use oil. Work from the base of the spine to the shoulders and back again. Do not rush a single stroke.',
    level: 4,
    tags: ['massage', 'sensual', 'touch'],
    duration: '20 min',
    points: 50,
  },
  {
    id: 'L4-03',
    title: 'Strip Questions',
    description:
      'Take turns asking each other intimate questions. Answer honestly, or forfeit a piece of clothing. The game ends when you decide it does.',
    level: 4,
    tags: ['games', 'sensual', 'challenge'],
    duration: '30 min',
    points: 50,
  },
  {
    id: 'L4-04',
    title: 'Desire List',
    description:
      'Separately, each of you writes five things you want to do with the other. Then trade lists. No editing allowed before you hand it over.',
    level: 4,
    tags: ['fantasy', 'communication'],
    duration: '20 min',
    points: 50,
  },
  {
    id: 'L4-05',
    title: 'Roleplay: Power and Surrender',
    description:
      'One partner leads the evening entirely, the other follows. Decide who takes which role before you begin. Swap next time.',
    level: 4,
    tags: ['role-play', 'fantasy', 'challenge'],
    duration: '2 hours',
    points: 50,
  },
  {
    id: 'L4-06',
    title: 'Passionate Dance',
    description:
      'Find music with real pulse to it. Dance together with no space between you. Let the music tell your bodies what to do.',
    level: 4,
    tags: ['sensual', 'romantic'],
    duration: '20 min',
    points: 50,
  },
  {
    id: 'L4-07',
    title: 'Homebound Staycation',
    description:
      'Pack an overnight bag as if you are leaving town. Move to a different room and treat it as a hotel stay. Order in, do not cook.',
    level: 4,
    tags: ['romantic', 'challenge'],
    duration: 'All night',
    points: 50,
  },
  {
    id: 'L4-08',
    title: 'Love Language Immersion',
    description:
      'Each partner names their top love language. Spend one hour fulfilling it for the other as fully as you can. Then switch.',
    level: 4,
    tags: ['communication', 'romantic'],
    duration: '2 hours',
    points: 50,
  },
  {
    id: 'L4-09',
    title: 'Body Appreciation',
    description:
      'Take twenty minutes to tell and show your partner exactly what you love about their body. Be specific. Be unhurried.',
    level: 4,
    tags: ['sensual', 'touch', 'communication'],
    duration: '20 min',
    points: 50,
  },
  {
    id: 'L4-10',
    title: 'Write It First',
    description:
      'Each of you writes down one thing you have always wanted to ask for but have not. Fold the paper. Trade. Read. Talk.',
    level: 4,
    tags: ['communication', 'fantasy'],
    duration: '20 min',
    points: 50,
  },

  // Level 5 - Adventurous
  {
    id: 'L5-01',
    title: 'Public Courage',
    description:
      'Find a public place you would normally be too shy to show affection. Hold each other close. Kiss. Make it unmistakable.',
    level: 5,
    tags: ['challenge', 'outdoors'],
    duration: '30 min',
    points: 100,
  },
  {
    id: 'L5-02',
    title: 'Fantasy Weekend',
    description:
      'Plan a detailed fantasy scenario together -- setting, characters, rules. Then live it out over a full day or weekend.',
    level: 5,
    tags: ['fantasy', 'challenge', 'role-play'],
    duration: 'All day',
    points: 100,
  },
  {
    id: 'L5-03',
    title: 'Lights Out',
    description:
      'Navigate an intimate evening using only sound and touch. Every light off. No screens. Stay in the dark together.',
    level: 5,
    tags: ['sensual', 'challenge'],
    duration: '1 hour',
    points: 100,
  },
  {
    id: 'L5-04',
    title: 'Under the Stars',
    description:
      'Find a private outdoor spot well after dark. Bring a blanket. Let the night and the privacy be what they are.',
    level: 5,
    tags: ['outdoors', 'sensual', 'challenge'],
    duration: '1 hour',
    points: 100,
  },
  {
    id: 'L5-05',
    title: 'The Unfiltered Hour',
    description:
      'For sixty minutes, say everything you have held back -- desires, fears, confessions, wants. No softening. No editing.',
    level: 5,
    tags: ['communication', 'challenge', 'fantasy'],
    duration: '1 hour',
    points: 100,
  },
];
