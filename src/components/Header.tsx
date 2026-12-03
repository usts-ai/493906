import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data/mock";

interface HeaderProps {
  active: string;
  onNavigate: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ active, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-sky-900/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go("vue")}
            className="flex items-center gap-2.5 group"
          >
            <span className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] via-[#007BFF] to-[#7B1FA2] text-white font-display font-extrabold shadow-lg shadow-blue-500/30">
              <span className="font-display font-bold text-sm sm:text-base">CP</span>
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#40E0D0] ring-2 ring-white" />
            </span>
            <span className="text-left">
              <span className="block font-display font-bold text-base sm:text-lg tracking-tight text-[#0B1220] group-hover:text-[#007BFF] transition-colors">
                CARLYPASS
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-[0.18em] text-slate-500">
                Portail commerçant
              </span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/70 p-1.5 border border-slate-200/80 shadow-sm">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className="relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors"
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    active === link.id ? "text-white" : "text-slate-600 hover:text-[#007BFF]"
                  }`}
                >
                  {link.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0B1220] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:scale-[1.03] active:scale-[0.98] transition-transform"
            >
              <span className="h-2 w-2 rounded-full bg-[#40E0D0] animate-pulse" />
              Live caisse
            </button>
            <button
              type="button"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1220]"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-slate-200/70 glass"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => go(link.id)}
                  className={`w-full text-left rounded-xl px-4 py-3 text-sm font-medium ${
                    active === link.id
                      ? "bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white"
                      : "text-slate-700 hover:bg-white"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
