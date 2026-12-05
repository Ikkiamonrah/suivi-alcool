/* Suivi Alcool — comptabilisation des consommations d'alcool.
   Trame commune des applications web du projet.
   Conventions : APPV et le cache du service worker avancent ensemble (format X.Y.Z),
   chaque version porte un commentaire ci-dessous et une NOTES dans sw.js. */
/* v1.0.0 : création de l'application : ajout et correction des consommations,
   types d'alcool et contenances, unités d'alcool et coût, suivi hebdomadaire,
   mensuel et annuel avec graphiques cumulés, comparatif aux seuils de repère,
   synchronisation GitHub et export/import JSON. */
/* v1.0.1 : pied de page standardisé (numéro de version en fin de contenu,
   comme les autres applications du projet) et vue Calendrier : mois par mois,
   quantités consommées visibles jour par jour, couleurs selon le seuil de
   repère quotidien du profil, navigation entre les mois. */
/* v1.0.2 : boutons du bandeau réparés : l'élément nav porte désormais la
   classe attendue par le sélecteur .nav button (identique au référentiel
   Gestion des tâches), les vues Journal, Ajouter, Stats et Calendrier
   répondent de nouveau au toucher et au clic. */
/* v1.0.3 : graphiques affinés (aire en dégradé vertical, grille à quatre
   niveaux, repères rapprochés sur l'axe des jours, point du jour en vedette),
   application renommée « Suivi consommation alcool », icônes PNG générées
   par GitHub Actions : installation en application depuis GitHub Pages. */
/* v1.0.4 : suivi et motivation : série de jours sans alcool avec record
   personnel, jours sans marqués d'un coche dans le calendrier, objectif
   hebdomadaire personnalisé (unités max) avec progression dans les stats,
   indicateur des jours sans consommation sur 7 jours glissants. */
/* v1.0.5 : saisie accélérée : présélections de contenances nommées par
   type (demi, pinte, verre de vin, shot, bouteille) affichées en puces
   et dans le sélecteur, et bouton Répéter sur chaque consommation du
   journal pour la dupliquer à la date du jour en un seul geste. */

const APP = "Suivi consommation alcool";
const APPV = "1.0.5";
const DATA_KEY = "suivi-alcool-v1";
const THEME_KEY = "suivi-alcool-theme";
const GH_KEY = "suivi-alcool-gh";
const FICHIER_DEFAUT = "suivi-alcool.json";

/* ---------- Types d'alcool, contenances, prix moyens ---------- */

/* Prix moyen par litre (EUR) : coût d'une consommation = prix du type x contenance.
   Chaque prix est ajustable dans les Réglages. */
const TYPES = [
  { id: "biere", nom: "Bière", degre: 5, contenances: [25, 33, 50, 75], prix: 12 },
  { id: "vin", nom: "Vin", degre: 12, contenances: [10, 12, 15, 75], prix: 30 },
  { id: "spiritueux", nom: "Spiritueux", degre: 40, contenances: [2, 4, 7, 70], prix: 125 },
  { id: "cidre", nom: "Cidre", degre: 5, contenances: [25, 33, 50], prix: 10 },
  { id: "cocktail", nom: "Cocktail", degre: 20, contenances: [10, 15, 20], prix: 60 },
  { id: "autre", nom: "Autre", degre: 10, contenances: [10, 25, 33, 50], prix: 15 },
];

function typeParId(id) {
  for (const t of TYPES) if (t.id === id) return t;
  return TYPES[TYPES.length - 1];
}

/* Présélections usuelles (v1.0.5) : noms courants des contenances
   proposées par type, pour accélérer la saisie. */
const PRESETS = {
  biere: { 25: "Demi", 50: "Pinte" },
  vin: { 12: "Verre", 75: "Bouteille" },
  spiritueux: { 4: "Shot", 70: "Bouteille" },
  cidre: { 25: "Demi", 50: "Pinte" },
  cocktail: { 15: "Verre" },
  autre: {},
};

/* Seuils de repère d'alcoolisation (OMS) : unités d'alcool par jour et par
   semaine au-delà desquels la consommation devient à risque. */
const SEUILS = { homme: { jour: 3, semaine: 21 }, femme: { jour: 2, semaine: 14 } };

/* Unité d'alcool = 10 g d'alcool pur ; densité de l'éthanol 0,789 g/ml. */
function unitesPour(cl, degre, qte) {
  return (qte || 1) * cl * (degre / 100) * 0.789;
}

/* ---------- État ---------- */

var state = { items: [], prix: {}, profil: "homme" };
let vueActive = "conso";
var editionId = null;
var moisCal = null;
let periodeStats = "semaine";
let metriqueStats = "unites";

function prixDefaut() {
  const p = {};
  for (const t of TYPES) p[t.id] = t.prix;
  return p;
}

function chargerDonnees() {
  try {
    const v = JSON.parse(localStorage.getItem(DATA_KEY));
    if (v && typeof v === "object" && Array.isArray(v.items)) {
      state = {
        items: v.items,
        prix: Object.assign(prixDefaut(), v.prix || {}),
        profil: v.profil === "femme" ? "femme" : "homme",
        objectif: v.objectif > 0 ? v.objectif : null,
      };
    }
  } catch (e) { /* stockage illisible : repli silencieux sur l'état vide */ }
}

function sauvegarder() { localStorage.setItem(DATA_KEY, JSON.stringify(state)); }

