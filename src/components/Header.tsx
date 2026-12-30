import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../utils/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  scrolled: boolean;
  onNavigate: (sectionId: string) => void;
}

export function Header({ scrolled, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.work, target: 'work' },
    { label: t.nav.capabilities, target: 'services' },
    { label: t.nav.packages, target: 'packages' },
    { label: t.nav.about, target: 'about' },
    { label: t.nav.faq, target: 'faq' },
  ];

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#3E3E4C] bg-[#000000]/96'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-6 md:h-[78px] md:px-12 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="whitespace-nowrap shrink-0 text-[16px] font-semibold tracking-[-0.015em] text-[#FFFFFF] transition-colors hover:text-[#FFDC85]"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[14px] font-semibold text-[#FFFFFF]"
        >
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFDC85]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left rtl:origin-right scale-x-0 bg-[#FFDC85] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Utility language switcher + 1 primary magnetic action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden md:block">
            <LanguageSwitcher variant="header" />
          </div>

          <MagneticButton strength={0.2} className="hidden sm:inline-flex">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFFFFF] px-5 text-[13px] font-semibold tracking-[0.01em] text-[#000000] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FFDC85] cursor-pointer"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#525264] bg-[#08080B] text-[#FFFFFF] transition-colors hover:border-[#FFDC85] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean mobile navigation drawer with 6-language grid */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#525264] bg-[#000000] px-6 pb-8 pt-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#3E3E4C]/80">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="flex items-center justify-between py-4 text-[17px] font-semibold text-[#FFFFFF] transition-colors hover:text-[#FFDC85]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFDC85]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <LanguageSwitcher variant="drawer" onSelect={() => setMobileOpen(false)} />

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3.5 text-[15px] font-semibold text-[#000000] transition-colors hover:bg-[#FFDC85] cursor-pointer"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
