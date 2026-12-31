// The four cards on Products. Markup: src/sections/product-categories/.
import { url } from './site';

export interface ProductCategory {
  id: string;                 // photo: media/product-categories/<id>.webp
  word: string;               // big word behind the product
  size: number;               // its type size, in Figma px on the 1080px card
  top: number;                // and its top edge
  front?: boolean;            // <id>-front.webp: the product again, cut out, over the word
  name: string;
  text: string;
  tags: [label: string, href: string][];
  meta: string;               // phones: instead of the tags
  button: string;
  href: string;
}
const group = (page: string, id: string) => `${url(page)}#${id}`;

export const productCategories: ProductCategory[] = [
  {
    id: 'loudspeakers', word: 'Loudspeakers', size: 143.5, top: 50, name: 'Loudspeakers', text: 'Intelligently designed for the main stage.',
    tags: [
      ['Vergence Group', group('loudspeakers', 'vergence-group')], ['CS Series', group('loudspeakers', 'cs-series')], ['IS Series', group('loudspeakers', 'is-series')],
      ['M Series', group('loudspeakers', 'monitors')], ['E Series', url('series')], ['S Series', group('loudspeakers', 's-series')],
    ],
    meta: '6 series · 40 models', button: 'Explore Loudspeakers', href: url('loudspeakers'),
  },
  {
    id: 'electronics', word: 'Electronics', size: 162.7, top: 50.5, front: true, name: 'Electronics', text: 'Amplifiers, media converters, network and racks.',
    tags: [['Amplifiers', group('electronics', 'amplifiers')], ['Media converters', group('electronics', 'media-converters')], ['Network', group('electronics', 'network')], ['Racks', group('electronics', 'racks')]],
    meta: '4 categories · up to 16 kW', button: 'Explore Electronics', href: url('electronics'),
  },
  {
    id: 'software', word: 'Software', size: 207.2, top: 40.7, front: true, name: 'Software', text: 'The brilliance behind the scenes: ArrayIntelligence and Blueprint AV™.',
    tags: [['ArrayIntelligence', url('arrayintelligence')], ['Blueprint AV™', group('software', 'blueprint-av')]],
    meta: '2 tools · both free', button: 'Explore Software', href: url('software'),
  },
  {
    id: 'immersive', word: 'Immersive', size: 207.2, top: 40, front: true, name: 'Immersive audio', text: 'Reference class spatial audio rendering system.',
    tags: [['FletcherMachine', url('fletchermachine')]],
    meta: '5 system models', button: 'Explore Immersive', href: url('fletchermachine'),
  },
];