function coutPour(item) {
  const p = state.prix[item.type] !== undefined ? state.prix[item.type] : typeParId(item.type).prix;
  return (item.qte || 1) * item.cl / 100 * p;
}

/* ---------- Thème ---------- */

let themeMode = localStorage.getItem(THEME_KEY) || "system";

function appliquerTheme() {
  const clair = themeMode === "light" || (themeMode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.setAttribute("data-theme", clair ? "light" : "dark");
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute("content", clair ? "#f2f3f8" : "#0b0d14");
  for (const b of document.querySelectorAll("#choix-theme button")) b.classList.toggle("act", b.dataset.themePref === themeMode);
}

/* ---------- Toast ---------- */

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("open");
  clearTimeout(toast._h);
  toast._h = setTimeout(() => t.classList.remove("open"), 2600);
}

/* ---------- Dates ---------- */

function pad2(n) { return n < 10 ? "0" + n : String(n); }
function isoDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function dateFr(iso) { const p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso || ""); }

/* ---------- Consommations ---------- */

function unitesItem(item) { return unitesPour(item.cl, item.degre, item.qte); }

function totalItems(filtre) {
  let u = 0, c = 0;
  for (const it of state.items) {
    if (!filtre(it)) continue;
    u += unitesItem(it);
    c += coutPour(it);
  }
  return { unites: u, cout: c };
}

function consoDuJour() { const auj = isoDate(new Date()); return totalItems((it) => it.date === auj); }
function consoSemaine() {
  const refs = [];
  const d = new Date();
  for (let i = 6; i >= 0; i--) { const j = new Date(d); j.setDate(d.getDate() - i); refs.push(isoDate(j)); }
  const s = new Set(refs);
  return totalItems((it) => s.has(it.date));
}

/* ---------- Jours sans alcool (v1.0.4) ---------- */

function datesAvecConso() {
  const s = new Set();
  for (const it of state.items) s.add(it.date);
  return s;
}

/* Série en cours : jours consécutifs sans consommation, en remontant
   depuis aujourd'hui jusqu'à la dernière consommation enregistrée. */
