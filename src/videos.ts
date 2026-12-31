// The rows of three video cards: what each page shows. The homepage has its own dark version (sections/09-videos).
import { url } from './site';

export interface Video { photo: string; title: string; credit: string }
export interface VideoRow { eyebrow: string; title: string; text?: string; action: [label: string, href: string]; videos: [Video, Video, Video] }

/** Behind the Curtain: Home and Touring. */
export const behindTheCurtain: [Video, Video, Video] = [
  { photo: 'linkin-park', title: 'Linkin Park', credit: 'FOH engineers Ricki Cook & Bill Chase' },
  { photo: 'linkin-park-from-zero', title: 'Linkin Park · From Zero World Tour', credit: 'FOH engineer Jim Ebdon' },
  { photo: 'imagine-dragons', title: 'Imagine Dragons', credit: 'Systems Tech Liam Walker' },
];
const episode = (title: string): Video => ({ photo: 'arrayintelligence', title, credit: 'ArrayIntelligence Education Series' });
const tutorial = (n: number, title: string): Video => ({ photo: `tutorial-${n}`, title: `Tutorial ${n} · ${title}`, credit: 'Blueprint AV™ Tutorial Series' });

/** By page id (src/site.ts). */
export const videoRows: Record<string, VideoRow> = {
  touring: { eyebrow: 'Featured videos', title: 'Behind the Curtain', action: ['View More Videos', url('videos')], videos: behindTheCurtain },
  arrayintelligence: {
    eyebrow: 'Education Series', title: 'Tutorials', text: 'The ArrayIntelligence Education Series, from Getting Started to Quick Design Templates.',
    action: ['Training & Education', url('training')],
    videos: [episode('Episode 1 · Getting Started'), episode('Episode 2 · Online Workflow Part 1'), episode('Episode 3 · Online Workflow Part 2')],
  },
  training: {
    eyebrow: 'Education Series', title: 'Training videos', text: 'ArrayIntelligence training series and more, from the legacy Education Series.',
    action: ['All videos', url('videos')],
    videos: [tutorial(1, 'Basic Room Design'), tutorial(5, 'Using the Autoshoot Function'), tutorial(7, 'The Mechanical Tab')],
  },
  company: {
    eyebrow: 'Company culture', title: 'Culture and Media', text: 'Our team in action, from the factory in Port Perry to shows and exhibitions around the world.',
    action: ['View more videos', url('videos')],
    videos: [
      { photo: 'manufacturing', title: 'Manufacturing', credit: 'Port Perry, Ontario' },
      { photo: 'brock-adamson', title: 'Brock Adamson', credit: '2019 Parnelli Audio Innovator Award' },
      { photo: 'making-milan', title: 'Making Milan', credit: 'Adamson engineering team' },
    ],
  },
};
