export interface ProfileStat {
  label: string;
  value: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
}

export interface ProfileData {
  name: string;
  brandName: string;
  initials: string;
  roleTitle: string;
  headlineTop: string;
  headlineBottom: string;
  statusText: string;
  heroTagline: string;
  heroStack: readonly string[];
  summary: string;
  aboutHighlights: readonly string[];
  locationBadge: string;
  locationFull: string;
  availabilityBadge: string;
  contactBlurb: string;
  email: string;
  phone: string;
  resumeUrl: string;
  resumeDownloadName: string;
  githubUrl: string;
  linkedinUrl: string;
  siteUrl: string;
  googleSiteVerification: string;
  footerTagline: string;
  copyrightYear: number;
  stats: readonly ProfileStat[];
}

export const profile: ProfileData = {
  name: 'Sudhanva Kulkarni',
  brandName: 'Sudhanva',
  initials: 'SK',
  roleTitle: 'Full Stack Developer',
  headlineTop: 'FULL STACK',
  headlineBottom: 'DEVELOPER',
  statusText: 'SYSTEM STATUS: ONLINE',
  heroTagline: 'I build digital products that refuse to be boring.',
  heroStack: ['TypeScript', 'React.js', 'Next.js', 'Node.js'],
  summary:
    'Computer Science undergraduate and competitive programmer who ships tested, deployed web applications using TypeScript, React.js and Node.js. HackTU 7.0 (MLH) finalist with an 8.49 CGPA, seeking a software engineering internship to build secure, reliable products.',
  aboutHighlights: [
    'Ships tested, deployed web apps with TypeScript, React.js, Next.js, and Node.js.',
    'Focused on security & verification: SSRF/CSRF protection, strict CSP, Vitest & Playwright.',
    'B.E. in CSE @ KLE Technological University, Hubballi (CGPA: 8.49).',
  ],
  locationBadge: 'LOCATION: HUBBALLI, IN',
  locationFull: 'Hubballi, Karnataka, India',
  availabilityBadge: 'STATUS: AVAILABLE',
  contactBlurb:
    'Seeking a software engineering internship to build secure, reliable products. Open to freelance projects and full-stack collaborations.',
  email: 'sudhanvakulkarni1305@gmail.com',
  phone: '+91 7899450140',
  resumeUrl: '/Sudhanva_Kulkarni_Resume.pdf',
  resumeDownloadName: 'Sudhanva_Kulkarni_Resume.pdf',
  githubUrl: 'https://github.com/Sudhanva-Kulkarni',
  linkedinUrl: 'https://www.linkedin.com/in/sudhanvakulkarni13',
  siteUrl: 'https://sudhanva-portfolio-one.vercel.app',
  googleSiteVerification: 'qQwYIrY-bXiRDp7EEpADVrz6MAyJph-IqX5ptpUA40g',
  footerTagline:
    'Building tested, secure, and high-craft web applications. Open for software engineering internships and always curious.',
  copyrightYear: 2026,
  stats: [
    { label: 'CGPA', value: 8.49, decimals: 2 },
    { label: 'CI TESTS WRITTEN', value: 309, decimals: 0, suffix: '+' },
    { label: 'HACKTU 7.0 FINALIST', value: 120, decimals: 0, prefix: 'TOP ', suffix: ' / 6K+' },
  ],
};
