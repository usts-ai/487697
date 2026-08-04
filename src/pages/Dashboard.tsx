import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import { PerformanceChart, CategoryChart } from '../components/Charts';
import Leaderboard from '../components/Leaderboard';
import QuizGrid from '../components/QuizGrid';
import ActivityFeed from '../components/ActivityFeed';
import { stats } from '../data/mock';

const Dashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState('apercu');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 280], [1, 0.35]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.08]);

  useEffect(() => {
    const ids = ['apercu', 'stats', 'classement', 'quiz'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.15, 0.4, 0.7] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const onNavigate = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0FDFA] font-body text-slate-900">
      <Header activeSection={activeSection} onNavigate={onNavigate} />

      <section id="apercu" className="relative pt-24 sm:pt-28">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1600&q=80"
              alt="Espace d’apprentissage"
              className="h-[520px] w-full object-cover sm:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-teal-900/75 via-teal-800/55 to-[#F0FDFA]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(135,206,250,0.35),transparent_55%)]" />
          </motion.div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pt-14 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3 py-1.5 font-body text-xs font-semibold tracking-wide text-white backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-300" />
              Tableau de bord administrateur
            </motion.span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              QuizNova
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-4 max-w-lg font-body text-base leading-relaxed text-teal-50/95 sm:text-lg"
            >
              Pilotez vos quiz, suivez les classements en temps réel et analysez chaque
              performance avec une interface conçue pour captiver et convertir.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('quiz')}
                className="rounded-xl bg-yellow-300 px-5 py-3 font-body text-sm font-bold text-slate-900 shadow-lg shadow-yellow-300/30"
              >
                Explorer les quiz
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('stats')}
                className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-body text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                Voir les statistiques
              </motion.button>
            </motion.div>
          </motion.div>

          <div className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {stats.map((s, i) => (
              <StatCard
                key={s.id}
                label={s.label}
                value={s.value}
                suffix={s.suffix}
                delta={s.delta}
                tone={s.tone}
                delay={0.1 + i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 mt-4 flex gap-2 overflow-x-auto pb-1 sm:hidden">
          {(['apercu', 'quiz', 'classement', 'stats'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`shrink-0 rounded-xl px-3.5 py-2 font-body text-xs font-semibold transition-colors ${
                activeSection === id
                  ? 'bg-teal-600 text-white'
                  : 'bg-white text-slate-600 shadow-sm'
              }`}
            >
              {id === 'apercu'
                ? 'Aperçu'
                : id === 'quiz'
                  ? 'Quiz'
                  : id === 'classement'
                    ? 'Classement'
                    : 'Stats'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            className="space-y-8 pb-4"
          >
            <section id="stats" className="scroll-mt-24">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-5"
              >
                <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Analyses & engagement
                </h2>
                <p className="mt-1 font-body text-sm text-slate-500 sm:text-base">
                  Visualisez la dynamique de vos sessions et l’intérêt par thématique.
                </p>
              </motion.div>
              <div className="grid gap-4 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <PerformanceChart />
                </div>
                <div className="lg:col-span-2">
                  <CategoryChart />
                </div>
              </div>
            </section>

            <section id="classement" className="scroll-mt-24">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-5"
              >
                <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  Classements & activité
                </h2>
                <p className="mt-1 font-body text-sm text-slate-500 sm:text-base">
                  Suivez la compétition et le pouls de votre communauté.
                </p>
              </motion.div>
              <div className="grid gap-4 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <Leaderboard />
                </div>
                <div className="lg:col-span-2">
                  <ActivityFeed />
                </div>
              </div>
            </section>

            <section id="quiz" className="scroll-mt-24 pb-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                    Gestion des quiz
                  </h2>
                  <p className="mt-1 font-body text-sm text-slate-500 sm:text-base">
                    Créez, modérez et optimisez vos contenus interactifs.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="self-start rounded-xl bg-gradient-to-r from-teal-600 to-cyan-500 px-4 py-2.5 font-body text-sm font-semibold text-white shadow-lg shadow-teal-500/25 sm:self-auto"
                >
                  Nouveau quiz
                </motion.button>
              </motion.div>
              <QuizGrid />
            </section>
          </motion.div>
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
