// The team on Company. `photo`: file name in media/team/ (no portraits yet: the initials show instead).
export interface Person { name: string; role: string; photo?: string }
export const team: Person[] = [
  { name: 'Brock Adamson', role: 'Founder' },
  { name: 'Brian Fraser', role: 'Head of Engineering' },
  { name: 'Jochen Sommer', role: 'Director of Operations, EMEA' },
  { name: 'Lee Stevens', role: 'Director of Sales, APAC' },
  { name: 'Sylvain Thévenard', role: 'Software Manager' },
  { name: 'Adam Duabe', role: 'Applications Support, AMER' },
  { name: 'Aaron Boothe', role: 'Applications Engineer, UK' },
  { name: 'Vince Borrelli', role: 'Business Development Manager, UK' },
];
