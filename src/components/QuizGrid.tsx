import React from 'react';
import { motion } from 'framer-motion';
import { quizzes } from '../data/mock';

const diffColor: Record<string, string> = {
  Facile: 'bg-green-50 text-green-700',
  Intermédiaire: 'bg-sky-50 text-sky-700',
  Avancé: 'bg-orange-50 text-orange-700',
};

const QuizGrid: React.FC = () => (
  <div className="grid gap-4 sm:grid-cols-2">
    {quizzes.map((quiz, i) => (
      <motion.article
        key={quiz.id}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.07, duration: 0.5 }}
        whileHover={{ y: -6 }}
        className="group overflow-hidden rounded-2xl border border-teal-50 bg-white shadow-xl shadow-teal-500/5"
      >
        <div className="relative h-36 overflow-hidden sm:h-40">
          <motion.img
            src={quiz.image}
            alt={quiz.titre}
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
          <span className={`absolute left-3 top-3 rounded-lg px-2 py-1 font-body text-[11px] font-semibold ${diffColor[quiz.difficulte]}`}>
            {quiz.difficulte}
          </span>
          <span className="absolute bottom-3 left-3 font-body text-xs font-medium text-white/90">
            {quiz.categorie}
          </span>
        </div>
        <div className="p-4">
          <h4 className="font-display text-base font-bold text-slate-900 transition-colors group-hover:text-teal-700">
            {quiz.titre}
          </h4>
          <div className="mt-3 flex flex-wrap items-center gap-3 font-body text-xs text-slate-500">
            <span>{quiz.questions} questions</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{quiz.participants.toLocaleString('fr-FR')} joueurs</span>
          </div>
          <div className="mt-3">
            <div className="mb-1 flex justify-between font-body text-xs">
              <span className="text-slate-500">Taux de réussite</span>
              <span className="font-semibold text-teal-700">{quiz.score}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${quiz.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-sky-400"
              />
            </div>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-4 w-full rounded-xl bg-teal-50 py-2.5 font-body text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-600 hover:text-white"
          >
            Gérer le quiz
          </motion.button>
        </div>
      </motion.article>
    ))}
  </div>
);

export default QuizGrid;
