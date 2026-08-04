import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { performanceData, categoryData } from '../data/mock';

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-teal-100 bg-white/95 px-3 py-2 shadow-lg backdrop-blur">
      <p className="font-body text-xs font-semibold text-slate-700">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="font-body text-xs text-slate-600">
          <span style={{ color: p.color }}>{p.name}</span> : {p.value}
        </p>
      ))}
    </div>
  );
};

export const PerformanceChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="h-full rounded-2xl border border-teal-50 bg-white p-4 shadow-xl shadow-teal-500/5 sm:p-6"
  >
    <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">
          Performance hebdomadaire
        </h3>
        <p className="font-body text-sm text-slate-500">
          Scores moyens et engagement en direct
        </p>
      </div>
      <div className="flex gap-3 text-xs font-body">
        <span className="flex items-center gap-1.5 text-slate-600">
          <span className="h-2 w-2 rounded-sm bg-teal-500" /> Score
        </span>
        <span className="flex items-center gap-1.5 text-slate-600">
          <span className="h-2 w-2 rounded-sm bg-sky-400" /> Engagement
        </span>
      </div>
    </div>
    <div className="h-56 w-full sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={performanceData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="gradScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D9488" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#0D9488" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradEng" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#87CEFA" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#87CEFA" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="jour" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="score"
            name="Score"
            stroke="#0D9488"
            strokeWidth={2.5}
            fill="url(#gradScore)"
            animationDuration={1400}
          />
          <Area
            type="monotone"
            dataKey="engagement"
            name="Engagement"
            stroke="#38BDF8"
            strokeWidth={2.5}
            fill="url(#gradEng)"
            animationDuration={1600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export const CategoryChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.1 }}
    className="h-full rounded-2xl border border-teal-50 bg-white p-4 shadow-xl shadow-teal-500/5 sm:p-6"
  >
    <h3 className="font-display text-lg font-bold text-slate-900">
      Répartition par catégorie
    </h3>
    <p className="mb-2 font-body text-sm text-slate-500">
      Part des quiz joués cette semaine
    </p>
    <div className="flex h-52 flex-col items-center justify-center sm:h-56">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={78}
            paddingAngle={4}
            animationDuration={1200}
          >
            {categoryData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="mt-1 flex flex-wrap justify-center gap-2">
      {categoryData.map((c) => (
        <span
          key={c.name}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 font-body text-[11px] font-medium text-slate-600"
        >
          <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: c.color }} />
          {c.name} {c.value}%
        </span>
      ))}
    </div>
  </motion.div>
);
