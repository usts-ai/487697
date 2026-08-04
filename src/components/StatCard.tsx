import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  suffix: string;
  delta: string;
  tone: 'teal' | 'sky' | 'gold' | 'mint';
  delay?: number;
}

const toneMap = {
  teal: {
    bg: 'from-teal-500/15 via-white to-white',
    bar: 'bg-teal-500',
    chip: 'bg-teal-50 text-teal-700',
    glow: 'shadow-teal-500/10',
  },
  sky: {
    bg: 'from-sky-400/20 via-white to-white',
    bar: 'bg-sky-400',
    chip: 'bg-sky-50 text-sky-700',
    glow: 'shadow-sky-400/10',
  },
  gold: {
    bg: 'from-yellow-300/25 via-white to-white',
    bar: 'bg-yellow-400',
    chip: 'bg-yellow-50 text-yellow-700',
    glow: 'shadow-yellow-400/10',
  },
  mint: {
    bg: 'from-green-400/20 via-white to-white',
    bar: 'bg-green-500',
    chip: 'bg-green-50 text-green-700',
    glow: 'shadow-green-400/10',
  },
};

const StatCard: React.FC<StatCardProps> = ({ label, value, suffix, delta, tone, delay = 0 }) => {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toLocaleString('fr-FR'));
  const [display, setDisplay] = useState('0');
  const styles = toneMap[tone];

  useEffect(() => {
    const controls = animate(mv, value, {
      duration: 1.4,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [mv, value, delay, rounded]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br ${styles.bg} p-5 shadow-xl ${styles.glow}`}
    >
      <div className={`absolute left-0 top-0 h-1 w-full ${styles.bar} origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100`} />
      <div className="flex items-start justify-between gap-3">
        <p className="font-body text-sm font-medium text-slate-500">{label}</p>
        <span className={`rounded-lg px-2 py-0.5 font-body text-xs font-semibold ${styles.chip}`}>
          {delta}
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {display}
        {suffix && <span className="ml-0.5 text-2xl text-teal-600">{suffix}</span>}
      </p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(100, (value % 100) || 78)}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: delay + 0.3 }}
          className={`h-full rounded-full ${styles.bar}`}
        />
      </div>
    </motion.div>
  );
};

export default StatCard;
