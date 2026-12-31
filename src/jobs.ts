// Open positions on Careers. The links go to the current careers site: only two roles have a working page there
// (checked December 2026), the others open its homepage.
const site = 'https://careers.adamsonsystems.com/';
export interface Job { title: string; team: string; location: string; type: string; href: string }

export const teams = ['Engineering', 'Operations', 'Finance & HR'];
const job = (title: string, team: string, path = ''): Job => ({ title, team, location: 'Port Perry, ON', type: '[TBC]', href: site + path });
export const jobs: Job[] = [
  job('Electronics Design Engineer', 'Engineering'),
  job('Mechanical Engineer', 'Engineering'),
  job('Production Manager', 'Operations', 'productionmanager/'),
  job('ERP Team Leader', 'Operations', 'erp-teamleader/'),
  job('Accountant', 'Finance & HR'),
  job('HR Assistant', 'Finance & HR'),
];
