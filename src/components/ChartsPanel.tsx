import React from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cashbackSeries, repartition, traficHebdo } from "../data/mock";

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #e2e8f0",
  boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
  fontSize: 12,
};

const ChartsPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="xl:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm"
      >
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1220]">
              Évolution du cashback
            </h3>
            <p className="text-sm text-slate-500">Attribué vs utilisé — 11 derniers mois</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <span className="h-2.5 w-2.5 rounded-full bg-[#007BFF]" /> Attribué
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <span className="h-2.5 w-2.5 rounded-full bg-[#40E0D0]" /> Utilisé
            </span>
          </div>
        </div>
        <div className="h-56 sm:h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cashbackSeries} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="gAttribue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#007BFF" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#007BFF" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gUtilise" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#40E0D0" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#40E0D0" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="mois" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="attribue"
                name="Attribué"
                stroke="#007BFF"
                strokeWidth={2.5}
                fill="url(#gAttribue)"
                activeDot={{ r: 5 }}
              />
              <Area
                type="monotone"
                dataKey="utilise"
                name="Utilisé"
                stroke="#40E0D0"
                strokeWidth={2.5}
                fill="url(#gUtilise)"
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm"
      >
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1220]">
          Répartition secteurs
        </h3>
        <p className="text-sm text-slate-500 mb-2">Part du volume transactionnel</p>
        <div className="h-48 sm:h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={repartition}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={78}
                paddingAngle={3}
                stroke="none"
              >
                {repartition.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} %`, "Part"]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-1 space-y-2">
          {repartition.map((item) => (
            <li key={item.name} className="flex items-center justify-between text-xs sm:text-sm">
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                {item.name}
              </span>
              <span className="font-semibold text-[#0B1220]">{item.value} %</span>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="xl:col-span-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6 shadow-sm"
      >
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1220]">
              Scans QR cette semaine
            </h3>
            <p className="text-sm text-slate-500">Identification clients en caisse</p>
          </div>
        </div>
        <div className="h-48 sm:h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={traficHebdo} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="gBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B1FA2" />
                  <stop offset="100%" stopColor="#007BFF" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="jour" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="scans" name="Scans" fill="url(#gBar)" radius={[10, 10, 4, 4]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.section>
    </div>
  );
};

export default ChartsPanel;