function serieJoursSans() {
  const avec = datesAvecConso();
  if (!avec.size) return 0;
  const d = new Date();
  let n = 0;
  while (!avec.has(isoDate(d)) && n < 3650) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* Record : plus longue suite de jours sans consommation depuis la
   première consommation enregistrée. */
function recordJoursSans() {
  const avec = datesAvecConso();
  if (!avec.size) return 0;
  const dates = Array.from(avec).sort();
  const d = new Date(dates[0] + "T00:00:00");
  const fin = new Date();
  let record = 0, serie = 0;
  while (d <= fin) {
    if (avec.has(isoDate(d))) serie = 0;
    else { serie++; if (serie > record) record = serie; }
    d.setDate(d.getDate() + 1);
  }
  return record;
}

/* Jours sans consommation sur les 7 derniers jours glissants,
   à partir de la première consommation enregistrée. */
function joursSans7() {
  const avec = datesAvecConso();
  if (!avec.size) return 0;
  const premierIso = Array.from(avec).sort()[0];
  const d = new Date();
  let n = 0;
  for (let i = 0; i < 7; i++) {
    const cle = isoDate(d);
    if (!avec.has(cle) && cle >= premierIso) n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function remplirTypes() {
  const sel = document.getElementById("f-type");
  sel.innerHTML = TYPES.map((t) => '<option value="' + t.id + '">' + t.nom + "</option>").join("");
}

function remplirContenances() {
  const sel = document.getElementById("f-cl");
  const t = typeParId(document.getElementById("f-type").value);
  const noms = PRESETS[t.id] || {};
  sel.innerHTML = t.contenances.map((c) => '<option value="' + c + '">' + (noms[c] ? noms[c] + " · " + c + " cl" : c + " cl") + "</option>").join("") +
    '<option value="autre">Autre (saisir)</option>';
  sel.value = String(t.contenances[0]);
  majChampLibre();
  remplirPresels();
}

/* Présélections (v1.0.5) : puces des contenances nommées du type
   courant ; un appui sélectionne la contenance. */
function remplirPresels() {
  const bloc = document.getElementById("presels-bloc");
  const cont = document.getElementById("presels");
  if (!bloc || !cont) return;
  const t = typeParId(document.getElementById("f-type").value);
  const noms = PRESETS[t.id] || {};
  const chips = t.contenances.filter((c) => noms[c]);
  bloc.classList.toggle("cachee", chips.length === 0);
  const cl = Number(document.getElementById("f-cl").value);
  cont.innerHTML = chips.map((c) =>
    '<button type="button" data-preset="' + c + '" class="' + (cl === c ? "act" : "") + '">' + noms[c] + " · " + c + " cl</button>"
  ).join("");
}

function majChampLibre() {
  const sel = document.getElementById("f-cl");
  const libre = document.getElementById("f-cl-libre");
  libre.classList.toggle("cachee", sel.value !== "autre");
}

function remplirFormulaire(item) {
  document.getElementById("f-date").value = item ? item.date : isoDate(new Date());
  document.getElementById("f-type").value = item ? item.type : TYPES[0].id;
  remplirContenances();
  if (item) {
    if (typeParId(item.type).contenances.indexOf(item.cl) >= 0) {
      document.getElementById("f-cl").value = String(item.cl);
    } else {
      document.getElementById("f-cl").value = "autre";
      document.getElementById("f-cl-libre").value = String(item.cl);
    }
    majChampLibre();
    document.getElementById("f-degre").value = String(item.degre);
    document.getElementById("f-qte").value = String(item.qte || 1);
  } else {
    document.getElementById("f-cl-libre").value = "";
    document.getElementById("f-degre").value = String(TYPES[0].degre);
    document.getElementById("f-qte").value = "1";
  }
  document.getElementById("titre-ajout").textContent = item ? "Modifier la consommation" : "Nouvelle consommation";
  document.getElementById("btn-valider").textContent = item ? "Enregistrer" : "Ajouter";
  document.getElementById("btn-annuler").classList.toggle("cachee", !item);
  remplirPresels();
}

function lireCl() {
  const sel = document.getElementById("f-cl").value;
  if (sel !== "autre") return Number(sel);
  return Number(document.getElementById("f-cl-libre").value);
}

function soumettreConso() {
  const date = document.getElementById("f-date").value;
  const type = document.getElementById("f-type").value;
  const cl = lireCl();
  const degre = Number(document.getElementById("f-degre").value);
  const qte = Number(document.getElementById("f-qte").value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast("Choisissez une date valide."); return; }
  if (!(cl > 0 && cl <= 5000)) { toast("Choisissez une contenance valide."); return; }
  if (!(degre > 0 && degre <= 90)) { toast("Choisissez un degré valide (0,5 à 90)."); return; }
  if (!(qte >= 1 && qte <= 50)) { toast("Choisissez une quantité valide."); return; }
  if (editionId) {
    const it = state.items.find((x) => x.id === editionId);
    if (it) { it.date = date; it.type = type; it.cl = cl; it.degre = degre; it.qte = qte; }
    toast("Consommation corrigée.");
  } else {
    state.items.push({ id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36), date, type, cl, degre, qte });
    toast("Consommation ajoutée (" + unitesPour(cl, degre, qte).toFixed(1).replace(".", ",") + " unités).");
  }
  editionId = null;
  sauvegarder();
  remplirFormulaire(null);
  allerVue("conso");
}

function modifierConso(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  editionId = id;
  remplirFormulaire(it);
  allerVue("ajouter");
}

function supprimerConso(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  if (!confirm("Supprimer cette consommation du " + dateFr(it.date) + " ?")) return;
  state.items = state.items.filter((x) => x.id !== id);
  if (editionId === id) { editionId = null; remplirFormulaire(null); }
  sauvegarder();
  rendreConso();
  toast("Consommation supprimée.");
}

/* Duplication (v1.0.5) : répète une consommation du journal en un seul
   geste, à la date du jour. */
function repeterConso(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  state.items.push({ id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36), date: isoDate(new Date()), type: it.type, cl: it.cl, degre: it.degre, qte: it.qte || 1 });
  sauvegarder();
  rendreConso();
  toast("Consommation répétée (aujourd'hui, " + fmt1(unitesPour(it.cl, it.degre, it.qte || 1)) + " unités).");
}

/* ---------- Rendu : journal ---------- */

function echapper(t) {
  return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fmt1(n) { return n.toFixed(1).replace(".", ","); }
function fmt2(n) { return n.toFixed(2).replace(".", ","); }

function rendreConso() {
  const jour = consoDuJour();
  const sem = consoSemaine();
  document.getElementById("mini-jour").textContent = fmt1(jour.unites) + " unité" + (jour.unites >= 2 ? "s" : "");
  document.getElementById("mini-semaine").textContent = fmt1(sem.unites) + " unité" + (sem.unites >= 2 ? "s" : "");
  document.getElementById("mini-cout").textContent = fmt2(sem.cout) + " €";
  document.getElementById("mot-serie").textContent = String(serieJoursSans());
  const rec = recordJoursSans();
  document.getElementById("mot-record").textContent = "Record : " + rec + (rec > 1 ? " jours" : " jour");
  document.getElementById("mot-7j").textContent = joursSans7() + "/7";
  const liste = document.getElementById("liste-conso");
  const items = state.items.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1));
  if (!items.length) {
    liste.innerHTML = '<div class="vue-vide">Aucune consommation enregistrée.<br />Ajoutez-en une avec le bouton Ajouter.</div>';
    return;
  }
  liste.innerHTML = items.map((it) => {
    const t = typeParId(it.type);
    return (
      '<div class="carte conso" data-id="' + it.id + '">' +
        '<div class="conso-tete">' +
          "<b>" + dateFr(it.date) + "</b>" +
          '<span class="conso-desc">' + echapper(t.nom) + " · " + it.cl + " cl" + (it.qte > 1 ? " × " + it.qte : "") + " · " + fmt1(it.degre) + " %</span>" +
        "</div>" +
        '<div class="conso-chiffres">' +
          "<span>" + fmt1(unitesItem(it)) + " unité" + (unitesItem(it) >= 2 ? "s" : "") + "</span>" +
          "<span>" + fmt2(coutPour(it)) + " €</span>" +
        "</div>" +
        '<div class="conso-actions">' +
          '<button class="btn-discret" data-action="modifier">Modifier</button>' +
          '<button class="btn-discret" data-action="repeter">Répéter</button>' +
          '<button class="btn-discret btn-danger" data-action="supprimer">Supprimer</button>' +
        "</div>" +
      "</div>"
    );
  }).join("");
}

/* ---------- Rendu : statistiques ---------- */

const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MOIS_LONGS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

