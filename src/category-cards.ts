// The big-word cards that lead to the application pages. Numbers are Figma px in its 1080 × 700 card.

export interface CategoryCard {
  /** Page id (src/site.ts): the link, and the names of the files in media/category-cards/. */
  page: string;
  name: string; text: string; button: string;
  tags?: [label: string, page: string][];
  /** The big word's outline: left, top, width, height, and the blur of the photo behind it. */
  word: [left: number, top: number, width: number, height: number, blur: number];
  /** Correction of the blurred photo, where browsers mix soft light greyer than Figma. */
  tone?: string;
  /** The shade under the word, in % of the card's height: bottom from, to, strength; top from, to, strength. */
  bottom: [number, number, number]; top?: [number, number, number];
  /** A cut-out in front of the word: left, top, width. */
  front?: [left: number, top: number, width: number];
}
export interface CategoryCards { style: 'contrast' | 'primary'; cards: CategoryCard[] }

/** By page id (src/site.ts). */
export const categoryCards: Record<string, CategoryCards> = {
  applications: {
    style: 'contrast',
    cards: [
      { page: 'touring', name: 'Touring', button: 'Explore touring', text: 'Top-\u2060grossing global tours, arena runs and festival main stages.', word: [7, 1.3, 1062.8, 158, 40], tone: 'saturate(1.9)', bottom: [32.8, 90.9, 0.5] },
      {
        page: 'installed-sound', name: 'Installed sound', button: 'Explore installed sound', text: 'Tour-\u2060grade technology for permanent venues.',
        tags: [['Performing Arts', 'performing-arts'], ['Stadiums & Arenas', 'stadiums-arenas'], ['Houses of Worship', 'houses-of-worship']],
        word: [20.9, -0.3, 1050.4, 180.5, 46], tone: 'saturate(1.6) brightness(0.6)', bottom: [38.7, 105.9, 0.5], front: [196, 41.2, 802.7],
      },
    ],
  },
  'installed-sound': {
    style: 'primary',
    cards: [
      { page: 'performing-arts', name: 'Performing Arts', button: 'Explore performing arts', text: 'From the historic Warsaw Theatre in Brooklyn to Republika’s tribute at ICE Kraków, Adamson brings tour-\u2060grade clarity to the stage.', word: [9.8, -0.5, 1064, 90, 17], bottom: [27.6, 90.2, 1], top: [-1.1, 38.9, 1] },
      { page: 'stadiums-arenas', name: 'Stadiums & Arenas', button: 'Explore stadiums & arenas', text: 'Vergence Group line arrays powered D-\u2060Block Europe’s PTSD2 Arena Tour across the UK and Ireland.', word: [4.5, 3, 1070.7, 77.2, 46], bottom: [34.6, 91.2, 1], top: [8.8, 44.9, 0.6] },
      { page: 'houses-of-worship', name: 'Houses of Worship', button: 'Explore houses of worship', text: 'The IS-\u2060Series brings tour-\u2060grade sound to sanctuaries, from GBI Aruna in Indonesia to Grace City Church in Florida.', word: [2.5, -0.1, 1077.5, 81, 17], bottom: [23.7, 101.7, 1], top: [-12, 37.8, 0.6] },
    ],
  },
};
