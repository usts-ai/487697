import React from 'react';
import { motion } from 'framer-motion';
import { leaderboard } from '../data/mock';

const badgeStyle: Record<string, string> = {
  Or: 'bg-yellow-100 text-yellow-800',
  Argent: 'bg-slate-100 text-slate-700',
  Bronze: 'bg-orange-100 text-orange-800',
  Élite: 'bg-teal-50 text-teal-700',
};

const Leaderboard: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="rounded-2xl border border-teal-50 bg-white p-4 shadow-xl shadow-teal-500/5 sm:p-6"
  >
    <div className="mb-5 flex items-end justify-between gap-3">
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">
          Classement en direct
        </h3>
        <p className="font-body text-sm text-slate-500">
          Top joueurs — mise à jour temps réel
        </p>
      </div>
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
      </span>
    </div>

    <ul className="space-y-2.5">
      {leaderboard.map((player, i) => (
        <motion.li
          key={player.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ x: 4, backgroundColor: 'rgba(240,253,250,0.9)' }}
          className="flex items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition-colors sm:gap-4 sm:px-3"
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
              i === 0
                ? 'bg-yellow-300 text-yellow-900'
                : i === 1
                  ? 'bg-slate-200 text-slate-700'
                  : i === 2
                    ? 'bg-orange-200 text-orange-900'
                    : 'bg-teal-50 text-teal-700'
            }`}
          >
            {i + 1}
          </span>
          <img
            src={player.avatar}
            alt={player.nom}
            className="h-10 w-10 shrink-0 rounded-xl object-cover ring-2 ring-white shadow-md"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-body text-sm font-semibold text-slate-900">
              {player.nom}
            </p>
            <p className="font-body text-xs text-slate-500">
              {player.quiz} quiz complétés
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="font-display text-sm font-bold text-teal-700">
              {player.points.toLocaleString('fr-FR')} pts
            </span>
            <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${badgeStyle[player.badge]}`}>
              {player.badge}
            </span>
          </div>
        </motion.li>
      ))}
    </ul>
  </motion.div>
);

export default Leaderboard;
