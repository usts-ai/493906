import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import ChartsPanel from "../components/ChartsPanel";
import TransactionsTable from "../components/TransactionsTable";
import PartnersGrid from "../components/PartnersGrid";
import { abonnement, connecteurs, stats } from "../data/mock";

const sections = ["vue", "stats", "transactions", "partenaires", "integrations"] as const;

const Dashboard: React.FC = () => {
  const [active, setActive] = useState<string>("vue");
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 420], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 320], [1, 0.35]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navigate = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="mesh-bg min-h-screen">
      <Header active={active} onNavigate={navigate} />

      <main className="pt-20 sm:pt-24">
        <section id="vue" className="relative scroll-mt-24 overflow-hidden px-4 sm:px-6 lg:px-8 pb-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <motion.div style={{ y: heroY, opacity: heroOpacity }} className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#007BFF] shadow-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inset-0 rounded-full bg-[#40E0D0] animate-ping opacity-60" />
                      <span className="relative h-2 w-2 rounded-full bg-[#40E0D0]" />
                    </span>
                    SaaS fidélisation
                  </span>
                  <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-[#0B1220]">
                    Le cashback local
                    <span className="block gradient-text">qui fait revenir</span>
                    vos clients.
                  </h1>
                  <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
                    CARLYPASS connecte vos logiciels de caisse, identifie chaque client
                    par QR code et attribue le cashback en temps réel — sans changer de matériel.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate("stats")}
                      className="rounded-full bg-gradient-to-r from-[#007BFF] via-[#00C9FF] to-[#40E0D0] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-sky-500/30"
                    >
                      Explorer le tableau de bord
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate("integrations")}
                      className="rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1220] hover:border-[#007BFF] transition-colors"
                    >
                      Voir les connecteurs
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-5 relative"
              >
                <div className="relative rounded-[28px] overflow-hidden shadow-2xl shadow-blue-900/20 border border-white/60">
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=80"
                    alt="Paiement en commerce de proximité"
                    className="h-64 sm:h-80 lg:h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-[#0B1220]/10 to-transparent" />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6"
                  >
                    <div className="glass rounded-2xl p-4 sm:p-5 border border-white/50 shadow-lg">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-slate-500">Cagnotte live</p>
                          <p className="font-display text-2xl font-bold text-[#0B1220]">+0,92 €</p>
                          <p className="text-xs text-slate-500 mt-0.5">Boulangerie du Parc · QR scanne</p>
                        </div>
                        <div className="relative pulse-ring flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] text-white">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="7" height="7" rx="1" />
                            <rect x="14" y="3" width="7" height="7" rx="1" />
                            <rect x="3" y="14" width="7" height="7" rx="1" />
                            <path d="M14 14h3v3h-3zM20 14v6M14 20h3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
                <div className="absolute -z-10 -right-6 -top-6 h-40 w-40 rounded-full bg-[#40E0D0]/30 blur-3xl" />
                <div className="absolute -z-10 -left-8 bottom-8 h-36 w-36 rounded-full bg-[#7B1FA2]/25 blur-3xl" />
              </motion.div>
            </div>

            <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              {stats.map((s, i) => (
                <StatCard key={s.id} {...s} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 sm:mb-8"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                Statistiques commerçant
              </h2>
              <p className="mt-2 text-slate-500 max-w-2xl">
                Suivez cashback, scans QR et performance de vos points de vente en un clin d{"'"}oeil.
              </p>
            </motion.div>
            <ChartsPanel />
          </div>
        </section>

        <section id="transactions" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                Flux de caisse
              </h2>
              <p className="mt-2 text-slate-500">
                Chaque transaction remontée depuis l{"'"}API, avec attribution ou utilisation du cashback.
              </p>
            </motion.div>
            <TransactionsTable />
          </div>
        </section>

        <section id="partenaires" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
            >
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                  Commerces partenaires
                </h2>
                <p className="mt-2 text-slate-500">
                  Réseau de proximité connecte a CARLYPASS.
                </p>
              </div>
              <button
                type="button"
                className="self-start rounded-full bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#007BFF] transition-colors"
              >
                Ajouter un commerce
              </button>
            </motion.div>
            <PartnersGrid />

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
              >
                <img
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80"
                  alt="Paiement mobile sécurisé"
                  className="absolute inset-0 h-full w-full object-cover opacity-15"
                />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#007BFF]">
                    Espace client
                  </p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold">
                    QR code unique & cagnotte
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 max-w-md">
                    Vos clients consultent leur solde, leur historique et leur QR code
                    personnel pour être identifiés en caisse.
                  </p>
                  <div className="mt-5 flex items-center gap-4">
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[#0B1220] p-3 shadow-lg">
                      <svg viewBox="0 0 80 80" className="h-full w-full text-white">
                        <rect x="6" y="6" width="28" height="28" rx="3" fill="currentColor" />
                        <rect x="46" y="6" width="28" height="28" rx="3" fill="currentColor" />
                        <rect x="6" y="46" width="28" height="28" rx="3" fill="currentColor" />
                        <rect x="14" y="14" width="12" height="12" rx="1" fill="#0B1220" />
                        <rect x="54" y="14" width="12" height="12" rx="1" fill="#0B1220" />
                        <rect x="14" y="54" width="12" height="12" rx="1" fill="#0B1220" />
                        <rect x="46" y="46" width="10" height="10" fill="currentColor" />
                        <rect x="60" y="46" width="14" height="6" fill="currentColor" />
                        <rect x="46" y="60" width="6" height="14" fill="currentColor" />
                        <rect x="56" y="56" width="18" height="18" fill="currentColor" />
                        <rect x="62" y="62" width="6" height="6" fill="#0B1220" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0B1220]">CP-9F2A-441B</p>
                      <p className="text-sm text-slate-500">Identifiant client demo</p>
                      <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        Prêt à scanner
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#0d2140] to-[#1a0a2e] p-5 sm:p-7 text-white overflow-hidden relative"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#40E0D0]/20 blur-3xl" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#40E0D0]">
                  Abonnement
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold">
                  {abonnement.plan}
                </h3>
                <p className="mt-1 text-3xl font-display font-extrabold gradient-text">
                  {abonnement.prix}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#40E0D0]" />
                    Commission : {abonnement.commission}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#007BFF]" />
                    Prochaine facture : {abonnement.prochaineFacture}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7B1FA2]" />
                    Prélèvements SEPA automatiques
                  </li>
                </ul>
                <button
                  type="button"
                  className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0B1220] hover:bg-[#40E0D0] transition-colors"
                >
                  Télécharger la facture
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="integrations" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 sm:mb-8"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                Connecteurs de caisse
              </h2>
              <p className="mt-2 text-slate-500 max-w-2xl">
                Architecture modulaire : ajoutez de nouveaux logiciels sans refonte.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <AnimatePresence>
                {connecteurs.map((c, i) => (
                  <motion.div
                    key={c.nom}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF]/20 to-[#7B1FA2]/20 text-[#007BFF] font-display font-bold">
                        {c.nom.slice(0, 2)}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          c.statut === "Actif"
                            ? "bg-emerald-50 text-emerald-700"
                            : c.statut === "En test"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {c.statut}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display font-bold text-[#0B1220]">{c.nom}</h4>
                    <p className="mt-1 text-sm text-slate-500">Version {c.version}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 relative overflow-hidden rounded-3xl border border-sky-100 bg-white"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-6 sm:p-10 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7B1FA2]">
                    Administration privée
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0B1220]">
                    Pilotez clients, commerçants et prélèvements
                  </h3>
                  <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                    Roles RBAC, journalisation, facturation automatique et supervision
                    complete du ledger de cashback — prêt pour la commercialisation.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["RGPD", "API OpenAPI", "SEPA", "Docker", "Audit"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="relative min-h-[220px] lg:min-h-full">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80"
                    alt="Équipe commerce collaborant"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent lg:block hidden" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
