import { footerSitemapLinks } from '@/data/navigation';
import { profile } from '@/data/profile';

/**
 * Site footer with sitemap links, social links, copyright notice, and BRUTAL watermark.
 */
export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4 border-t-8 border-neo-green font-mono relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-black mb-6">{profile.brandName}.</h2>
          <p className="text-gray-300 max-w-sm">{profile.footerTagline}</p>
        </div>

        <div>
          <h3 className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2">
            SITEMAP
          </h3>
          <ul className="space-y-2 text-gray-300">
            {footerSitemapLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-white hover:underline decoration-neo-pink decoration-2 cursor-hover focus-visible:outline-2 focus-visible:outline-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2">
            SOCIALS
          </h3>
          <div className="flex gap-4">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sudhanva Kulkarni on GitHub"
              className="text-2xl hover:text-neo-yellow transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-white"
            >
              <i className="ri-github-fill" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sudhanva Kulkarni on LinkedIn"
              className="text-2xl hover:text-neo-blue transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-white"
            >
              <i className="ri-linkedin-fill" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Sudhanva Kulkarni"
              className="text-2xl hover:text-neo-green transition-colors cursor-hover focus-visible:outline-2 focus-visible:outline-white"
            >
              <i className="ri-mail-fill" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-16 pt-8 border-t border-gray-800 text-gray-400 text-sm relative z-10">
        <p>
          © {profile.copyrightYear} {profile.name} {'// SYSTEM_END'}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full text-[20vw] font-black text-white opacity-[0.03] leading-none select-none pointer-events-none text-center"
      >
        BRUTAL
      </div>
    </footer>
  );
}
