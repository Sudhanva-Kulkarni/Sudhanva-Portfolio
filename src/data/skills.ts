export type SkillAccent = 'yellow' | 'blue' | 'green' | 'pink' | 'purple' | 'orange';

export interface SkillItem {
  label: string;
  name: string;
  hoverClass: string;
}

export interface SkillGroup {
  code: string;
  category: string;
  accent: SkillAccent;
  desktopColsClass: string;
  items: readonly SkillItem[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    code: '01',
    category: 'Languages',
    accent: 'yellow',
    desktopColsClass: 'lg:grid-cols-7',
    items: [
      { label: 'LANG', name: 'JavaScript', hoverClass: 'hover:bg-neo-yellow' },
      { label: 'LANG', name: 'TypeScript', hoverClass: 'hover:bg-neo-blue' },
      { label: 'LANG', name: 'C++', hoverClass: 'hover:bg-neo-purple' },
      { label: 'LANG', name: 'C', hoverClass: 'hover:bg-neo-orange' },
      { label: 'LANG', name: 'Java', hoverClass: 'hover:bg-neo-orange' },
      { label: 'CORE', name: 'HTML', hoverClass: 'hover:bg-neo-orange' },
      { label: 'CORE', name: 'CSS', hoverClass: 'hover:bg-neo-blue' },
    ],
  },
  {
    code: '02',
    category: 'Frameworks & Libraries',
    accent: 'green',
    desktopColsClass: 'lg:grid-cols-7',
    items: [
      { label: 'UI', name: 'React.js', hoverClass: 'hover:bg-white' },
      { label: 'FRAMEWORK', name: 'Next.js', hoverClass: 'hover:bg-neo-green' },
      { label: 'RUNTIME', name: 'Node.js', hoverClass: 'hover:bg-neo-green' },
      { label: 'BACKEND', name: 'Express.js', hoverClass: 'hover:bg-white' },
      { label: 'STYLING', name: 'Tailwind CSS', hoverClass: 'hover:bg-neo-blue' },
      { label: 'STATE', name: 'Zustand', hoverClass: 'hover:bg-neo-pink' },
      { label: 'SCHEMA', name: 'Zod', hoverClass: 'hover:bg-neo-purple' },
    ],
  },
  {
    code: '03',
    category: 'Databases & APIs',
    accent: 'blue',
    desktopColsClass: 'lg:grid-cols-6',
    items: [
      { label: 'DATABASE', name: 'MongoDB', hoverClass: 'hover:bg-neo-green' },
      { label: 'DATABASE', name: 'SQL', hoverClass: 'hover:bg-neo-blue' },
      { label: 'API', name: 'REST APIs', hoverClass: 'hover:bg-neo-pink' },
      { label: 'REALTIME', name: 'WebSockets', hoverClass: 'hover:bg-neo-yellow' },
      { label: 'AUTH', name: 'OAuth 2.0', hoverClass: 'hover:bg-neo-orange' },
      { label: 'AUTH', name: 'JWT', hoverClass: 'hover:bg-white' },
    ],
  },
  {
    code: '04',
    category: 'Testing & Tools',
    accent: 'pink',
    desktopColsClass: 'lg:grid-cols-6',
    items: [
      { label: 'UNIT TEST', name: 'Vitest', hoverClass: 'hover:bg-neo-green' },
      { label: 'E2E TEST', name: 'Playwright', hoverClass: 'hover:bg-neo-pink' },
      { label: 'UI TEST', name: 'React Testing Library', hoverClass: 'hover:bg-neo-red' },
      { label: 'VCS', name: 'Git', hoverClass: 'hover:bg-white' },
      { label: 'PLATFORM', name: 'GitHub', hoverClass: 'hover:bg-neo-blue' },
      { label: 'CI/CD', name: 'GitHub Actions', hoverClass: 'hover:bg-neo-yellow' },
    ],
  },
  {
    code: '05',
    category: 'Concepts',
    accent: 'purple',
    desktopColsClass: 'lg:grid-cols-6',
    items: [
      { label: 'CORE CS', name: 'Data Structures & Algorithms', hoverClass: 'hover:bg-neo-purple' },
      { label: 'SECURITY', name: 'SSRF Protection', hoverClass: 'hover:bg-neo-red' },
      { label: 'SECURITY', name: 'CSRF Protection', hoverClass: 'hover:bg-neo-orange' },
      { label: 'SECURITY', name: 'Rate Limiting', hoverClass: 'hover:bg-neo-yellow' },
      { label: 'SECURITY', name: 'Content Security Policy (CSP)', hoverClass: 'hover:bg-neo-green' },
      { label: 'BROWSER', name: 'Web Workers', hoverClass: 'hover:bg-neo-blue' },
    ],
  },
];

export const totalSkillCount = skillGroups.reduce(
  (sum, group) => sum + group.items.length,
  0
);
