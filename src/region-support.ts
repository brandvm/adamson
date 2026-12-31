// Regional support, on Support and on Contact. [TBC]: the client has to send it.
export interface Region { code: string; area: string; manager: string; email: string; phone: string }

export const regions: Region[] = [
  { code: 'AMER', area: 'North and South America', manager: 'Lee', email: 'support.amer@adamson.ai', phone: '+1 905-982-0520' },
  { code: 'EMEA', area: 'Europe, Middle East and Africa', manager: '[TBC]', email: 'support.emea@adamson.ai', phone: '[TBC]' },
  { code: 'APAC', area: 'Asia Pacific', manager: '[TBC]', email: 'support.apac@adamson.ai', phone: '[TBC]' },
];
