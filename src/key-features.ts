// Key features: the cards of a product. One to six; the grid follows the number (sections/key-features/section.css).
export interface Feature {
  eyebrow: string;
  title: string;
  text?: string;
  open?: boolean;   // the text always shows; without it, the text appears on hover (always on touch screens)
  picture: string;  // media/key-features/<picture>.webp: 1520 × 800 for a wide card, 752 × 800 for a narrow one
  whole?: boolean;  // phones show the whole picture above the text instead of cropping it to fill the card
}
/** By page id (src/site.ts). */
export const keyFeatures: Record<string, { text: string; items: Feature[] }> = {
  'loudspeaker-product': {
    text: 'Eight transducers, amplification, a networked DSP endpoint and Autolock rigging in a lightweight, compact package.',
    items: [
      { eyebrow: 'Transducers', title: 'M140 MF compression driver', text: 'Patent-\u2060pending M140 MF compression drivers redefine the quality of the mid-\u2060frequency range.', open: true, picture: 'vgt-transducers', whole: true },
      { eyebrow: 'Coverage', title: 'Uniform 90° horizontal', text: 'Uniform 90° horizontal coverage across the entire frequency range, with ultra-\u2060low distortion.', picture: 'vgt-coverage' },
      { eyebrow: 'Rigging', title: 'Autolock rigging', text: 'Autolock rigging lets a single engineer fly the system safely and easily.', picture: 'vgt-rigging' },
      { eyebrow: 'Amplification', title: 'Onboard Class-\u2060D and networked DSP', text: 'Custom onboard Class-\u2060D amplification and an intelligent networked DSP endpoint.', picture: 'vgt-amplification', whole: true },
      { eyebrow: 'Connectivity', title: 'Daisy-\u2060chained connections', text: 'Power, analog audio and a redundant Milan / AES70 network all daisy chain.', picture: 'vgt-connectivity', whole: true },
    ],
  },
  'electronics-product': {
    text: 'A comprehensive solution for integrators, designed and built entirely in North America.',
    items: [
      { eyebrow: 'Power', title: '16 kW in 2RU', text: '8 × 2,000 W with all channels driven at 4 Ω or 8 Ω.', open: true, picture: 'xg8-power', whole: true },
      { eyebrow: 'Network', title: 'Native Milan-\u2060AVB, one cable', picture: 'xg8-network' },
      { eyebrow: 'Control', title: 'Interactive touch display', picture: 'xg8-control' },
      { eyebrow: 'DSP', title: '96 kHz DSP, 1 ms latency', picture: 'xg8-dsp' },
      { eyebrow: 'Power supply', title: '90–265 V, worldwide', picture: 'xg8-supply' },
      { eyebrow: 'Made in North America', title: 'Designed and built in North America', text: 'Engineered and manufactured in North America, USMCA-\u2060compliant.', open: true, picture: 'xg8-family', whole: true },
    ],
  },
};
