export type AchievementAccent = 'yellow' | 'green' | 'blue' | 'pink';

export interface AchievementItem {
  id: string;
  accent: AchievementAccent;
  title: string;
  description: string;
  iconClass: string;
}

export const achievements: readonly AchievementItem[] = [
  {
    id: '001',
    accent: 'green',
    title: 'HackTU 7.0 (MLH) — Finalist',
    description:
      'Selected among 120 finalist teams from 6,000+ applications at HackTU 7.0, hosted by Major League Hacking at Thapar Institute of Technology.',
    iconClass: 'ri-code-box-line',
  },
  {
    id: '002',
    accent: 'yellow',
    title: 'Algoblitz 2.0 — 4th Place',
    description:
      'Placed 4th in Algoblitz 2.0, a university-level competitive programming competition.',
    iconClass: 'ri-trophy-line',
  },
  {
    id: '003',
    accent: 'blue',
    title: 'Ignitrix 2.0 — 4th Place',
    description:
      'Placed 4th in the Ignitrix 2.0 Agentic AI Hackathon at KLE Technological University.',
    iconClass: 'ri-cpu-line',
  },
  {
    id: '004',
    accent: 'pink',
    title: 'Mentor — Data Science Club',
    description:
      'Mentor at the Data Science Club, KLE Technological University.',
    iconClass: 'ri-team-line',
  },
];
