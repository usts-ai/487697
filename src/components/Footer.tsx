import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Discord', href: '#' },
  { label: 'YouTube', href: '#' },
];

const colonnes = [
  {
    titre: 'Produit',
    liens: ['Fonctionnalités', 'Tarifs', 'Mises à jour', 'Intégrations'],
  },
  {
    titre: 'Ressources',
    liens: ['Centre d’aide', 'Guides', 'API', 'Communauté'],
  },
  {
    titre: 'Entreprise',
    liens: ['À propos', 'Carrières', 'Presse', 'Contact'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-teal-100 bg-gradient-to-b from-white to-teal-50/60">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sky-400 font-display text-lg font-extrabold text-white shadow-lg shadow-teal-500/25">
                Q
              </span>
              <span className="font-display text-xl font-bold text-slate-900">
                Quiz<span className="text-teal-600">Nova</span>
              </span>
            </motion.div>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-slate-600">
              La plateforme de quiz nouvelle génération : création fluide, classements en
              temps réel et analyses de performance pour transformer chaque session en défi
              captivant.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-xl border border-teal-100 bg-white px-3.5 py-2 font-body text-xs font-semibold text-teal-700 shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {colonnes.map((col, i) => (
            <motion.div
              key={col.titre}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * (i + 1) }}
            >
              <h4 className="font-display text-sm font-bold tracking-wide text-slate-900">
                {col.titre}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.liens.map((lien) => (
                  <li key={lien}>
                    <a
                      href="#apercu"
                      className="group inline-flex items-center gap-1 font-body text-sm text-slate-600 transition-colors hover:text-teal-700"
                    >
                      <span className="relative">
                        {lien}
                        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-teal-500 transition-all duration-300 group-hover:w-full" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-teal-100/80 pt-8 sm:flex-row sm:items-center">
          <p className="font-body text-xs text-slate-500">
            © 2026 QuizNova. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-4">
            {['Mentions légales', 'Confidentialité', 'Cookies', 'CGU'].map((item) => (
              <a
                key={item}
                href="#apercu"
                className="font-body text-xs text-slate-500 transition-colors hover:text-teal-700"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
