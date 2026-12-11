export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  hoverColorClass: string;
  staggered: boolean;
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export const projects: readonly ProjectItem[] = [
  {
    slug: 'specprobe',
    title: 'SpecProbe',
    description:
      'API drift-detection platform that finds where a live API differs from its OpenAPI 2.0/3.0 spec or Markdown docs by generating and running deterministic test scenarios.',
    highlights: [
      'Drift-detection engine and WebSocket-paired CLI agent to test localhost APIs.',
      'Secured with SSRF blocking, CSRF checks, rate limiting, and GitHub OAuth sessions.',
      'Covered by 183 Vitest tests running in CI.',
    ],
    tags: ['TypeScript', 'Next.js', 'Express.js', 'MongoDB', 'WebSockets', 'Vitest'],
    hoverColorClass: 'group-hover:text-neo-red',
    staggered: false,
    image: '/specprobe.png',
    imageAlt: 'SpecProbe — API Drift Detection platform interface',
    liveUrl: 'https://specs-probe.vercel.app',
    githubUrl: 'https://github.com/Sudhanva-Kulkarni/SpecProbe',
  },
  {
    slug: 'savestate',
    title: 'SaveState',
    description:
      'Browser-only React.js and TypeScript app that packages long AI chats and files so users can continue in a new chat without losing context.',
    highlights: [
      'Processes PDF, DOCX, XLSX, CSV, and image files in a Web Worker with a resumable Map-Reduce pipeline across 4 LLM APIs.',
      'Includes secret masking, strict CSP headers, and citation checks.',
      'Covered by 126 Vitest and Playwright tests.',
    ],
    tags: ['TypeScript', 'React.js', 'Vite', 'Tailwind CSS', 'Zustand', 'Playwright'],
    hoverColorClass: 'group-hover:text-neo-purple',
    staggered: true,
    image: '/savestate.png',
    imageAlt: 'SaveState — Browser-only AI context handoff interface',
    liveUrl: 'https://savestate-one.vercel.app',
    githubUrl: 'https://github.com/Sudhanva-Kulkarni/SaveState',
  },
  {
    slug: 'get-it',
    title: 'Get-It',
    description:
      'Responsive React.js and Tailwind CSS frontend of a file and text sharing app powered by unique 6-character access codes.',
    highlights: [
      'Multi-file uploads (up to 10 files) with custom naming and adding files to an existing access code.',
      'In-browser previews for images, PDFs, and text files, plus selective and batch downloads.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'Axios', 'React Router'],
    hoverColorClass: 'group-hover:text-neo-blue',
    staggered: false,
    image: '/getit.png',
    imageAlt: 'Get-It — File and text sharing web application interface',
    liveUrl: 'https://get-it-orpin.vercel.app',
    githubUrl: 'https://github.com/Sudhanva-Kulkarni/Get-It',
  },
];
