import { useEffect, useState } from 'react';
import { useApp } from '@/context/app-provider';
import { cn } from '@/lib/utils';
import { Gamepad2, Trophy, Sparkles } from 'lucide-react';

const SECTIONS = [
  { id: 'home', label: 'Spawn', level: 'LVL 01', xp: 100 },
  { id: 'about', label: 'Stats', level: 'LVL 02', xp: 250 },
  { id: 'portfolio', label: 'Quests', level: 'LVL 03', xp: 500 },
];

export const ScrollSpyHud = () => {
  const { currentSection, setCurrentSection } = useApp();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visited, setVisited] = useState<string[]>(['home']);
  const [achievement, setAchievement] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      // Determine active section
      const offsets = SECTIONS.map((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return { id: sec.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: sec.id, top: Math.abs(rect.top - window.innerHeight * 0.3) };
      });

      const closest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev), offsets[0]);
      if (closest && closest.id !== currentSection) {
        setCurrentSection(closest.id);
      }

      if (closest && !visited.includes(closest.id)) {
        setVisited((prev) => {
          const next = [...prev, closest.id];
          if (next.length === SECTIONS.length) {
            setAchievement('All Sectors Explored! (+500 XP)');
            setTimeout(() => setAchievement(null), 4000);
          }
          return next;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSection, setCurrentSection, visited]);

  const totalXp = visited.reduce((sum, id) => {
    const sec = SECTIONS.find((s) => s.id === id);
    return sum + (sec ? sec.xp : 0);
  }, 0);

  return (
    <>
      {/* Top XP / Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-150 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Gaming ScrollSpy HUD (Desktop) */}
      <aside
        aria-label="ScrollSpy Quest HUD"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
      >
        {/* XP Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono text-white/90 shadow-lg">
          <Gamepad2 className="size-3.5 text-purple-400 animate-pulse" />
          <span>XP {totalXp}</span>
          <span className="text-white/30">|</span>
          <span className="text-blue-400">{scrollProgress}%</span>
        </div>

        {/* Sector Nodes */}
        <div className="flex flex-col gap-2.5 p-2.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10">
          {SECTIONS.map((sec) => {
            const isActive = currentSection === sec.id;
            const isVisited = visited.includes(sec.id);

            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setCurrentSection(sec.id)}
                className="group flex items-center justify-end gap-2.5 text-right"
              >
                <span
                  className={cn(
                    'text-[11px] font-mono tracking-wider uppercase transition-all duration-300',
                    isActive
                      ? 'text-white opacity-100 translate-x-0'
                      : 'text-white/40 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                  )}
                >
                  {sec.level} // {sec.label}
                </span>

                <span
                  className={cn(
                    'relative flex items-center justify-center size-3 rounded-full transition-all duration-300',
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-pink-500 scale-125 shadow-[0_0_12px_rgba(236,72,153,0.8)]'
                      : isVisited
                        ? 'bg-purple-400/60 hover:bg-purple-400'
                        : 'bg-white/20 hover:bg-white/40'
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-pink-500 animate-ping opacity-50" />
                  )}
                </span>
              </a>
            );
          })}
        </div>
      </aside>

      {/* Achievement Toast */}
      {achievement && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-black/85 backdrop-blur-md border border-purple-500/40 shadow-[0_0_25px_rgba(168,85,247,0.35)] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
            <Trophy className="size-4" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-purple-400 flex items-center gap-1">
              <Sparkles className="size-3" /> Achievement Unlocked
            </p>
            <p className="text-sm font-medium text-white">{achievement}</p>
          </div>
        </div>
      )}
    </>
  );
};