function seriesPeriode(periode) {
  /* Renvoie { labels, jours, cumulUnites, cumulCout } : valeurs cumulées. */
  const today = new Date();
  const buckets = [];
  if (periode === "semaine") {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      buckets.push({ key: isoDate(d), label: pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) });
    }
  } else if (periode === "mois") {
    const n = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    for (let j = 1; j <= n; j++) {
      const d = new Date(today.getFullYear(), today.getMonth(), j);
      buckets.push({ key: isoDate(d), label: pad2(d.getDate()) + "/" + pad2(d.getMonth() + 1) });
    }
  } else {
    for (let m = 0; m < 12; m++) {
      const mm = m < 9 ? "0" + (m + 1) : String(m + 1);
      buckets.push({ key: today.getFullYear() + "-" + mm, label: MOIS_COURTS[m] });
    }
  }
  const unites = new Array(buckets.length).fill(0);
  const couts = new Array(buckets.length).fill(0);
  for (const it of state.items) {
    for (let i = 0; i < buckets.length; i++) {
      const cle = periode === "annee" ? String(it.date).slice(0, 7) : it.date;
      if (cle === buckets[i].key) { unites[i] += unitesItem(it); couts[i] += coutPour(it); break; }
    }
  }
  const cumulUnites = [], cumulCout = [];
  let su = 0, sc = 0;
  for (let i = 0; i < buckets.length; i++) { su += unites[i]; sc += couts[i]; cumulUnites.push(su); cumulCout.push(sc); }
  return { labels: buckets.map((b) => b.label), cumulUnites, cumulCout };
}

