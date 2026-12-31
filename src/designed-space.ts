// "Designed for the space": what the system does for this kind of room. \u2060 after a hyphen keeps the word on one line.
export interface DesignedSpace { alt: string; items: [name: string, text: string][] }

/** By page id (src/site.ts); the photo is media/designed-space/<page id>.webp. */
export const designedSpaces: Record<string, DesignedSpace> = {
  'performing-arts': {
    alt: 'Wood-lined concert hall with a loudspeaker array hanging above the stage',
    items: [
      ['Coverage', 'Controlled Summation Technology for even coverage.'],
      ['Architecture', 'IS-\u2060Series blends into the room; the architecture stays the centre of attention.'],
      ['Immersive', 'FletcherMachine for object-\u2060based immersive sound.'],
      ['Room requirements', 'Each room is modelled in Blueprint AV before install, then tuned on site.'],
    ],
  },
  'stadiums-arenas': {
    alt: 'Arena show with flames on stage, seen from the crowd',
    items: [
      ['Coverage', '21 VGt per side for the mains and 15 VGt per side for the outfills.'],
      ['Low end', '32 E119 subwoofers per side in an end-\u2060fire configuration.'],
      ['270° coverage', '16 CS10 per side for full 270° coverage.'],
      ['Control', 'Adamson Gateway for system control and monitoring.'],
    ],
  },
  'houses-of-worship': {
    alt: 'Church stage with a band, singers and two loudspeaker arrays',
    items: [
      ['Coverage', 'Controlled Summation Technology for even coverage.'],
      ['Architecture', 'IS-\u2060Series blends into the room.'],
      ['Room requirements', 'Modelled in Blueprint AV before install, then tuned on site.'],
    ],
  },
};
