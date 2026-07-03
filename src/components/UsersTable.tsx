import { motion } from 'framer-motion';
import { users } from '../data/mockData';

const statusColors: Record<string, string> = {
  Actif: 'bg-emerald-500/20 text-emerald-400',
  Inactif: 'bg-red-500/20 text-red-400',
  'En attente': 'bg-amber-500/20 text-amber-400',
};

const roleColors: Record<string, string> = {
  Administrateur: 'text-[#7B1FA2]',
  Manager: 'text-[#007BFF]',
  Collaborateur: 'text-[#40E0D0]',
  Invite: 'text-slate-400',
};

export default function UsersTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
    >
      <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl">
            Gestion des utilisateurs
          </h3>
          <p className="text-sm text-slate-400">Creation, modification et droits d acces</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#007BFF]/25"
        >
          + Nouvel utilisateur
        </motion.button>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5 text-left text-xs uppercase tracking-wider text-slate-500">
              <th className="px-6 py-4">Utilisateur</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                className="border-b border-white/5 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
                    />
                    <div>
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-slate-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-sm font-medium ${roleColors[user.role] || 'text-slate-300'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColors[user.status]}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/10 hover:text-white">
                      Modifier
                    </button>
                    <button className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-red-500/20 hover:text-red-400">
                      Supprimer
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-4 md:hidden">
        {users.map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-white/10"
              />
              <div className="flex-1">
                <p className="font-medium text-white">{user.name}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[user.status]}`}>
                {user.status}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className={`text-sm font-medium ${roleColors[user.role]}`}>{user.role}</span>
              <div className="flex gap-2">
                <button className="text-xs text-[#007BFF]">Modifier</button>
                <button className="text-xs text-red-400">Supprimer</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
