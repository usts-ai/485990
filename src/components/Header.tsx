import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { headerMenus } from '../data/mockData';

interface HeaderProps {
  onMenuToggle: () => void;
  sidebarOpen: boolean;
}

export default function Header({ onMenuToggle, sidebarOpen }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {sidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.02 }}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] shadow-lg shadow-[#007BFF]/30">
              <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white">P</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-[family-name:var(--font-display)] text-base font-bold text-white">PulseFlow</p>
              <p className="text-[10px] uppercase tracking-widest text-[#40E0D0]">Lyon · SaaS Premium</p>
            </div>
          </motion.div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {headerMenus.map((menu) => (
            <div
              key={menu.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white">
                {menu.label}
                <svg className="h-3.5 w-3.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openMenu === menu.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-1 w-48 overflow-hidden rounded-xl border border-white/10 bg-slate-900/95 py-2 shadow-2xl backdrop-blur-xl"
                  >
                    {menu.items.map((item, i) => (
                      <motion.a
                        key={item}
                        href="#"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="block px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-[#40E0D0]"
                      >
                        {item}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:border-[#40E0D0]/30 hover:text-white sm:block"
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,123,255,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#007BFF]/25 sm:px-5"
          >
            Essai gratuit
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
