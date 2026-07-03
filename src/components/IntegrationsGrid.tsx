import { motion } from 'framer-motion';
import { integrations } from '../data/mockData';

export default function IntegrationsGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
        Integrations API
      </h3>
      <p className="mb-6 text-sm text-slate-400">Connectez vos services tiers en un clic</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {integrations.map((integration, i) => (
          <motion.div
            key={integration.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5 transition-shadow hover:shadow-lg"
          >
            <div
              className="absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-10 blur-xl transition-opacity group-hover:opacity-30"
              style={{ background: integration.color }}
            />
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl">
                  {integration.icon}
                </span>
                <div>
                  <p className="font-semibold text-white">{integration.name}</p>
                  <p className="text-xs text-slate-400">{integration.description}</p>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  integration.status === 'Connecte'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                {integration.status}
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-4 w-full rounded-lg border border-white/10 py-2 text-sm font-medium text-slate-300 transition hover:border-[#40E0D0]/50 hover:text-[#40E0D0]"
            >
              {integration.status === 'Connecte' ? 'Configurer' : 'Connecter'}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
