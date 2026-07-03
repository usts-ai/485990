import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import ActivityFeed from '../components/ActivityFeed';
import Footer from '../components/Footer';
import Header from '../components/Header';
import IntegrationsGrid from '../components/IntegrationsGrid';
import KpiCard from '../components/KpiCard';
import PerformanceChart from '../components/PerformanceChart';
import RoleChart from '../components/RoleChart';
import Sidebar from '../components/Sidebar';
import UsersTable from '../components/UsersTable';
import { kpiData } from '../data/mockData';

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const sections = ['overview', 'analytics', 'users', 'integrations', 'billing'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#007BFF]/8 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[400px] w-[400px] rounded-full bg-[#7B1FA2]/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[600px] rounded-full bg-[#40E0D0]/5 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="relative pt-16 sm:pt-[72px] lg:pl-64">
        <section id="overview" ref={heroRef} className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="mx-auto max-w-[1400px]">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-4 py-1.5 text-xs font-medium text-[#40E0D0]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#40E0D0]" />
                    Tableau de bord en temps reel
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
                >
                  Pilotez votre{' '}
                  <span className="bg-gradient-to-r from-[#00C9FF] via-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
                    productivite
                  </span>{' '}
                  a grande echelle
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-5 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg"
                >
                  Solution SaaS premium developpee a Lyon. Gestion des utilisateurs, analytique avancee et integrations API pour les entreprises les plus exigeantes.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="mt-8 flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,201,255,0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-6 py-3 text-sm font-bold text-slate-900 shadow-lg"
                  >
                    Explorer le dashboard
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    Voir la documentation
                  </motion.button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-10 flex items-center gap-6"
                >
                  <div className="flex -space-x-3">
                    {[
                      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face',
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face',
                      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face',
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt=""
                        className="h-10 w-10 rounded-full border-2 border-slate-950 object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">+280 entreprises</p>
                    <p className="text-xs text-slate-400">nous font confiance</p>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#007BFF]/20 to-[#7B1FA2]/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop"
                    alt="Tableau de bord analytique"
                    className="h-56 w-full object-cover sm:h-72 lg:h-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-400">Revenus ce mois</p>
                        <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">48 320 €</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">+8,7%</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-[1400px] grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:mt-16">
            {kpiData.map((kpi, i) => (
              <KpiCard key={kpi.id} {...kpi} index={i} />
            ))}
          </div>
        </section>

        <section id="analytics" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto mb-8 max-w-[1400px]"
          >
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
              Analytique avancee
            </h2>
            <p className="mt-2 text-slate-400">Visualisation des donnees en temps reel</p>
          </motion.div>
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>
            <RoleChart />
          </div>
        </section>

        <section id="users" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-[1400px]">
            <UsersTable />
          </div>
        </section>

        <section id="integrations" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <IntegrationsGrid />
            </div>
            <div className="lg:col-span-2">
              <ActivityFeed />
            </div>
          </div>
        </section>

        <section id="billing" className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#007BFF]/10 via-[#7B1FA2]/10 to-[#40E0D0]/10 p-6 sm:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  Gestion des abonnements
                </h2>
                <p className="mt-3 text-slate-400">
                  Suivez vos paiements Stripe, analysez les performances et gerez les plans de vos clients en toute simplicite.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    { label: 'MRR', value: '48,3K€' },
                    { label: 'Clients', value: '284' },
                    { label: 'Churn', value: '1,2%' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                    >
                      <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">{stat.value}</p>
                      <p className="text-xs text-slate-400">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="overflow-hidden rounded-xl border border-white/10"
              >
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
                  alt="Analyse des performances financieres"
                  className="h-48 w-full object-cover sm:h-56"
                />
              </motion.div>
            </div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
