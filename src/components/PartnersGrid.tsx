import React from "react";
import { motion } from "framer-motion";
import { commerces } from "../data/mock";

const PartnersGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
      {commerces.map((shop, i) => (
        <motion.article
          key={shop.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.45 }}
          whileHover={{ y: -8 }}
          className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
        >
          <div className="relative h-40 overflow-hidden">
            <img
              src={shop.image}
              alt={shop.nom}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-[#007BFF]">
              Cashback {shop.cashback}
            </span>
          </div>
          <div className="p-4">
            <h4 className="font-display font-bold text-[#0B1220] group-hover:text-[#007BFF] transition-colors">
              {shop.nom}
            </h4>
            <p className="mt-1 text-sm text-slate-500">{shop.ville}</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">{shop.clients} clients</span>
              <span className="font-semibold text-[#40E0D0]">Actif</span>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default PartnersGrid;
