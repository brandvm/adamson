// The numbered feature lists on the software pages. A feature without a text is a plain line; add its text and it opens.
export interface FeatureList {
  eyebrow?: string;
  title: string;
  text: string;
  image: { file: string; alt: string };
  features: { name: string; tag?: string; text?: string }[];
}

export const featureLists: Record<string, FeatureList> = {
  arrayintelligence: {
    title: 'Workflow',
    text: 'Design, deploy, control and monitor Adamson systems, in mobile and installation environments.',
    image: { file: 'arrayintelligence', alt: 'ArrayIntelligence: a line array with its splay angles, and the sound level curves before and after optimization' },
    features: [
      { name: 'Line array optimization', tag: 'Simulation', text: 'Adamson’s own algorithm fine-tunes line array performance, now with a flat average phase response and improved LF beam steering.' },
      { name: 'Sub arrays and delta time', tag: 'Simulation' }, // texts for 02 to 05 are missing in Figma
      { name: 'Auto-detect and Global Assign', tag: 'Deploy' },
      { name: 'DSP zoning and grouping', tag: 'Control' },
      { name: 'Component check: silent DC resistance test', tag: 'Diagnose' },
      { name: 'Network monitoring', tag: 'Monitor', text: 'Expanded network monitoring, with more third-party devices on the Milan patch page.' },
    ],
  },
  fletchermachine: {
    eyebrow: 'Key features',
    title: 'Dive into limitless possibilities',
    text: 'At the heart of the FletcherMachine is a powerful object-based rendering engine, using both amplitude and time localization algorithms to replicate sound sources more accurately in a performance space.',
    image: { file: 'fletchermachine', alt: 'FletcherMachine Stage Extended, a rack unit with a touch display' },
    features: [
      { name: 'Natural Sound', text: 'Very precise rendering, offering a high degree of spatial unmasking. The music becomes easier to mix, requiring less dynamics processing and EQ. Listening fatigue is reduced.' },
      { name: 'Wide Coherent Listening Zone', text: 'Depending on the size and shape of the room even small frontal setups will already enable correct localization for virtually the entire audience. Sources are perceived at their correct position, providing more space for instrumentation and movement, creating a more engaging listening experience.' },
      { name: 'Acoustic Spaces Redefined', text: 'The newly developed premium reverberation processor offers up to three autonomous engines, allowing the creation of beautiful acoustic spaces and astonishing effects.' },
      { name: 'Spatialized Low End', text: 'The coverage pattern of sub array configurations can be adjusted per object, allowing to individually optimize the trade-off between opening angle and loss of impact based on the low frequency content of each source.' },
      { name: 'Ultimate Versatility', text: 'Mixes are quickly and efficiently translated from frontal stages to surround to full 3D configurations with multiple elevation layers. Fill systems and delay lines are integrated with ease. Positional information of the loudspeaker deployment is imported directly from ArrayIntelligence and Blueprint. Additional mixes in any channel-based format can be created and integrated binaural rendering with head tracking allows to use the FletcherMachine even without loudspeakers.' },
      { name: 'Freedom of Choice', text: 'Three alternate rendering modes can be selected individually per object and layer. By default, minimum delay will apply zero delay to the nearest loudspeaker from an object and time align further active speakers to this position. Alternatively, full Delay rendering will take account for the full propagation delay from an object to each active speaker. And in no delay mode only the distance-based amplitude offsets are applied. Finally, a full matrix with manually adjustable delay and gain at each object to speaker crosspoint is provided for even greater flexibility.' },
      { name: 'Dynamic and Connected', text: 'Quick, simple and highly efficient tools are provided to position and move objects within the acoustic space, including trajectories, which can be designed and recalled individually for each object. At the same time interfacing with mixing consoles or digital audio workstations to control objects positions, snapshot recall or parameter automation is just as easy. Standard protocols allow connecting with external controllers and tracking systems. Timecode can be generated or received to synchronize the show.' },
    ],
  },
};
