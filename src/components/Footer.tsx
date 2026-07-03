import { motion } from 'framer-motion';

const footerLinks = {
  produit: ['Fonctionnalites', 'Tarifs', 'Securite', 'Roadmap'],
  entreprise: ['A propos', 'Carrieres', 'Presse', 'Contact'],
  legal: ['Mentions legales', 'Confidentialite', 'CGU', 'Cookies'],
};

const socials = [
  { name: 'LinkedIn', icon: 'in' },
  { name: 'Twitter', icon: 'X' },
  { name: 'GitHub', icon: 'GH' },
  { name: 'YouTube', icon: 'YT' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-slate-950/80">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#007BFF]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-64 w-64 rounded-full bg-[#7B1FA2]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 lg:pl-72">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]">
                <span className="font-[family-name:var(--font-display)] font-bold text-white">P</span>
              </div>
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">PulseFlow</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Solution SaaS premium pour entreprises exigeantes. Productivite, analytique et integrations API.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.1, backgroundColor: 'rgba(0,123,255,0.2)' }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-slate-300 transition"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {category === 'produit' ? 'Produit' : category === 'entreprise' ? 'Entreprise' : 'Legal'}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: '#40E0D0' }}
                      className="inline-block text-sm text-slate-400 transition"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
        >
          <p className="text-xs text-slate-500">
            © 2026 PulseFlow · Developpe a Lyon · Tous droits reserves
          </p>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-emerald-400"
            />
            <span className="text-xs text-slate-400">Tous les systemes operationnels</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
