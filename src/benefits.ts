// The benefits: a heading and three numbered reasons. \u2060 after a hyphen keeps the word on one line.
/** By page id (src/site.ts). */
export const benefits: Record<string, { title: string; text: string; items: { name: string; text: string }[] }> = {
  touring: {
    title: 'Touring Benefits', text: 'Adamson was the first line array designed and manufactured in North America.',
    items: [
      { name: 'Proven on tour', text: 'For more than 40 years Adamson loudspeakers have been a mainstay in global tours and festivals.' },
      { name: 'Rigged by one engineer', text: 'Our rigging systems allow for an entire large scale audio system to be suspended by a single engineer.' },
      { name: 'Consistent coverage', text: 'The S-\u2060Series solves a problem that most rental houses face: consistent coverage and excellent power out of a sub-\u2060compact system.' },
    ],
  },
  'installed-sound': {
    title: 'Installed Sound Benefits', text: 'The same performance as the rest of the Adamson offering, purpose-\u2060built for architects and designers.',
    items: [
      { name: 'Purpose built for integration', text: 'The IS-\u2060Series is purpose built for the world of integration, leveraging Controlled Summation Technology, Advanced Cone Architecture and intuitive rigging solutions.' },
      { name: 'Files for architects', text: 'Revit and SketchUp models of every IS-\u2060Series enclosure and rigging accessory, plus architect specifications for each model.' },
      { name: 'One rigging system', text: 'The IS118 rigging matches the IS7, so both can be flown in the same array with a simple adapter frame.' },
    ],
  },
};
