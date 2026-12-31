// The Videos page: four groups of videos. Pictures are in media/video-library/.
export interface LibraryVideo { photo: string; label: string; title: string; href?: string }
export interface VideoGroup { id: string; chip: string; title: string; text: string; credit?: string; videos: LibraryVideo[] }

type Numbered = [number: number, title: string];
const numbered = (photo: string, label: string, list: Numbered[]) => list.map(([n, title]): LibraryVideo => ({ photo: `${photo}-${n}`, label: `${label} ${n}`, title }));

export const videoGroups: VideoGroup[] = [
  {
    id: 'education', chip: 'Education Series', title: 'ArrayIntelligence Education Series', credit: 'ArrayIntelligence Education Series',
    text: 'Six episodes, from getting started to quick design templates.',
    videos: numbered('ai', 'ArrayIntelligence · Episode', [
      [6, 'Quick Design Templates, Part 2'], [5, 'Quick Design Templates'], [4, 'Loudspeaker Monitoring'],
      [3, 'Online Workflow, Part 2'], [2, 'Online Workflow, Part 1'], [1, 'Getting Started'],
    ]),
  },
  {
    id: 'webinars', chip: 'Webinars', title: 'Webinars', credit: 'Adamson Education webinar series',
    text: 'The Adamson Education webinar series, 21 episodes.',
    videos: numbered('webinar', 'Webinar · Episode', [
      [21, 'Festival Season with THE MIX'], [20, 'Festival Season with Pongky Prasetyo & Ahmad Rapii'], [19, 'Festival Season with Patrick Demoustier'],
      [18, 'Festival Season with Owen Orzack'], [17, 'Worship Week with Jason Reynolds'], [16, 'Arena Tuesday Vol. 6'],
      [15, 'Loudspeaker Theory, Part One'], [14, 'Arena Design Techniques, Part Five'], [13, 'Lake Amplified Control System, Part Two'],
      [12, 'Arena Design Techniques, Part Four'], [11, 'Low End Theory with Mario Ahrberg'], [10, 'Arena Design Techniques, Part Three'],
      [9, 'Lake: Amplified Control System for Adamson'], [8, 'Arena Design Techniques, Part Two'], [7, 'PLM Housekeeping'],
      [6, 'Design Techniques with Jochen Sommer'], [5, 'Room Design for Install in Blueprint AV'], [4, 'Building an Arena in Blueprint AV'],
      [3, 'In Conversation with Jeremiah & Brian'], [2, 'Blueprint AV 1.2.8, Part 2'], [1, 'Blueprint AV 1.2.8'],
    ]),
  },
  {
    id: 'products', chip: 'Rigging & products', title: 'Rigging & product videos',
    text: 'Rigging guides, product launches and a look inside the factory.',
    videos: [
      { photo: 's-introduction', label: 'S-Series', title: 'Rigging: Introduction' },
      { photo: 's-full-range', label: 'S-Series', title: 'Rigging: Full-\u2060Range Enclosures' },
      { photo: 's-subwoofers', label: 'S-Series', title: 'Rigging: Subwoofers' },
      { photo: 'e-rigging', label: 'E-Series', title: 'Rigging E-\u2060Series' },
      { photo: 'is-rigging', label: 'IS-Series', title: 'IS-\u2060Series Rigging' },
      { photo: 's-series', label: 'S-Series', title: 'The Adamson S-\u2060Series' },
      { photo: 'power-from-above', label: 'Product', title: 'Power from above.' },
      { photo: 'cs-launch', label: 'CS-Series', title: 'Live launch recap' },
      { photo: 'manufacturing', label: 'Company', title: 'Manufacturing' },
    ],
  },
  {
    id: 'blueprint', chip: 'Blueprint AV™ Tutorial', title: 'Blueprint AV™ Tutorial', credit: 'Blueprint AV™ Tutorial Series',
    text: 'Learn Adamson’s 3D predictive simulation software, step by step.',
    videos: [
      { photo: 'blueprint-0', label: 'Blueprint AV™', title: 'Getting Started' },
      ...numbered('blueprint', 'Blueprint AV™ · Tutorial', [
        [1, 'Basic Room Design'], [2, 'Using the 2D Calculator'], [3, 'Hanging Virtual Arrays'], [4, 'Hanging Virtual Arrays, Part 2'], [5, 'Using the Autoshoot Function'],
        [6, 'Array Correction'], [7, 'The Mechanical Tab'], [8, 'Using the 3D Space'], [9, '3D Room Design'],
      ]),
    ],
  },
];
