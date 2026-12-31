// Card slider: patents (Technology, Company, History & Patents) and photos of life at Adamson (Careers).

export interface Patent {
  no: string; title: string; year: string;
  /** Drawing in media/card-slider/: file name, its size, and how much of the card's width it takes (%). */
  img: string; size: [number, number]; width: number;
}
export interface Photo { img: string; alt: string; size: [number, number]; /** a lower card while it is closed */ short?: boolean }

const espacenet = (no: string) => `https://worldwide.espacenet.com/patent/search?q=pn%3D${no}`;
export const patentLink = (p: Patent) => espacenet(p.no);

// Newest first. US2020230408A1 and FR2890481A1: the applicant is not Adamson, to confirm with the client.
const patents: Patent[] = [
  { no: 'US2020230408A1', year: '2020', title: 'Systems and Methods for Treating Patients with Diseases Associated with Replicating Pathogens', img: 'us2020230408', size: [720, 932], width: 77 },
  { no: 'US2016073195A1', year: '2016', title: 'Loudspeaker with Improved Directional Behavior and Reduction of Acoustical Interference', img: 'us2016073195', size: [720, 564], width: 74 },
  { no: 'US2013301862A1', year: '2013', title: 'Loudspeaker Array Element', img: 'us2013301862', size: [720, 744], width: 88 },
  { no: 'US2013251163A1', year: '2013', title: 'Audio System with Integrated Power, Audio Signal and Control Distribution', img: 'us2013251163', size: [720, 928], width: 76 },
  { no: 'US2012093347A1', year: '2012', title: 'Array Element Rigging Component, System and Method', img: 'us2012093347', size: [720, 528], width: 83 },
  { no: 'US2011123054A1', year: '2011', title: 'Method and System for Determining Relative Positions of Multiple Loudspeakers in a Space', img: 'us2011123054', size: [720, 928], width: 82 },
  { no: 'US2008056527A1', year: '2008', title: 'High Power Low Frequency Transducers and Method of Assembly', img: 'us2008056527', size: [720, 431], width: 83 },
  { no: 'US7328769B1', year: '2008', title: 'Rigging System for Loudspeaker Arrays', img: 'us7328769', size: [720, 281], width: 83 },
  { no: 'FR2890481A1', year: '2007', title: 'Unicellular Converging Acoustic Lens for e.g. Transferring Monolithic Wave Front', img: 'fr2890481', size: [720, 530], width: 82 },
  { no: 'US2002114482A1', year: '2002', title: 'Axially Propagating Mid and High Frequency Loudspeaker Systems', img: 'us2002114482', size: [720, 618], width: 76 },
  { no: 'US2002014368A1', year: '2002', title: 'Wave Shaping Sound Chamber', img: 'us2002014368', size: [720, 552], width: 83 },
  { no: 'US6095279A', year: '2000', title: 'Loudspeaker System', img: 'us6095279', size: [720, 674], width: 76 },
  { no: 'GB2211377A', year: '1989', title: 'Loudspeakers', img: 'gb2211377', size: [720, 1058], width: 70 },
];

const photos: Photo[] = [
  { img: 'life-1', size: [1500, 1000], short: true, alt: 'Crew member between two loudspeaker stacks at an outdoor stage' },
  { img: 'life-2', size: [1600, 1067], alt: 'Engineer at a console with system software on two screens' },
  { img: 'life-3', size: [800, 532], alt: 'Hand on a tablet in front of stacked line array cabinets' },
  { img: 'life-4', size: [1500, 1000], short: true, alt: 'Crew member sitting on a flight case beside a stage' },
  { img: 'life-5', size: [1600, 1067], alt: 'Team member moving a loudspeaker in an Adamson cover' },
];

export interface CardSlider {
  id: string; eyebrow: string; title: string; text?: string; centred?: boolean;
  /** What the arrows move, for screen readers. */
  thing: string;
  /** A page id and an anchor. */
  action?: [label: string, page: string, anchor: string];
  patents?: Patent[]; photos?: Photo[];
  /** The photo that is open at the start (0 = first). */
  open?: number;
}

/** By page id (src/site.ts). */
export const cardSliders: Record<string, CardSlider> = {
  technology: { id: 'patents', eyebrow: 'Research & Development', title: '13 patents since 1989', thing: 'patent', action: ['History & All Patents', 'history', '#patents'], patents: patents.slice(0, 5) },
  company: { id: 'history', eyebrow: 'Research & Development', title: '13 patents since 1989', thing: 'patent', centred: true, patents },
  history: { id: 'patents', eyebrow: 'Research & Development', title: '13 patents since 1989', thing: 'patent', centred: true, patents },
  careers: { id: 'life', eyebrow: 'Our culture', title: 'Life at Adamson', text: 'Social programs: Winding Roads Festival and Winding Roads Concert Series.', thing: 'photo', photos, open: 1 },
};
