// The applications cards: a big number, what it stands for and the show or room it comes from.
// \u2060 after a hyphen keeps the word on one line.
export interface ApplicationCard { number: string; name: string; text: string; photo: string }

/** By page id (src/site.ts); photos are in media/application-cards/. */
export const applicationCards: Record<string, { intro: string; cards: ApplicationCard[] }> = {
  'performing-arts': {
    intro: 'From historic theatres to immersive productions and live music venues.',
    cards: [
      { number: '1,000', name: 'Theatres', photo: 'theatres', text: 'Warsaw Theatre, Brooklyn: CS10n main array with IS219 under the stage.' },
      { number: '1,800', name: 'Immersive productions', photo: 'immersive-productions', text: 'Republika tribute at ICE Kraków with immersive audio.' },
      { number: '1880', name: 'Live music venues', photo: 'live-music-venues', text: 'Paradiso, Amsterdam: a converted 1880 church with an Adamson Energia PA.' },
    ],
  },
  'stadiums-arenas': {
    intro: 'From arena tours to stadium shows and multi-\u2060night runs.',
    cards: [
      { number: '15', name: 'Arena tours', photo: 'arena-tours', text: 'D-\u2060Block Europe’s PTSD2 Arena Tour on Adamson.' },
      { number: '130,000', name: 'Stadium shows', photo: 'stadium-shows', text: 'Tokyo Dome: 130,000 fans across three shows on VGt.' },
      { number: '3', name: 'Multi-\u2060night runs', photo: 'multi-night-runs', text: 'Vybz Kartel’s three sold-\u2060out nights at Scotiabank Arena, Toronto.' },
    ],
  },
  'houses-of-worship': {
    intro: 'From main sanctuaries to choir fills and stage monitors.',
    cards: [
      { number: '1,600', name: 'Main sanctuary', photo: 'main-sanctuary', text: 'GBI Aruna, Bandung: IS7 arrays with IS118 and E218 subwoofers.' },
      { number: '4', name: 'Choir fills', photo: 'choir-fills', text: 'IS7p cabinets flown overhead at Chicago Tabernacle.' },
      { number: '6', name: 'Stage monitors', photo: 'stage-monitors', text: 'M12 wedges on stage at Chicago Tabernacle.' },
    ],
  },
};