function arrondiMax(v) {
  if (v <= 1) return 1;
  const p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
  const m = v / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

function fmtAxe(v) {
  /* Libellé d'axe : entier si possible, sinon une décimale à la française. */
  const r = Math.round(v);
  if (Math.abs(v - r) < 0.05) return String(r);
  return v.toFixed(1).replace(".", ",");
}

function graphSvg(cumul, labels, seuil, unite, objectif) {
  const W = 340, H = 168, GX = 40, GY = 16, GB = 30, GD = 14;
  const n = cumul.length;
  const maxY0 = Math.max.apply(null, cumul.concat(seuil ? [seuil] : [0]).concat(objectif ? [objectif] : [0]));
  const maxY = arrondiMax(maxY0 <= 0 ? 1 : maxY0);
  const iw = W - GX - GD, ih = H - GY - GB;
  const x = (i) => GX + (n <= 1 ? iw / 2 : (iw * i) / (n - 1));
  const y = (v) => GY + ih * (1 - Math.min(v, maxY) / maxY);
  /* Grille à quatre niveaux, de 0 au maximum arrondi. */
  let grille = "";
  for (let g = 0; g <= 3; g++) {
    const v = (maxY / 3) * g;
    grille += '<line x1="' + GX + '" y1="' + y(v).toFixed(1) + '" x2="' + (W - GD) + '" y2="' + y(v).toFixed(1) + '" class="g-grille" />' +
      '<text x="' + (GX - 7) + '" y="' + (y(v) + 3.5).toFixed(1) + '" class="g-axe" text-anchor="end">' + fmtAxe(v) + "</text>";
  }
  let pts = "";
  for (let i = 0; i < n; i++) pts += (i === 0 ? "M" : " L") + x(i).toFixed(1) + " " + y(cumul[i]).toFixed(1);
  const aire = pts + " L" + x(n - 1).toFixed(1) + " " + y(0).toFixed(1) + " L" + x(0).toFixed(1) + " " + y(0).toFixed(1) + " Z";
  /* Marqueurs réguliers, puis point du jour en vedette. */
  const pas = n > 12 ? Math.ceil(n / 7) : 1;
  let marqueurs = "";
  for (let i = 0; i < n; i += pas) marqueurs += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(cumul[i]).toFixed(1) + '" r="2.3" class="g-point" />';
  const vedette = '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(cumul[n - 1]).toFixed(1) + '" r="3.4" class="g-point g-vedette" />';
  /* Axe des jours : jusqu'à sept repères, premier et dernier aux bords. */
  const indices = [];
  for (let i = 0; i < n; i += pas) indices.push(i);
  if (indices[indices.length - 1] !== n - 1) indices.push(n - 1);
  let axeX = "";
  for (const i of indices) {
    const ancre = i === 0 ? "start" : i === n - 1 ? "end" : "middle";
    const absc = ancre === "start" ? GX : ancre === "end" ? W - GD : x(i).toFixed(1);
    axeX += '<text x="' + absc + '" y="' + (H - 11) + '" class="g-axe" text-anchor="' + ancre + '">' + echapper(labels[i]) + "</text>";
  }
  let ligneSeuil = "";
  if (seuil && seuil <= maxY) {
    ligneSeuil = '<line x1="' + GX + '" y1="' + y(seuil).toFixed(1) + '" x2="' + (W - GD) + '" y2="' + y(seuil).toFixed(1) + '" class="g-seuil" />' +
      '<text x="' + (GX + 6) + '" y="' + (y(seuil) - 5).toFixed(1) + '" class="g-axe">seuil ' + String(seuil) + "</text>";
  }
  let ligneObjectif = "";
  if (objectif && objectif <= maxY) {
    ligneObjectif = '<line x1="' + GX + '" y1="' + y(objectif).toFixed(1) + '" x2="' + (W - GD) + '" y2="' + y(objectif).toFixed(1) + '" class="g-objectif" />' +
      '<text x="' + (GX + 6) + '" y="' + (y(objectif) + 13).toFixed(1) + '" class="g-axe">objectif ' + fmtAxe(objectif) + "</text>";
  }
  return (
    '<svg viewBox="0 0 ' + W + " " + H + '" class="graphique" role="img" aria-label="Cumul ' + echapper(unite) + '">' +
      '<defs><linearGradient id="g-grad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="var(--accent)" stop-opacity=".32" />' +
        '<stop offset="1" stop-color="var(--accent)" stop-opacity="0" />' +
      "</linearGradient></defs>" +
      grille +
      '<path d="' + aire + '" class="g-aire" />' +
      '<path d="' + pts + '" class="g-ligne" />' +
      marqueurs + vedette + ligneSeuil + ligneObjectif + axeX +
    "</svg>"
  );
}

function niveauComparatif(unites, seuil) {
  if (unites <= 0) return { cls: "niv-neutre", texte: "Aucune consommation enregistrée cette semaine." };
  const r = unites / seuil;
  if (r <= 0.5) return { cls: "niv-vert", texte: "Consommation modérée : sous la moitié du seuil de repère." };
  if (r <= 1) return { cls: "niv-jaune", texte: "Sous le seuil de repère, restez vigilant." };
  if (r <= 1.5) return { cls: "niv-orange", texte: "Seuil de repère dépassé : consommation à risque croissant." };
  return { cls: "niv-rouge", texte: "Nettement au-delà du seuil de repère : risque élevé." };
}

function rendreStats() {
  const s = seriesPeriode(periodeStats);
  for (const b of document.querySelectorAll("[data-periode]")) b.classList.toggle("act", b.dataset.periode === periodeStats);
  for (const b of document.querySelectorAll("[data-metrique]")) b.classList.toggle("act", b.dataset.metrique === metriqueStats);
  const cumul = metriqueStats === "unites" ? s.cumulUnites : s.cumulCout;
  const seuil = periodeStats === "semaine" && metriqueStats === "unites" ? SEUILS[state.profil].semaine : null;
  const objSem = periodeStats === "semaine" && metriqueStats === "unites" && state.objectif > 0 ? state.objectif : null;
  document.getElementById("graph").innerHTML = graphSvg(cumul, s.labels, seuil, metriqueStats === "unites" ? "unités" : "euros", objSem);
  const totalUnites = s.cumulUnites[s.cumulUnites.length - 1];
  const totalCout = s.cumulCout[s.cumulCout.length - 1];
  document.getElementById("stats-unites").textContent = fmt1(totalUnites) + " unités";
  document.getElementById("stats-cout").textContent = fmt2(totalCout) + " €";
  const seuilSemaine = SEUILS[state.profil].semaine;
  const sem = seriesPeriode("semaine");
  const uSem = sem.cumulUnites[sem.cumulUnites.length - 1];
  const niv = niveauComparatif(uSem, seuilSemaine);
  const comp = document.getElementById("comparatif");
  comp.className = "comparatif " + niv.cls;
  comp.innerHTML =
    "<b>" + fmt1(uSem) + " unités cette semaine</b>" +
    "<span>Seuil de repère (profil " + state.profil + ") : " + seuilSemaine + " unités par semaine, " + SEUILS[state.profil].jour + " par jour.</span>" +
    "<span>" + niv.texte + "</span>";
  const blocObj = document.getElementById("bloc-objectif");
  if (state.objectif > 0) {
    const obj = state.objectif;
    const r = uSem / obj;
    const nivObj = r <= 1 ? { cls: "niv-vert", texte: "Objectif respecté." } :
      r <= 1.25 ? { cls: "niv-orange", texte: "Objectif dépassé de " + fmt1((r - 1) * 100) + " %." } :
      { cls: "niv-rouge", texte: "Objectif nettement dépassé." };
    blocObj.classList.remove("cachee");
    blocObj.className = "comparatif " + nivObj.cls;
    document.getElementById("obj-barre").style.width = Math.min(100, r * 100).toFixed(1) + "%";
    document.getElementById("obj-texte").innerHTML =
      "<b>Objectif personnel : " + Math.round(r * 100) + " %</b>" +
      "<span>" + fmt1(uSem) + " unités cette semaine sur un maximum de " + fmt1(obj) + ". " + nivObj.texte + "</span>";
  } else {
    blocObj.classList.add("cachee");
    blocObj.className = "comparatif cachee";
  }
}

/* ---------- Rendu : calendrier ---------- */

/* Niveau d'une journée : 0 rien, 1 sous la moitié du repère quotidien,
   2 sous le repère, 3 au-delà, 4 nettement au-delà. */
function niveauJour(unites) {
  if (unites <= 0) return 0;
  const seuil = SEUILS[state.profil].jour;
  const r = unites / seuil;
  if (r <= 0.5) return 1;
  if (r <= 1) return 2;
  if (r <= 1.5) return 3;
  return 4;
}

function totauxMois(an, mois) {
  const p = an + "-" + pad2(mois + 1);
  return totalItems((it) => String(it.date).slice(0, 7) === p);
}

function rendreCalendrier() {
  const auj = new Date();
  const ref = moisCal || { an: auj.getFullYear(), mois: auj.getMonth() };
  const nbJours = new Date(ref.an, ref.mois + 1, 0).getDate();
  const decal = (new Date(ref.an, ref.mois, 1).getDay() + 6) % 7; /* lundi = 0 */
  document.getElementById("cal-mois").textContent = MOIS_LONGS[ref.mois] + " " + ref.an;
  const avec = datesAvecConso();
  const aujIso = isoDate(auj);
  const premierIso = avec.size ? Array.from(avec).sort()[0] : null;
  let html = "";
  for (let i = 0; i < decal; i++) html += '<div class="cal-jour cal-creux"></div>';
  for (let j = 1; j <= nbJours; j++) {
    const cle = ref.an + "-" + pad2(ref.mois + 1) + "-" + pad2(j);
    const t = totalItems((it) => it.date === cle);
    const niv = niveauJour(t.unites);
    const sans = t.unites <= 0 && cle <= aujIso && premierIso && cle >= premierIso;
    html += '<div class="cal-jour' + (niv > 0 ? " cal-" + niv : sans ? " cal-sans" : "") + '" title="' + dateFr(cle) +
      (t.unites > 0 ? " : " + fmt1(t.unites) + " unité" + (t.unites >= 2 ? "s" : "") + " · " + fmt2(t.cout) + " €" : sans ? " : sans consommation" : "") + '">' +
      "<b>" + j + "</b>" + (t.unites > 0 ? "<span>" + fmt1(t.unites) + "</span>" : sans ? '<span class="cal-check">✓</span>' : "") + "</div>";
  }
  document.getElementById("cal-grille").innerHTML = html;
  const tot = totauxMois(ref.an, ref.mois);
  document.getElementById("cal-unites").textContent = fmt1(tot.unites) + " unités";
  document.getElementById("cal-cout").textContent = fmt2(tot.cout) + " €";
}

function naviguerMois(delta) {
  const auj = new Date();
  const ref = moisCal || { an: auj.getFullYear(), mois: auj.getMonth() };
  const d = new Date(ref.an, ref.mois + delta, 1);
  moisCal = { an: d.getFullYear(), mois: d.getMonth() };
  rendreCalendrier();
}

/* ---------- Navigation ---------- */

function allerVue(vue) {
  vueActive = vue;
  for (const v of ["conso", "ajouter", "stats", "calendrier"]) {
    document.getElementById("vue-" + v).classList.toggle("cachee", v !== vue);
  }
  for (const b of document.querySelectorAll(".nav button")) b.classList.toggle("act", b.dataset.vue === vue);
  if (vue === "conso") rendreConso();
  if (vue === "stats") rendreStats();
  if (vue === "calendrier") rendreCalendrier();
}

/* ---------- Export et import ---------- */

function enveloppe() {
  return { app: APP, version: APPV, date: new Date().toISOString(), donnees: state };
}

function exporterSauvegarde() {
  const blob = new Blob([JSON.stringify(enveloppe(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "sauvegarde-suivi-alcool.json";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Sauvegarde exportée.");
}

function importerSauvegarde(texte) {
  const data = JSON.parse(texte);
  const donnees = data && data.donnees !== undefined ? data.donnees : data;
  if (!donnees || typeof donnees !== "object" || !Array.isArray(donnees.items)) { toast("Fichier illisible."); return; }
  if (!confirm("L'import remplace les données actuelles de cet appareil. Continuer ?")) return;
  state = {
    items: donnees.items,
    prix: Object.assign(prixDefaut(), donnees.prix || {}),
    profil: donnees.profil === "femme" ? "femme" : "homme",
    objectif: donnees.objectif > 0 ? donnees.objectif : null,
  };
  sauvegarder();
  rendreConso();
  remplirReglages();
  toast("Sauvegarde importée.");
}

/* ---------- Synchronisation GitHub (standard commun) ---------- */

function configGhDefaut() {
  return { owner: "", repo: "", file: FICHIER_DEFAUT, token: "", pullOpen: false, saveAuto: true, dernierSha: null, dernierContenu: null };
}

function ghConfig() {
  try {
    const v = JSON.parse(localStorage.getItem(GH_KEY));
    return Object.assign(configGhDefaut(), v || {});
  } catch (e) { return configGhDefaut(); }
}

function ghSauverConfig(c) { localStorage.setItem(GH_KEY, JSON.stringify(c)); }

function lireChampsGh() {
  const c = ghConfig();
  c.owner = document.getElementById("gh-proprio").value.trim();
  c.repo = document.getElementById("gh-depot").value.trim();
  c.file = document.getElementById("gh-fichier").value.trim() || FICHIER_DEFAUT;
  c.token = document.getElementById("gh-jeton").value.trim();
  c.pullOpen = document.getElementById("gh-auto").checked;
  c.saveAuto = document.getElementById("gh-sauvegarde-auto").checked;
  ghSauverConfig(c);
}

function remplirChampsGh() {
  const c = ghConfig();
  document.getElementById("gh-proprio").value = c.owner;
  document.getElementById("gh-depot").value = c.repo;
  document.getElementById("gh-fichier").value = c.file;
  document.getElementById("gh-jeton").value = c.token;
  document.getElementById("gh-auto").checked = !!c.pullOpen;
  document.getElementById("gh-sauvegarde-auto").checked = c.saveAuto !== false;
}

function b64e(t) {
  const u = new TextEncoder().encode(t);
  let s = "";
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}

function b64d(t) {
  const b = atob(t);
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return new TextDecoder().decode(u);
}

function statutGh(msg) {
  const el = document.getElementById("gh-statut");
  el.textContent = msg;
  el.classList.remove("cachee");
}

async function ghRecuperer(auto) {
  const c = ghConfig();
  if (!c.owner || !c.repo || !c.token) { if (!auto) statutGh("Renseignez le propriétaire, le dépôt et le jeton."); return; }
  try {
    const r = await fetch("https://api.github.com/repos/" + c.owner + "/" + c.repo + "/contents/" + encodeURIComponent(c.file), {
      headers: { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json" },
    });
    if (r.status === 404) { if (!auto) statutGh("Fichier introuvable : envoyez d'abord une sauvegarde."); return; }
    if (!r.ok) { if (!auto) statutGh("Échec de récupération (HTTP " + r.status + ")."); return; }
    const j = await r.json();
    if (auto && j.sha === c.dernierSha) return;
    const donnees = JSON.parse(b64d(j.content));
    const d = donnees && donnees.donnees !== undefined ? donnees.donnees : donnees;
    if (!d || typeof d !== "object" || !Array.isArray(d.items)) { if (!auto) statutGh("Sauvegarde illisible."); return; }
    state = {
      items: d.items,
      prix: Object.assign(prixDefaut(), d.prix || {}),
      profil: d.profil === "femme" ? "femme" : "homme",
      objectif: d.objectif > 0 ? d.objectif : null,
    };
    sauvegarder();
    c.dernierSha = j.sha;
    c.dernierContenu = j.content;
    ghSauverConfig(c);
    rendreConso();
    remplirReglages();
    if (!auto) statutGh("Sauvegarde récupérée (" + state.items.length + " consommations).");
  } catch (e) {
    if (!auto) statutGh("Échec de récupération : vérifiez la connexion et le jeton.");
  }
}

async function ghEnvoyer(auto) {
  const c = ghConfig();
  if (!c.owner || !c.repo || !c.token) { if (!auto) statutGh("Renseignez le propriétaire, le dépôt et le jeton."); return; }
  if (auto && c.saveAuto === false) return;
  const contenu = b64e(JSON.stringify(state, null, 2));
  if (auto && c.dernierContenu === contenu) return;
  try {
    let sha = null;
    const r = await fetch("https://api.github.com/repos/" + c.owner + "/" + c.repo + "/contents/" + encodeURIComponent(c.file), {
      headers: { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json" },
    });
    if (r.ok) { const j = await r.json(); sha = j.sha; }
    const put = await fetch("https://api.github.com/repos/" + c.owner + "/" + c.repo + "/contents/" + encodeURIComponent(c.file), {
      method: "PUT",
      headers: { Authorization: "Bearer " + c.token, Accept: "application/vnd.github+json" },
      body: JSON.stringify({
        message: "Sauvegarde " + APP + " " + APPV + " (" + new Date().toISOString() + ")",
        content: contenu,
        sha: sha,
      }),
    });
    if (!put.ok) { if (!auto) statutGh("Échec d'envoi (HTTP " + put.status + ")."); return; }
    const pj = await put.json();
    c.dernierSha = pj.content ? pj.content.sha : sha;
    c.dernierContenu = contenu;
    ghSauverConfig(c);
    if (!auto) statutGh("Sauvegarde envoyée.");
  } catch (e) {
    if (!auto) statutGh("Échec d'envoi : vérifiez la connexion et le jeton.");
  }
}

/* ---------- Indicateur hors ligne ---------- */

function majEtatConnexion() {
  const el = document.getElementById("pied-connexion");
  if (el) el.style.display = navigator.onLine ? "none" : "inline";
}

/* ---------- Carte « Mise à jour effectuée » ---------- */

async function majCarte() {
  let cible = "nouvelle version";
  let notes = "Rechargez l'application pour appliquer la mise à jour.";
  try {
    const r = await fetch("sw.js?v=" + Date.now());
    const t = await r.text();
    const cache = /CACHE\s*=\s*"([^"]+)"/.exec(t);
    if (cache) { const v = /([0-9]+\.[0-9]+\.[0-9]+)/.exec(cache[1]); if (v) cible = v[1]; }
    const nt = /NOTES\s*=\s*"([^"]*)"/.exec(t);
    if (nt) notes = nt[1];
  } catch (e) { /* hors ligne : texte de repli */ }
  document.getElementById("upFrom").textContent = APPV;
  document.getElementById("upTo").textContent = cible;
  document.getElementById("upNotes").textContent = notes;
  document.getElementById("upCard").style.display = "flex";
}

/* ---------- Réglages ---------- */

function remplirReglages() {
  remplirChampsGh();
  document.getElementById("profil").value = state.profil;
  document.getElementById("objectif").value = state.objectif > 0 ? String(state.objectif) : "";
  for (const t of TYPES) {
    const el = document.getElementById("prix-" + t.id);
    if (el) el.value = String(state.prix[t.id] !== undefined ? state.prix[t.id] : t.prix);
  }
}

function lireReglages() {
  lireChampsGh();
  state.profil = document.getElementById("profil").value === "femme" ? "femme" : "homme";
  const obj = Number(document.getElementById("objectif").value);
  state.objectif = obj > 0 ? obj : null;
  for (const t of TYPES) {
    const el = document.getElementById("prix-" + t.id);
    if (el) {
      const v = Number(el.value);
      if (v >= 0) state.prix[t.id] = v;
    }
  }
  sauvegarder();
}

function ouvrirReglages() {
  remplirReglages();
  document.getElementById("apropos").textContent = APP + " · version " + APPV + " · application web progressive.";
  document.getElementById("modal-reglages").classList.add("open");
}

function fermerReglages() {
  lireReglages();
  document.getElementById("modal-reglages").classList.remove("open");
}

/* ---------- Événements ---------- */

function brancherEvenements() {
  document.getElementById("btn-reglages").onclick = ouvrirReglages;
  document.getElementById("btn-fermer-reglages").onclick = fermerReglages;
  document.getElementById("modal-reglages").addEventListener("click", (e) => { if (e.target.id === "modal-reglages") fermerReglages(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermerReglages(); });

  for (const b of document.querySelectorAll("#choix-theme button")) {
    b.onclick = () => { themeMode = b.dataset.themePref; localStorage.setItem(THEME_KEY, themeMode); appliquerTheme(); };
  }

  for (const b of document.querySelectorAll(".nav button")) b.onclick = () => allerVue(b.dataset.vue);

  for (const b of document.querySelectorAll("[data-periode]")) b.onclick = () => { periodeStats = b.dataset.periode; rendreStats(); };
  for (const b of document.querySelectorAll("[data-metrique]")) b.onclick = () => { metriqueStats = b.dataset.metrique; rendreStats(); };

  document.getElementById("cal-moins").onclick = () => naviguerMois(-1);
  document.getElementById("cal-plus").onclick = () => naviguerMois(1);

  document.getElementById("liste-conso").addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-action]") : null;
    if (!btn) return;
    const carte = btn.closest(".conso");
    if (!carte) return;
    if (btn.dataset.action === "modifier") modifierConso(carte.getAttribute("data-id"));
    else if (btn.dataset.action === "repeter") repeterConso(carte.getAttribute("data-id"));
    else if (btn.dataset.action === "supprimer") supprimerConso(carte.getAttribute("data-id"));
  });

  document.getElementById("f-type").addEventListener("change", () => {
    remplirContenances();
    document.getElementById("f-degre").value = String(typeParId(document.getElementById("f-type").value).degre);
  });
  document.getElementById("f-cl").addEventListener("change", () => { majChampLibre(); remplirPresels(); });
  document.getElementById("presels").addEventListener("click", (e) => {
    const v = e.target && e.target.dataset ? e.target.dataset.preset : null;
    if (!v) return;
    document.getElementById("f-cl").value = v;
    majChampLibre();
    remplirPresels();
  });
  document.getElementById("btn-valider").onclick = soumettreConso;
  document.getElementById("btn-annuler").onclick = () => { editionId = null; remplirFormulaire(null); allerVue("conso"); };

  document.getElementById("btn-gh-envoyer").onclick = () => ghEnvoyer(false);
  document.getElementById("btn-gh-recuperer").onclick = () => ghRecuperer(false);
  for (const id of ["gh-proprio", "gh-depot", "gh-fichier", "gh-jeton"]) {
    document.getElementById(id).addEventListener("change", lireChampsGh);
  }
  document.getElementById("gh-auto").addEventListener("change", lireChampsGh);
  document.getElementById("gh-sauvegarde-auto").addEventListener("change", lireChampsGh);

  document.getElementById("btn-export").onclick = exporterSauvegarde;
  document.getElementById("btn-import").addEventListener("change", (ev) => {
    const f = ev.target && ev.target.files && ev.target.files[0];
    if (!f) return;
    const fr = new FileReader();
    fr.onload = () => { importerSauvegarde(String(fr.result)); ev.target.value = ""; };
    fr.readAsText(f);
  });

  document.getElementById("btn-raz").onclick = () => {
    if (!confirm("Toutes les données et réglages de cet appareil seront définitivement effacés. Continuer ?")) return;
    localStorage.removeItem(DATA_KEY);
    localStorage.removeItem(GH_KEY);
    state = { items: [], prix: prixDefaut(), profil: "homme", objectif: null };
    editionId = null;
    sauvegarder();
    remplirFormulaire(null);
    rendreConso();
    toast("Données effacées.");
  };

  document.getElementById("upLater").onclick = () => { document.getElementById("upCard").style.display = "none"; };
  document.getElementById("upBtn").onclick = () => location.reload();

  window.addEventListener("online", () => { majEtatConnexion(); toast("Connexion rétablie."); });
  window.addEventListener("offline", () => { majEtatConnexion(); toast("Connexion perdue. Les saisies restent enregistrées sur cet appareil."); });
}

/* ---------- Amorçage ---------- */

chargerDonnees();
appliquerTheme();
remplirTypes();
remplirContenances();
remplirFormulaire(null);
brancherEvenements();
majEtatConnexion();
document.getElementById("pied-version").textContent = APP + " · version " + APPV;

/* Vue demandée par l'URL (raccourcis d'application). */
(function () {
  const p = new URLSearchParams(location.search);
  const vue = p.get("vue");
  if (vue === "ajouter" || vue === "stats" || vue === "calendrier") vueActive = vue;
})();
allerVue(vueActive);

/* Récupération automatique à l'ouverture si l'option est cochée. */
(async () => {
  try {
    const c = ghConfig();
    if (c.pullOpen && c.token) await ghRecuperer(true);
  } catch (e) { /* silencieux */ }
})();

/* Sauvegarde GitHub automatique toutes les 5 minutes si l'option est cochée. */
setInterval(() => { ghEnvoyer(true); }, 300000);
document.addEventListener("visibilitychange", () => { if (document.hidden) ghEnvoyer(true); });

/* Service worker et carte de mise à jour. */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js?v=" + APPV).then((reg) => {
    reg.addEventListener("updatefound", () => {
      const n = reg.installing;
      if (!n) return;
      n.addEventListener("statechange", () => {
        if (n.state === "installed" && navigator.serviceWorker.controller) majCarte();
      });
    });
  }).catch(() => {});
}
