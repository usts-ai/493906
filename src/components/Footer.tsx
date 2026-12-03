import React from "react";
import { motion } from "framer-motion";

const socials = [
  {
    label: "LinkedIn",
    path: "M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-6.6c0-1.57-.03-3.59-2.19-3.59-2.19 0-2.53 1.71-2.53 3.48V23h-3.83V8.5z",
  },
  {
    label: "X",
    path: "M18.9 2H22l-6.8 7.78L23.2 22h-6.4l-5-6.55L6 22H2.9l7.27-8.31L.8 2h6.56l4.52 5.98L18.9 2zm-1.12 18h1.78L6.34 3.9H4.43L17.78 20z",
  },
  {
    label: "Instagram",
    path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 2H7a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm-5 3.5A4.5 4.5 0 1112 16.5 4.5 4.5 0 0112 7.5zm0 2A2.5 2.5 0 1014.5 12 2.5 2.5 0 0012 9.5zM17.5 6.2a1 1 0 11-1 1 1 1 0 011-1z",
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-slate-200 bg-[#0B1220] text-white">
      <div className="absolute -top-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#007BFF]/40 via-[#40E0D0]/30 to-[#7B1FA2]/40 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] via-[#007BFF] to-[#7B1FA2] font-display font-bold">
                CP
              </span>
              <div>
                <p className="font-display font-bold text-xl">CARLYPASS</p>
                <p className="text-sm text-slate-400">Fidélisation & cashback de proximité</p>
              </div>
            </div>
            <p className="max-w-md text-slate-400 text-sm leading-relaxed">
              Connectez vos logiciels de caisse, scannez les QR codes clients et
              suivez chaque euro de cashback en temps réel — sans changer de matériel.
            </p>
          </div>

          <div>
            <p className="font-display font-semibold mb-4 text-[#40E0D0]">Produit</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {["Espace client", "Portail commerçant", "Administration", "Connecteurs caisse"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#vue"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors group"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#007BFF] group-hover:w-3 transition-all" />
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold mb-4 text-[#40E0D0]">Legal</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {["Mentions légales", "Politique de confidentialité", "CGU", "RGPD"].map((item) => (
                <li key={item}>
                  <a
                    href="#vue"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors group"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#7B1FA2] group-hover:w-3 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-8">
          <p className="text-xs text-slate-500 order-2 sm:order-1">
            © 2026 CARLYPASS — Demo visuelle. Tous droits réservés.
          </p>
          <div className="flex items-center gap-3 order-1 sm:order-2">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href="#vue"
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-gradient-to-br hover:from-[#007BFF] hover:to-[#40E0D0] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
