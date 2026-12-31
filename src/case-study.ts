// The case study page (Rock Werchter 2025): the template for all case studies. Everything its sections show is here.
import { url } from './site';
import { projects } from './project-cards';

export const caseStudy = {
  title: 'Rock Werchter 2025', tag: 'Touring', date: 'Jul 9, 2025',
  lead: 'Over 600 loudspeakers deployed across four stages.',
  photo: 'rock-werchter-2025', photoAlt: 'The main stage of Rock Werchter 2025 with Adamson line arrays on both sides',
};

export const eventFacts = {
  title: 'Event facts', text: 'One of Europe’s largest and most prestigious multi-\u2060genre festivals.',
  headliners: [['linkin', 'Linkin Park'], ['yungblud', 'Yungblud'], ['greenday', 'Green Day'], ['olivia', 'Olivia Rodrigo']],
  facts: [
    { number: '158,000', label: 'People', photo: 'people' },
    { number: '90+', label: 'Countries' },
    { number: '4', label: 'Days' },
    { number: '600+', label: 'Loudspeakers', photo: 'loudspeakers' },
  ],
};

// Only VGt has a page in the prototype: it is the template for all loudspeakers, so every product leads there
export const productHref = url('loudspeaker-product');
export const series: Record<string, string> = {
  VGt: 'Vergence Group', E15: 'E Series', E12: 'E Series', E219: 'E Series', E119: 'E Series', CS10: 'CS Series', CS7p: 'CS Series', CS119: 'CS Series',
};
/** Rows: [zone, what hangs there]. Product names in the text become links; `products` is the list beside the table. */
export const stages: { id: string; name: string; products: string[]; rows: [string, string][] }[] = [
  { id: 'main-stage', name: 'Main Stage', products: ['E15', 'E219', 'E12', 'CS10', 'E119'], rows: [
    ['Mains', '24× E15 per side'], ['Flown subs', '12× E219 per side'], ['Lipfill', '6 stacks of 3× E12 · 2 stacks of 2× CS10'],
    ['Outfills', '18× E15 each side · 20× E219 FBF subs, stacks of 3'], ['1st delay towers', '15× E15 (2 hangs each)'],
    ['2nd delay towers', '3× E15 + 8× E12 (3 hangs each)'], ['Stagefill', '6× E12 with 4× E119 each side'],
  ] },
  { id: 'the-barn', name: 'The Barn', products: ['VGt', 'E15', 'E119', 'E219', 'CS10', 'CS119', 'CS7p'], rows: [
    ['Mains', '18× VGt per side'], ['Outhangs', '9× E15 per side'], ['Subs', '48× E119 and 8× E219 per side'],
    ['Front fills', '3 stacks of 3× CS10 (16 total)'], ['Stagefill', '6× CS10 · 6× CS119 · 8× CS7p'], ['Delays', '3 hangs of 12× CS10'],
  ] },
  { id: 'klub-c', name: 'KluB C.', products: ['VGt', 'CS10', 'CS7p'], rows: [
    ['Mains', '15× VGt per side'], ['Delays', '2× 9 CS10 (1st hang) · 2× 9 CS10 (outside delay) · 4× 8 CS10'], ['Infills', '3× CS10 + 4× CS7p, 4 stacks each'],
  ] },
  { id: 'the-slope', name: 'The Slope', products: ['E15', 'E12', 'E219', 'CS10', 'CS7p'], rows: [
    ['Mains', '9× E15 per side · 6× E12 underhang'], ['Subs', '8 stacks of 3× E219 (FBF)'], ['Infills', '3× CS10 + 4× CS7p, 4 stacks each'],
  ] },
];

/** Figma fills seven frames with the three photos there are: [photo, wide?] */
export const gallery: [number, boolean][] = [[1, false], [2, false], [3, false], [3, true], [1, false], [3, false], [2, true]];

export const relatedProjects = ['vision-and-colour', 'd-block', 'winding-roads'].map((id) => projects.find((p) => p.photo === id)!);
