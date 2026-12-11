export interface NavLink {
  href: string;
  label: string;
}

export const desktopNavLinks: readonly NavLink[] = [
  { href: '#about', label: '/ABOUT' },
  { href: '#skills', label: '/SKILLS' },
  { href: '#education', label: '/EDUCATION' },
  { href: '#projects', label: '/WORK' },
];

export const mobileNavLinks: readonly NavLink[] = [
  ...desktopNavLinks,
  { href: '#achievements', label: '/ACHIEVEMENTS' },
  { href: '#contact', label: 'HIRE ME' },
];

export const footerSitemapLinks: readonly NavLink[] = [
  { href: '#top', label: 'Home' },
  { href: '#projects', label: 'Works' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export const marqueeText =
  '/// OPEN FOR INTERNSHIPS /// FULL STACK DEVELOPMENT /// TYPESCRIPT /// REACT.JS /// NEXT.JS /// NODE.JS /// MONGODB /// SQL ///';
