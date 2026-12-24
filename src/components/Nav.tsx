import { cn } from '@/lib/utils';
import { Briefcase, HomeIcon, MenuIcon, QuoteIcon, XIcon } from 'lucide-react';
import { useApp } from '@/context/app-provider';
import { Button } from './ui/button';
import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home', icon: HomeIcon },
  { id: 'about', label: 'About', href: '#about', icon: QuoteIcon },
  { id: 'portfolio', label: 'Projects', href: '#portfolio', icon: Briefcase },
];

const Nav = () => {
  const { currentSection, setCurrentSection } = useApp();
  const [navOpen, setNavOpen] = useState(false);

  const handleSelect = (id: string) => {
    setCurrentSection(id);
    setNavOpen(false);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'pointer-events-auto relative flex items-center justify-between md:justify-center rounded-full border border-white/10 px-3 py-1.5 transition-all duration-300',
          currentSection !== 'home'
            ? 'bg-black/75 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
            : 'bg-black/40 backdrop-blur-md'
        )}
      >
        {/* Mobile Brand / Active Label */}
        <span className="md:hidden pl-3 pr-4 text-xs font-mono uppercase tracking-widest text-white/80">
          Victor.dev
        </span>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle navigation menu"
            className="size-9 rounded-full text-white hover:bg-white/10"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            {navOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </Button>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
            const isActive = currentSection === id;
            return (
              <li key={id}>
                <a
                  href={href}
                  onClick={() => handleSelect(id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white text-black shadow-sm'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  )}
                >
                  <Icon className="size-4" />
                  <span>{label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Dropdown */}
        {navOpen && (
          <div className="md:hidden absolute top-14 right-0 w-52 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-2 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ id, label, href, icon: Icon }) => {
                const isActive = currentSection === id;
                return (
                  <li key={id}>
                    <a
                      href={href}
                      onClick={() => handleSelect(id)}
                      className={cn(
                        'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-white text-black'
                          : 'text-white/75 hover:text-white hover:bg-white/10'
                      )}
                    >
                      <Icon className="size-4" />
                      <span>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Nav;
