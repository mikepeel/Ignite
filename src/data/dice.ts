export interface Die {
  id: string;
  name: string;
  faces: string[];
}

export const DICE: Die[] = [
  {
    id: 'action',
    name: 'Action',
    faces: ['Kiss', 'Caress', 'Whisper', 'Gaze', 'Embrace', 'Surprise'],
  },
  {
    id: 'location',
    name: 'Where',
    faces: ['Neck', 'Hands', 'Lips', 'Shoulders', 'Forehead', 'Ear'],
  },
  {
    id: 'duration',
    name: 'For',
    faces: [
      '30 seconds',
      '1 minute',
      '2 minutes',
      'Until you both smile',
      'As long as you like',
      '60 heartbeats',
    ],
  },
];

export interface DiceResult {
  action: string;
  location: string;
  duration: string;
}

export function rollDice(): DiceResult {
  const roll = (die: Die) => die.faces[Math.floor(Math.random() * die.faces.length)];
  const [action, location, duration] = DICE.map(roll);
  return { action, location, duration };
}
