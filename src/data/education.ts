export interface EducationEntry {
  title: string;
  period: string;
  institution: string;
  dotColorClass: string;
  accentUnderlineClass: string;
  bullets: readonly string[];
}

export const educationEntries: readonly EducationEntry[] = [
  {
    title: 'B.E. in Computer Science and Engineering',
    period: 'Aug 2024 – Jun 2028',
    institution: 'KLE Technological University, Hubballi, Karnataka',
    dotColorClass: 'bg-neo-yellow',
    accentUnderlineClass: 'decoration-neo-yellow',
    bullets: [
      'CGPA: 8.49',
      'Building tested, deployed web applications with TypeScript, React.js, Next.js, and Node.js.',
      'HackTU 7.0 (MLH) finalist, competitive programmer, and Mentor at the Data Science Club.',
    ],
  },
  {
    title: 'XII – KSEAB',
    period: '2024',
    institution: 'Prism PU Science College, Dharwad',
    dotColorClass: 'bg-neo-blue',
    accentUnderlineClass: 'decoration-neo-blue',
    bullets: ['Percentage: 94.3%'],
  },
];
