// The events on Training & Education. In WordPress, make each event a post with a kind, a place and a date.
import { url } from './site';
/** The filters: the label on the button and the kind it shows. */
export const eventKinds: [label: string, kind: string][] = [['Training', 'Training'], ['Webinars', 'Webinar'], ['Trade shows', 'Trade show'], ['Demos', 'Demo']];
export interface AdEvent {
  kind: string; title: string; text: string; place: string;
  date?: string; detail?: string; // detail: the year or how long it takes
  button: string; href: string;
}
export const events: AdEvent[] = [
  { kind: 'Training', title: 'Applied Certification', text: 'The framework to design, deploy and control an Adamson system.', place: 'Port Perry HQ', date: 'On request', detail: '2 days', button: 'Register', href: '#' },
  { kind: 'Training', title: 'Advanced Certification', text: 'Electro-acoustic concepts, Blueprint AV™ techniques and system optimization.', place: 'Port Perry HQ', date: 'On request', detail: '2 days', button: 'Register', href: '#' },
  { kind: 'Webinar', title: 'Education Series', text: 'ArrayIntelligence training series and webinars.', place: 'Online', button: 'Watch', href: url('videos') },
  { kind: 'Trade show', title: 'Integrated Systems Europe', text: 'The world’s largest AV systems integration show.', place: 'RAI Amsterdam, NL', date: '6–9 Feb', detail: '2018', button: 'Details', href: 'https://www.iseurope.org' },
  { kind: 'Demo', title: 'CITT Expo-\u2060Scène', text: 'Live demonstrations in room 512cd and booth #340 with CETEC Group Canada.', place: 'Palais des congrès, Montreal', date: '28–29 Mar', detail: '2018', button: 'Details', href: '#' },
  { kind: 'Demo', title: 'E-\u2060Series & S-\u2060Series listening demo', text: 'Hosted with Stage Craft International, Adamson’s distributor in the Philippines.', place: 'Mandaluyong City, PH', date: '12 Jan', detail: '2018', button: 'Details', href: '#' },
];
