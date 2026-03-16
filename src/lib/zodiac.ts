export type ZodiacSignName =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

export interface ZodiacSign {
  name: ZodiacSignName;
  dateRange: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  rulingPlanet: string;
  description: string;
  longDescription: string;
  traits: string[];
  image: string;
}

export const zodiacSigns: ZodiacSign[] = [
  {
    name: 'Aries',
    dateRange: 'Mar 21 - Apr 19',
    element: 'Fire',
    rulingPlanet: 'Mars',
    description: 'The pioneer and trailblazer of the horoscope wheel.',
    longDescription: 'Aries loves to be number one, so it’s no surprise that these audacious rams are the first sign of the zodiac. Bold and ambitious, Aries dives headfirst into even the most challenging situations.',
    traits: ['Ambitious', 'Brave', 'Passionate', 'Impulsive', 'Energetic'],
    image: 'aries-bg',
  },
  {
    name: 'Taurus',
    dateRange: 'Apr 20 - May 20',
    element: 'Earth',
    rulingPlanet: 'Venus',
    description: 'The anchor of the Zodiac, loving comfort and luxury.',
    longDescription: 'Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments surrounded by soft sounds, soothing aromas, and succulent flavors.',
    traits: ['Reliable', 'Patient', 'Devoted', 'Stubborn', 'Grounded'],
    image: 'taurus-bg',
  },
  {
    name: 'Gemini',
    dateRange: 'May 21 - Jun 20',
    element: 'Air',
    rulingPlanet: 'Mercury',
    description: 'The social butterfly of the zodiac, a master of communication.',
    longDescription: 'Have you ever been so busy that you wished you could clone yourself just to get everything done? That’s the Gemini experience in a nutshell. Spontaneous, playful, and erratically curious, Gemini is driven by its insatiable curiosity.',
    traits: ['Curious', 'Adaptable', 'Expressive', 'Witty', 'Sociable'],
    image: 'gemini-bg',
  },
  {
    name: 'Cancer',
    dateRange: 'Jun 21 - Jul 22',
    element: 'Water',
    rulingPlanet: 'Moon',
    description: 'The nurturer of the zodiac, deeply intuitive and sentimental.',
    longDescription: 'Cancer is a cardinal water sign. Represented by the crab, this crustacean seamlessly weaves between the sea and shore, representing Cancer’s ability to exist in both emotional and material realms.',
    traits: ['Intuitive', 'Nurturing', 'Protective', 'Emotional', 'Imaginative'],
    image: 'cancer-bg',
  },
  {
    name: 'Leo',
    dateRange: 'Jul 23 - Aug 22',
    element: 'Fire',
    rulingPlanet: 'Sun',
    description: 'The king and queen of the celestial jungle, born to shine.',
    longDescription: 'Roll out the red carpet because Leo has arrived. Leo is a fire sign represented by the lion. These spirited fire signs are the kings and queens of the celestial jungle.',
    traits: ['Confident', 'Generous', 'Charismatic', 'Dramatic', 'Loyal'],
    image: 'leo-bg',
  },
  {
    name: 'Virgo',
    dateRange: 'Aug 23 - Sep 22',
    element: 'Earth',
    rulingPlanet: 'Mercury',
    description: 'The perfectionist of the zodiac, with a heart of gold.',
    longDescription: 'Virgo is an earth sign historically represented by the goddess of wheat and agriculture, an association that speaks to Virgo’s deep-rooted presence in the material world.',
    traits: ['Practical', 'Analytical', 'Kind', 'Hardworking', 'Detail-oriented'],
    image: 'virgo-bg',
  },
  {
    name: 'Libra',
    dateRange: 'Sep 23 - Oct 22',
    element: 'Air',
    rulingPlanet: 'Venus',
    description: 'The diplomat of the zodiac, seeking balance and harmony.',
    longDescription: 'Libra is an air sign represented by the scales, an association that reflects Libra\'s fixation on balance and harmony. Libra is obsessed with symmetry and strives to create equilibrium in all areas of life.',
    traits: ['Diplomatic', 'Gracious', 'Fair-minded', 'Social', 'Charming'],
    image: 'libra-bg',
  },
  {
    name: 'Scorpio',
    dateRange: 'Oct 23 - Nov 21',
    element: 'Water',
    rulingPlanet: 'Pluto & Mars',
    description: 'The most intense and mysterious sign of the zodiac.',
    longDescription: 'Scorpio is a water sign known for its passion and power. Scorpio is an incredibly misunderstood sign that is often mistaken for a fire sign due to its intensity.',
    traits: ['Passionate', 'Resourceful', 'Brave', 'Mysterious', 'Determined'],
    image: 'scorpio-bg',
  },
  {
    name: 'Sagittarius',
    dateRange: 'Nov 22 - Dec 21',
    element: 'Fire',
    rulingPlanet: 'Jupiter',
    description: 'The adventurer and philosopher of the zodiac.',
    longDescription: 'Represented by the archer, Sagittarians are always on a quest for knowledge. The last fire sign of the zodiac, Sagittarius launches its many pursuits like blazing arrows, chasing after geographical, intellectual, and spiritual adventures.',
    traits: ['Optimistic', 'Humorous', 'Generous', 'Adventurous', 'Philosophical'],
    image: 'sagittarius-bg',
  },
  {
    name: 'Capricorn',
    dateRange: 'Dec 22 - Jan 19',
    element: 'Earth',
    rulingPlanet: 'Saturn',
    description: 'The master planner and achiever of the zodiac.',
    longDescription: 'Capricorn is the last earth sign of the zodiac, represented by the sea-goat, a mythological creature with the body of a goat and the tail of a fish. This imagery speaks to Capricorn’s ability to navigate both the material and emotional realms.',
    traits: ['Ambitious', 'Disciplined', 'Patient', 'Practical', 'Resourceful'],
    image: 'capricorn-bg',
  },
  {
    name: 'Aquarius',
    dateRange: 'Jan 20 - Feb 18',
    element: 'Air',
    rulingPlanet: 'Uranus & Saturn',
    description: 'The visionary and humanitarian of the zodiac.',
    longDescription: 'Aquarius is the last air sign of the zodiac. Represented by the water bearer, the mystical healer who bestows water, or life, upon the land. Accordingly, Aquarius is the most humanitarian astrological sign.',
    traits: ['Independent', 'Original', 'Progressive', 'Humanitarian', 'Intellectual'],
    image: 'aquarius-bg',
  },
  {
    name: 'Pisces',
    dateRange: 'Feb 19 - Mar 20',
    element: 'Water',
    rulingPlanet: 'Neptune & Jupiter',
    description: 'The dreamer and healer of the zodiac.',
    longDescription: 'Pisces is the last constellation of the zodiac. It\'s symbolized by two fish swimming in opposite directions, representing the constant division of Pisces\'s attention between fantasy and reality.',
    traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle', 'Wise'],
    image: 'pisces-bg',
  },
];

export function getZodiacSignFromDate(date: Date): ZodiacSign {
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return zodiacSigns.find(s => s.name === 'Aries')!;
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return zodiacSigns.find(s => s.name === 'Taurus')!;
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return zodiacSigns.find(s => s.name === 'Gemini')!;
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return zodiacSigns.find(s => s.name === 'Cancer')!;
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return zodiacSigns.find(s => s.name === 'Leo')!;
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return zodiacSigns.find(s => s.name === 'Virgo')!;
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return zodiacSigns.find(s => s.name === 'Libra')!;
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return zodiacSigns.find(s => s.name === 'Scorpio')!;
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return zodiacSigns.find(s => s.name === 'Sagittarius')!;
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return zodiacSigns.find(s => s.name === 'Capricorn')!;
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return zodiacSigns.find(s => s.name === 'Aquarius')!;
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return zodiacSigns.find(s => s.name === 'Pisces')!;
  
  // Default to Capricorn for edge cases like Dec 22-31 / Jan 1-19
  return zodiacSigns.find(s => s.name === 'Capricorn')!;
}
