import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSite } from '../site';

const links = [
  ['/', 'Home', true],
  ['/software', 'Software Library', false],
  ['/services', 'IT Services', false],
  ['/about', 'About Us', false],
  ['/contact', 'Contact', false],
];

export default function Layout() {
  const { settings } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = String(settings.whatsappNumber || '').replace(/\D+/g, '');
  const year = new Date().getFullYear();

  const socialLinks = [
    ['Facebook', settings.facebookUrl],
    ['Instagram', settings.instagramUrl],
    ['LinkedIn', settings.linkedinUrl],
    ['YouTube', settings.youtubeUrl],
  ].filter(([, url]) => Boolean(url));

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="site-nav sticky top-0 z-50 py-2.5 md:py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <NavLink
              className="flex items-center font-bold text-lg text-[#eaf2ff] tracking-[-0.5px] whitespace-nowrap no-underline"
              to="/"
              onClick={() => setMenuOpen(false)}
            >
              <span className="brand-mark mr-2 text-base">O</span>
              <span>
                OakTech <span className="text-[#52caff]">Buddy</span>
              </span>
            </NavLink>

            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/15 text-[#c7d5e8] hover:text-white hover:bg-white/5"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <div className="hidden lg:flex items-center gap-2">
              {links.map(([to, label, end]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-[9px] text-[0.94rem] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#5bcaff]'
                        : 'text-[#c7d5e8] hover:text-[#5bcaff] hover:bg-[rgba(62,169,255,0.09)]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <NavLink
                className="btn-oak-primary ml-1 px-3.5 py-1.5 rounded-lg text-sm"
                to="/contact"
              >
                Get a Quote
              </NavLink>
            </div>
          </div>

          {menuOpen ? (
            <div className="lg:hidden pt-3 pb-2 border-t border-white/10 mt-3 flex flex-col gap-1">
              {links.map(([to, label, end]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-[9px] text-[0.95rem] font-semibold transition-colors ${
                      isActive
                        ? 'text-[#5bcaff] bg-[rgba(62,169,255,0.09)]'
                        : 'text-[#c7d5e8] hover:text-[#5bcaff] hover:bg-[rgba(62,169,255,0.09)]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <NavLink
                className="btn-oak-primary mt-2 px-4 py-2 rounded-lg text-sm text-center"
                to="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Get a Quote
              </NavLink>
            </div>
          ) : null}
        </div>
      </nav>

      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>

      <footer className="bg-[#050e1b] border-t border-white/[0.08] pt-12 md:pt-16 pb-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <h4 className="text-xl font-extrabold tracking-[-0.5px] text-[#eaf2ff] mb-3">
                OakTech Buddy
              </h4>
              <p className="text-[#a9b8cd] mb-3">
                {settings.footerText || 'Software Resources & Professional IT Solutions'}
              </p>
              <p className="text-sm text-[#a9b8cd]">
                Created &amp; Powered by <strong className="text-[#eaf2ff]">OakTech-Buddy</strong>
              </p>
            </div>

            <div className="md:col-span-3">
              <h6 className="text-[#f0f6ff] font-bold mb-4">Explore</h6>
              <div className="flex flex-col gap-2">
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/software">
                  Software Library
                </NavLink>
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/services">
                  IT Services
                </NavLink>
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/about">
                  About Us
                </NavLink>
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/contact">
                  Contact Us
                </NavLink>
              </div>
            </div>

            <div className="md:col-span-4">
              <h6 className="text-[#f0f6ff] font-bold mb-4">Connect</h6>
              {settings.businessEmail ? (
                <p className="text-sm text-[#a9b8cd] mb-2">{settings.businessEmail}</p>
              ) : null}
              <div className="flex flex-col gap-2">
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/privacy">
                  Privacy Policy
                </NavLink>
                <NavLink className="w-fit text-[0.94rem] text-[#aebed2] hover:text-[#5acbff]" to="/terms">
                  Terms &amp; Conditions
                </NavLink>
                {socialLinks.length > 0 ? (
                  <div className="flex flex-wrap gap-3 pt-1">
                    {socialLinks.map(([label, url]) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#aebed2] hover:text-[#5acbff]"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] mt-9 pt-5 text-[#8192a9] text-[0.85rem]">
            © {year} OakTech-Buddy. All rights reserved.
          </div>
        </div>
      </footer>

      {whatsapp ? (
        <a
          className="fixed right-5 bottom-5 bg-[#20b968] hover:bg-[#1aa45b] text-[#04170d] px-[18px] py-3 rounded-full font-extrabold z-50 shadow-[0_8px_25px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
          target="_blank"
          rel="noopener noreferrer"
          href={`https://wa.me/${whatsapp}`}
        >
          WhatsApp
        </a>
      ) : null}
    </div>
  );
}
