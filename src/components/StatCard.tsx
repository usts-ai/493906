import React from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  hint: string;
  index: number;
}

const icons = [
  <path key="1" d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />,
  <path key="2" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />,
  <path key="3" d="M3 3v18h18M7 14l4-4 4 3 5-6" />,
  <path key="4" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" />,
];

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  delta,
  positive,
  hint,
  index,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="shine group relative overflow-hidden rounded-2xl border border-white/80 bg-white p-5 sm:p-6 shadow-[0_10px_40px_-20px_rgba(0,123,255,0.35)]"
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-[#00C9FF]/20 to-[#7B1FA2]/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-70" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-slate-500">
            {label}
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1220]">
            {value}
          </p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#40E0D0] text-white shadow-md shadow-blue-500/25">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icons[index % icons.length]}
          </svg>
        </span>
      </div>
      <div className="relative mt-4 flex items-center gap-2 text-sm">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
            positive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {delta}
        </span>
        <span className="text-slate-400 text-xs sm:text-sm">{hint}</span>
      </div>
    </motion.article>
  );
};

export default StatCard;
