import React from "react";
import { motion } from "framer-motion";
import { transactions } from "../data/mock";

const TransactionsTable: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-5 border-b border-slate-100">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1220]">
            Transactions récentes
          </h3>
          <p className="text-sm text-slate-500">Remontée automatique depuis les caisses</p>
        </div>
        <button
          type="button"
          className="self-start sm:self-auto rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:border-[#007BFF] hover:text-[#007BFF] transition-colors"
        >
          Exporter CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full text-left text-sm">
          <thead className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 sm:px-6 py-3 font-semibold">ID</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Client</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Commerce</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Montant</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Cashback</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Statut</th>
              <th className="px-4 sm:px-6 py-3 font-semibold">Quand</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, i) => (
              <motion.tr
                key={tx.id}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-t border-slate-100 hover:bg-sky-50/60 transition-colors"
              >
                <td className="px-4 sm:px-6 py-3.5 font-mono text-xs text-slate-500">{tx.id}</td>
                <td className="px-4 sm:px-6 py-3.5 font-medium text-[#0B1220]">{tx.client}</td>
                <td className="px-4 sm:px-6 py-3.5 text-slate-600">{tx.commerce}</td>
                <td className="px-4 sm:px-6 py-3.5 font-semibold">{tx.montant}</td>
                <td
                  className={`px-4 sm:px-6 py-3.5 font-semibold ${
                    tx.cashback.startsWith("+") ? "text-emerald-600" : "text-[#7B1FA2]"
                  }`}
                >
                  {tx.cashback}
                </td>
                <td className="px-4 sm:px-6 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      tx.statut === "Validée"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-violet-50 text-violet-700"
                    }`}
                  >
                    {tx.statut}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-3.5 text-slate-400 whitespace-nowrap">{tx.heure}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
};

export default TransactionsTable;
