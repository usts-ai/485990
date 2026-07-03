import { motion } from 'framer-motion';
import { activities } from '../data/mockData';

const typeIcons: Record<string, string> = {
  user: '👤',
  payment: '💰',
  api: '🔗',
  report: '📈',
  role: '🛡️',
};

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
        Activite recente
      </h3>
      <p className="mb-5 text-sm text-slate-400">Flux en temps reel de votre plateforme</p>
      <div className="space-y-1">
        {activities.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.03)' }}
            className="flex items-start gap-3 rounded-xl p-3 transition-colors"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm">
              {typeIcons[activity.type]}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200">{activity.text}</p>
              <p className="mt-0.5 text-xs text-slate-500">{activity.time}</p>
            </div>
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#40E0D0]"
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
