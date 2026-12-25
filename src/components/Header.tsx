import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../utils/portfolio';

interface HeaderProps {
  scrolled: boolean;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Story', target: 'manifesto' },
  { label: 'Work', target: 'work' },
  { label: 'Capabilities', target: 'services' },
  { label: 'About', target: 'about' },
  { label: 'FAQ', target: 'faq' },
];

export function Header({ scrolled, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#363642] bg-[#000000]/96'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[76px] md:px-12">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="whitespace-nowrap shrink-0 text-[15px] font-semibold tracking-[-0.015em] text-[#FFFFFF] transition-colors hover:text-[#FFC46B]"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#DDD6C8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFFFFF]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#F2B263] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu button strictly on < md) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F1] px-5 py-2.5 text-[12px] font-semibold tracking-[0.01em] text-[#000000] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F2B263] cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#363642] bg-[#060607] text-[#FFFFFF] transition-colors hover:border-[#F2B263] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Clean mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#363642] bg-[#000000] px-6 pb-8 pt-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#363642]/80">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="flex items-center justify-between py-4 text-[16px] font-medium text-[#FFFFFF] transition-colors hover:text-[#FFC46B]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#DDD6C8]" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF7F1] px-6 py-3.5 text-[14px] font-semibold text-[#000000] transition-colors hover:bg-[#FFD996] cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  );
}
