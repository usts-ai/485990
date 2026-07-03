import { motion } from 'framer-motion';
import { navItems } from '../data/mockData';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeSection, onSectionChange, isOpen, onClose }: SidebarProps) {
  const handleClick = (id: string) => {
    onSectionChange(id);
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const sidebarContent = (
    <div className="flex h-full flex-col p-4 sm:p-5">
      <div className="mb-8 hidden lg:block">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Navigation</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => handleClick(item.id)}
            whileHover={{ x: 4 }}
            className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
              activeSection === item.id
                ? 'bg-gradient-to-r from-[#007BFF]/20 to-[#7B1FA2]/20 text-white'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-[#00C9FF] to-[#92FE9D]"
              />
            )}
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-xs">
              {item.label.charAt(0)}
            </span>
            {item.label}
          </motion.button>
        ))}
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-auto overflow-hidden rounded-xl border border-white/10"
      >
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop"
          alt="Bureau moderne a Lyon"
          className="h-24 w-full object-cover"
        />
        <div className="bg-white/5 p-3">
          <p className="text-xs font-semibold text-white">Developpe a Lyon</p>
          <p className="text-[10px] text-slate-400">Solution entreprise premium</p>
        </div>
      </motion.div>
    </div>
  );

  return (
    <>
      <aside className="fixed left-0 top-[72px] z-40 hidden h-[calc(100vh-72px)] w-64 border-r border-white/10 bg-slate-950/60 backdrop-blur-xl lg:block">
        {sidebarContent}
      </aside>

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-0 top-[64px] z-40 h-[calc(100vh-64px)] w-72 border-r border-white/10 bg-slate-950/95 backdrop-blur-xl lg:hidden"
      >
        {sidebarContent}
      </motion.aside>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 top-[64px] z-30 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
}
