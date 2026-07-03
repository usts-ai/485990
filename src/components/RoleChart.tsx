import { motion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { roleDistribution } from '../data/mockData';

export default function RoleChart() {
  const total = roleDistribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
        Repartition des roles
      </h3>
      <p className="mb-4 text-sm text-slate-400">{total} utilisateurs au total</p>
      <div className="relative h-48 sm:h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={roleDistribution}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {roleDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'rgba(15,23,42,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#fff',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">{total}</p>
            <p className="text-xs text-slate-400">comptes</p>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {roleDistribution.map((role, i) => (
          <motion.div
            key={role.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2"
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: role.color }} />
            <span className="text-xs text-slate-300">{role.name}</span>
            <span className="ml-auto text-xs font-semibold text-white">{role.value}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
