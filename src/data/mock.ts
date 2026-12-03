export const stats = [
  {
    id: "cashback",
    label: "Cashback distribué",
    value: "24 860 €",
    delta: "+18,4 %",
    positive: true,
    hint: "vs mois précédent",
  },
  {
    id: "clients",
    label: "Clients actifs",
    value: "3 482",
    delta: "+12,1 %",
    positive: true,
    hint: "nouveaux QR codes",
  },
  {
    id: "transactions",
    label: "Transactions",
    value: "18 904",
    delta: "+9,7 %",
    positive: true,
    hint: "ce mois-ci",
  },
  {
    id: "commission",
    label: "Commissions",
    value: "1 246 €",
    delta: "-2,3 %",
    positive: false,
    hint: "à régler",
  },
];

export const cashbackSeries = [
  { mois: "Jan", attribue: 12400, utilise: 8200 },
  { mois: "Fév", attribue: 13800, utilise: 9100 },
  { mois: "Mar", attribue: 15200, utilise: 10400 },
  { mois: "Avr", attribue: 14100, utilise: 9800 },
  { mois: "Mai", attribue: 16800, utilise: 11200 },
  { mois: "Juin", attribue: 18200, utilise: 12600 },
  { mois: "Juil", attribue: 19600, utilise: 13400 },
  { mois: "Août", attribue: 21000, utilise: 14800 },
  { mois: "Sept", attribue: 22400, utilise: 15600 },
  { mois: "Oct", attribue: 23800, utilise: 16900 },
  { mois: "Nov", attribue: 24860, utilise: 17800 },
];

export const traficHebdo = [
  { jour: "Lun", scans: 420 },
  { jour: "Mar", scans: 510 },
  { jour: "Mer", scans: 480 },
  { jour: "Jeu", scans: 620 },
  { jour: "Ven", scans: 740 },
  { jour: "Sam", scans: 890 },
  { jour: "Dim", scans: 560 },
];

export const repartition = [
  { name: "Alimentation", value: 38, color: "#007BFF" },
  { name: "Café & resto", value: 24, color: "#40E0D0" },
  { name: "Mode", value: 18, color: "#7B1FA2" },
  { name: "Beauté", value: 12, color: "#00C9FF" },
  { name: "Services", value: 8, color: "#92FE9D" },
];

export const transactions = [
  {
    id: "TX-98421",
    client: "Camille R.",
    commerce: "Boulangerie du Parc",
    montant: "18,40 €",
    cashback: "+0,92 €",
    statut: "Validée",
    heure: "Il y a 2 min",
  },
  {
    id: "TX-98420",
    client: "Hugo M.",
    commerce: "Café des Lilas",
    montant: "12,50 €",
    cashback: "-3,00 €",
    statut: "Utilisé",
    heure: "Il y a 8 min",
  },
  {
    id: "TX-98419",
    client: "Léa B.",
    commerce: "Marché Bio Vert",
    montant: "46,20 €",
    cashback: "+2,31 €",
    statut: "Validée",
    heure: "Il y a 14 min",
  },
  {
    id: "TX-98418",
    client: "Noah P.",
    commerce: "Pressing Express",
    montant: "22,00 €",
    cashback: "+1,10 €",
    statut: "Validée",
    heure: "Il y a 21 min",
  },
  {
    id: "TX-98417",
    client: "Inès T.",
    commerce: "Fleuriste Aurore",
    montant: "35,00 €",
    cashback: "-5,00 €",
    statut: "Utilisé",
    heure: "Il y a 36 min",
  },
  {
    id: "TX-98416",
    client: "Adam K.",
    commerce: "Pharmacie Centrale",
    montant: "27,80 €",
    cashback: "+1,39 €",
    statut: "Validée",
    heure: "Il y a 52 min",
  },
];

export const commerces = [
  {
    id: 1,
    nom: "Boulangerie du Parc",
    ville: "Lyon 3e",
    cashback: "5 %",
    clients: 842,
    image:
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800&q=80",
  },
  {
    id: 2,
    nom: "Café des Lilas",
    ville: "Lyon 1er",
    cashback: "4 %",
    clients: 624,
    image:
      "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800&q=80",
  },
  {
    id: 3,
    nom: "Marché Bio Vert",
    ville: "Villeurbanne",
    cashback: "3 %",
    clients: 1104,
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    id: 4,
    nom: "Fleuriste Aurore",
    ville: "Lyon 6e",
    cashback: "6 %",
    clients: 318,
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=80",
  },
];

export const connecteurs = [
  { nom: "CaissePro", statut: "Actif", version: "v2.4" },
  { nom: "RetailSoft", statut: "Actif", version: "v1.9" },
  { nom: "PayLocal", statut: "En test", version: "v0.8" },
  { nom: "SmartTill", statut: "Planifié", version: "—" },
];

export const abonnement = {
  plan: "Pro Commerce",
  prix: "49 € / mois",
  prochaineFacture: "12 avril 2026",
  commission: "1,8 %",
};

export const navLinks = [
  { id: "vue", label: "Vue d'ensemble" },
  { id: "stats", label: "Statistiques" },
  { id: "transactions", label: "Transactions" },
  { id: "partenaires", label: "Partenaires" },
  { id: "integrations", label: "Intégrations" },
];
