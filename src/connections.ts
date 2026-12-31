// Connections: the numbered rear panel of an electronics product.
export interface RearPanel {
  title: string;
  text: string;
  picture: string;  // media/connections/<picture>.webp, 3088 × 668, transparent
  alt: string;
  items: { name: string; text: string; at: [left: number, top: number] }[]; // at: the number's centre on the picture, in %
}
/** By page id (src/site.ts). */
export const connections: Record<string, RearPanel> = {
  'electronics-product': {
    title: 'XG8 Connections', text: 'Inputs, outputs, GPIO, network and power on the rear panel.',
    picture: 'xg8', alt: 'Rear panel of the XG8',
    items: [
      { name: 'Power', text: '90–265 V · Neutrik powerCON 32 A', at: [11.1, 66.2] },
      { name: 'GPIO', text: '1× Phoenix MC', at: [29.6, 38.3] },
      { name: 'Analog in', text: '8 analog · 4× Phoenix MC', at: [29.5, 58.4] },
      { name: 'Milan-\u2060AVB', text: 'Primary and secondary · 2 + 2 etherCON', at: [50, 48.5] },
      { name: 'Outputs', text: '8 channels · 2× Phoenix PC', at: [70.9, 51.5] },
    ],
  },
};
