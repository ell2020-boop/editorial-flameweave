import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface LanguageSwitcherProps {
  variant?: 'header' | 'drawer';
  onSelect?: () => void;
}

/**
 * Compact 6-language switcher (EN · ES · FR · AR · ZH · PT).
 * Uses a single-line dropdown in the header utility area and a clean grid inside the mobile drawer.
 */
export function LanguageSwitcher({ variant = 'header', onSelect }: LanguageSwitcherProps) {
  const { locale, option, t, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== 'header') return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, variant]);

  if (variant === 'drawer') {
    return (
      <div className="mt-5 border-t border-[#3E3E4C] pt-5">
        <p className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F5F2EC]">
          <Globe className="h-3.5 w-3.5 text-[#FFDC85]" aria-hidden="true" />
          <span>{t.nav.languageLabel}</span>
        </p>
        <div className="grid grid-cols-3 gap-2">
          {LANGUAGE_OPTIONS.map((item) => {
            const active = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setLocale(item.code);
                  onSelect?.();
                }}
                className={`min-h-[42px] border px-2.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#FFC973] bg-[#14110A] text-[#FFF0C2]'
                    : 'border-[#3E3E4C] bg-[#08080B] text-[#FFFFFF] hover:border-[#FFC973]/70'
                }`}
              >
                {item.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${option.nativeName}`}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#3E3E4C] bg-[#0A0A0D]/90 px-3 text-[12px] font-semibold tracking-[0.06em] text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors hover:border-[#FFC973] hover:text-[#FFF0C2] cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-[#FFDC85]" aria-hidden="true" />
        <span>{option.short}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#F5F2EC] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-44 border border-[#3E3E4C] bg-[#09090C]/98 py-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]"
        >
          {LANGUAGE_OPTIONS.map((item) => {
            const active = item.code === locale;
            return (
              <li key={item.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLocale(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#16120B] text-[#FFF0C2]'
                      : 'text-[#FFFFFF] hover:bg-[#121216] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-medium text-[#FFDC85]">
                      {item.short}
                    </span>
                    <span>{item.nativeName}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 text-[#FFDC85]" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
