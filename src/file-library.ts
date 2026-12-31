// The files on Downloads. In WordPress each file is a post with a product family, models, a file type and a size.
export interface File {
  title: string; text: string;
  ext: string;          // the label: PDF, ZIP…
  size: string;         // [TBC] until the client sends the file
  type: string;         // one of `types`
  family: string;       // one of `families`; '' = about all products, so it shows for every product
  models?: string[];    // only about these models; without it, about the whole family
  href?: string;
}

/** Product family and its models. Families without models have no list to open yet. */
export const families: [name: string, models: string[]][] = [
  ['Vergence Group', ['VGt', 'VGx', 'VGs', 'VGd', 'VGo']],
  ['CS-Series', ['CS7', 'CS7p', 'CS10', 'CS10n', 'CS10p', 'CS118', 'CS119']],
  ['E-Series', ['E12', 'E15', 'E119', 'E219', 'E-Rack']],
  ['S-Series', ['S7', 'S7p', 'S10', 'S10n', 'S10p', 'S118', 'S119']],
  ['IS-Series', ['IS5c', 'IS7', 'IS7c', 'IS7p', 'IS7px', 'IS10', 'IS10n', 'IS10p', 'IS118', 'IS119', 'IS213', 'IS219']],
  ['M-Series', ['M10', 'M12', 'M15', 'M212', 'MG10']],
  ['Point Series', []],
  ['Point Concentric Series', []],
  ['XG Amplifiers', ['XG1', 'XG2', 'XG4', 'XG8']],
  ['I/O Distribution', ['Gateway', 'Bridge', 'USB Milan Bridge', 'MS8.2', 'NDS']],
  ['FletcherMachine', []],
];

/** Also the order when sorted by file type. */
export const types = ['Spec sheets', 'User manuals', 'Brochures', 'Configurations', '3D CAD', 'Rigging', 'EASE data', 'Wiring diagrams', 'Architect specifications', 'Product information booklets', 'Software & firmware'];

// Every file named somewhere in the Figma file; the full list comes from the downloads directory of today's site
export const files: File[] = [
  { title: 'E15 Spec Sheet', text: 'One page spec sheet for the E15.', ext: 'PDF', size: '425 KB', type: 'Spec sheets', family: 'E-Series', models: ['E15'] },
  { title: 'E-Series User Manual', text: 'Product and rigging manual for the E-Series.', ext: 'PDF', size: '10.38 MB', type: 'User manuals', family: 'E-Series' },
  { title: 'E15 pin configuration', text: 'Wiring diagram for the E15.', ext: 'PDF', size: '5.21 MB', type: 'Wiring diagrams', family: 'E-Series', models: ['E15'] },
  { title: 'E-Series Full Line Brochure', text: 'The E-Series full line brochure.', ext: 'PDF', size: '3.65 MB', type: 'Brochures', family: 'E-Series' },
  { title: 'E-Series Configurations Brochure', text: 'Factory recommended configurations for the E-Series.', ext: 'PDF', size: '7.31 MB', type: 'Configurations', family: 'E-Series' },
  { title: 'E-Series 3D CAD', text: '3D CAD drawings for the E-Series.', ext: 'ZIP', size: '4.66 MB', type: '3D CAD', family: 'E-Series' },
  { title: 'E15 PIB Pack', text: 'Product information booklets for the E15.', ext: 'ZIP', size: '1.49 MB', type: 'Product information booklets', family: 'E-Series', models: ['E15'] },
  { title: 'Architect Specifications · E15', text: 'Architect and engineer specifications.', ext: 'DOCX', size: '2.37 MB', type: 'Architect specifications', family: 'E-Series', models: ['E15'] },
  { title: 'E-Rack Brochure', text: 'E-Series amplifier rack.', ext: 'PDF', size: '1.99 MB', type: 'Brochures', family: 'E-Series', models: ['E-Rack'] },
  { title: 'VGt Tech Specs', text: 'Spec sheet for the VGt.', ext: 'PDF', size: '925 KB', type: 'Spec sheets', family: 'Vergence Group', models: ['VGt'] },
  { title: 'VGt Brochure', text: 'The VGt brochure.', ext: 'PDF', size: '5.59 MB', type: 'Brochures', family: 'Vergence Group', models: ['VGt'] },
  { title: 'Architect Specifications · VGt', text: 'Architect and engineer specifications.', ext: 'DOCX', size: '2.37 MB', type: 'Architect specifications', family: 'Vergence Group', models: ['VGt'] },
  { title: 'CS10 User Manual', text: 'User manual for the CS10.', ext: 'PDF', size: '[TBC]', type: 'User manuals', family: 'CS-Series', models: ['CS10'] },
  { title: 'XG Integration Amplifiers Spec Sheet', text: 'Spec sheet for the XG amplifiers.', ext: 'PDF', size: '1.55 MB', type: 'Spec sheets', family: 'XG Amplifiers' },
  { title: 'XG Amplification Chart', text: 'Loudspeakers per XG amplifier.', ext: 'PDF', size: '703 KB', type: 'Configurations', family: 'XG Amplifiers' },
  { title: 'FletcherMachine Brochure 2024', text: 'Immersive processing.', ext: 'PDF', size: '123.93 MB', type: 'Brochures', family: 'FletcherMachine' },
  { title: 'FletcherMachine Remote', text: 'Control software for the engine. Mac and Windows · V2.4.', ext: 'APP', size: '[TBC]', type: 'Software & firmware', family: 'FletcherMachine' },
  { title: 'FletcherMachine Virtual', text: 'Free stand-\u2060alone app to design immersive mixes on headphones. Mac and Windows.', ext: 'APP', size: '[TBC]', type: 'Software & firmware', family: 'FletcherMachine' },
  { title: 'FletcherMachine Plug-\u2060In', text: 'Plug-\u2060in for your DAW.', ext: 'VST / AU', size: '[TBC]', type: 'Software & firmware', family: 'FletcherMachine' },
  { title: 'FletcherMachine Engine Firmware', text: 'Firmware for Traveler and Stage engines.', ext: 'FW', size: '[TBC]', type: 'Software & firmware', family: 'FletcherMachine' },
  { title: 'ADAMSON EASE Data V17', text: 'EASE data for all products.', ext: 'GLL', size: '[TBC]', type: 'EASE data', family: '' },
  { title: 'Full Line Brochure', text: 'An overview of Adamson’s complete product line.', ext: 'PDF', size: '6.20 MB', type: 'Brochures', family: '' },
];
