import React from 'react';
import { motion } from 'framer-motion';
import { activites } from '../data/mock';

const typeDot: Record<string, string> = {
  create: 'bg-teal-500',
  rank: 'bg-yellow-400',
  users: 'bg-sky-400',
  stats: 'bg-green-500',
};

const ActivityFeed: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="rounded-2xl border border-teal-50 bg-white p-4 shadow-xl shadow-teal-500/5 sm:p-6"
  >
    <h3 className="font-display text-lg font-bold text-slate-900">
      Activité récente
    </h3>
    <p className="mb-5 font-body text-sm text-slate-500">
      Fil d’événements de la plateforme
    </p>
    <ul className="space-y-4">
      {activites.map((a, i) => (
        <motion.li
          key={a.id}
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="flex gap-3"
        >
          <div className="relative mt-1.5 flex flex-col items-center">
            <span className={`h-2.5 w-2.5 rounded-full ${typeDot[a.type]}`} />
            {i < activites.length - 1 && (
              <span className="mt-1 w-px flex-1 bg-gradient-to-b from-teal-200 to-transparent" />
            )}
          </div>
          <div className="pb-2">
            <p className="font-body text-sm font-medium text-slate-800">
              {a.texte}
            </p>
            <p className="mt-0.5 font-body text-xs text-slate-400">
              {a.temps}
            </p>
          </div>
        </motion.li>
      ))}
    </ul>
  </motion.div>
);

export default ActivityFeed;
