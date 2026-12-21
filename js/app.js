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
/* v1.0.6 : harmonisation et suivi enrichi : assistant IA (Mistral AI ou
   Gemini), export CSV et calendrier (.ics), bilan hebdomadaire par
   notification, alerte de seuil proche, journées sans alcool déclarées,
   badges de jalons (7, 30, 90 jours), tendance sur quatre semaines et
   jour le plus fréquent, vue annuelle des douze mois, prix réellement
   payé en option, suppression avec annulation, seuils personnalisés et
   premier jour de la semaine paramétrable (lundi ou dimanche). */
/* v1.0.29 : champ libre déclencheur au formulaire, sous le contexte :
   ce qui a mené à la consommation (fin de journée, invitation, stress),
   facultatif, mémorisé avec la consommation, conservé à la correction et
   copié par Répéter ; il s'affiche dans le bandeau de la carte du journal
   et dans le résumé du jour du calendrier, sans entrer dans les
   statistiques (donnée libre, non catégorisée). */
/* v1.1.0 : passage à la série 1.1 : chaque nouvelle mise à jour incrémente
   désormais le deuxième chiffre de la version. */
/* v1.1.1 : uniformisation visuelle avec les trois autres applications :
   palette du référentiel (textes, surfaces translucides, en-tête et
   bandeau), halo d'arrière-plan, bouton principal et bouton danger
   unifiés, compteurs en dégradé, champs de saisie au standard (rayon,
   densité, focus visible), flou des modales, toast repositionné et
   navigation latérale sur grand écran (feuille de style seule,
   aucune logique modifiée). */
/* v1.1.2 : déclaration color-scheme dans la feuille de style (sombre à
   la racine, claire au thème clair) : les contrôles natifs du
   navigateur, barres de défilement et champs de date, suivent le thème
   affiché, comme dans les trois autres applications. */
/* v1.1.3 : thème sombre par défaut au premier lancement, aligné sur les
   trois autres applications ; le réglage enregistré (clair, sombre ou
   système) reste respecté. */
/* v1.1.4 : en-tête des groupes du journal sur deux lignes nettes
   (feuille de style seule) : le titre garde le chevron à sa droite et
   le résumé occupe toute la largeur de la tuile, sans coupure au
   milieu des montants sur petit écran. */
/* v1.1.5 : icônes au gabarit de la famille : fond radial sombre plein
   cadre (standard Collection Vinyles), verre à pied blanc conservé,
   workflow de génération complété du déclenchement manuel. */
/* v1.1.6 : statistiques : la vue s'ouvre par défaut sur le mois ; les
   boutons de période conservent la bascule vers la semaine et l'année,
   le seuil et l'objectif hebdomadaires restant affichés en vue semaine. */
/* v1.1.7 : icônes : la trame couleur de la famille s'applique au symbole :
   le bol du verre à pied prend le dégradé d'accent violet (#a78bfa →
   #6d5ae0, standard Collection Vinyles), contour, vague, tige et base
   blancs conservés ; les icônes PNG sont régénérées par le workflow. */
/* v1.1.8 : le champagne rejoint les types d'alcool (degré usuel 12 %,
   contenances de la flûte à la bouteille, prix moyen réglable comme
   les autres) ; moments de la journée : les consommations entre
   11 h 30 et 15 h sont comptées au moment Midi, entre le matin et
   l'après-midi. */
/* v1.1.9 : le Journal harmonise les espacements verticaux entre les
   tuiles et additionne les unités affichées sur les cartes (une décimale)
   dans ses totaux quotidiens, hebdomadaires et par groupe, afin que les
   résumés soient vérifiables ligne par ligne. Les autres vues conservent
   leur calcul exact. */
/* v1.1.10 : le résumé hebdomadaire du Journal affiche le nombre total
   de verres consommés sur la période, calculé à partir des quantités
   saisies, et non le nombre de lignes de consommation. */
/* v1.0.28 : journal regroupé par semaine : les consommations de chaque
   semaine (lundi à dimanche, la plus récente en tête) sont regroupées
   sous un en-tête résumé (dates, nombre de consommations, unités et
   coût) ; chaque groupe est replié par défaut, l'en-tête bascule
   l'affichage des saisies individuelles sans re-rendu, l'état ouvert
   est conservé d'un rendu à l'autre et les cartes restent rendues dans
   le DOM pour garder les actions déléguées liées. */
/* v1.0.27 : espacement standard dans la vue Journal : 14 px entre tous
   les blocs (filtres, mini-stats, motivation, tuile de journée sans
   alcool, cartes de consommation), la tuile de déclaration ne colle plus
   aux consommations voisines et les cartes ne se resserrent pas. */
/* v1.0.26 : les légendes des anneaux de répartition (type et contexte)
   passent à une colonne : le libellé sur une ligne, la valeur juste
   dessous, plus aucun chevauchement avec un libellé long comme
   Cadre professionnel. */
/* v1.0.25 : nouveau menu Conseil entre Calendrier et IA : un conseil
   pour réduire sa consommation d'alcool ou découvrir un bienfait de
   la réduction, renouvelé chaque jour, avec un bouton pour en afficher
   un autre immédiatement. */
/* v1.0.24 : la liste des contextes est refondue : Cadre professionnel,
   En famille, Entre amis, Fête et Stress ; « Sans contexte précisé »
   reste le choix par défaut, et les consommations anciennes étiquetées
   Repas restent affichées telles quelles. */
/* v1.0.23 : le journal range automatiquement les consommations dans
   l'ordre chronologique ; une consommation non horodatée par
   l'utilisateur est rangée selon l'horodatage de sa déclaration. */
/* v1.0.22 : le menu Ajouter adopte l'icône de la collection de vinyles
   (cercle et signe plus) ; les statistiques gagnent un anneau de
   répartition par contexte, à la suite de l'anneau par type. */
/* v1.0.21 : le contexte de consommation gagne le choix Professionnel,
   au formulaire comme dans les statistiques. */
/* v1.0.20 : heure de consommation et contexte facultatifs au formulaire
   (affichés dans le bandeau du journal), statistiques par moment de la
   journée et par contexte, et calendrier cliquable : un jour ouvre le
   résumé détaillé de la journée. */
/* v1.0.19 : heure de saisie intégrée au bandeau des consommations du journal :
   mémorisée à la création ("HH:MM", heure locale), conservée à la correction,
   affichée en « saisie à HH h MM » à la suite de la date ; les consommations
   antérieures à cette version n'en ont pas et n'affichent rien. */
/* v1.0.18 : suppression de la rangée de badges de jalons (7, 30 et 90 jours
   sans alcool) de la vue Journal : confondue avec une seconde barre de
   filtres inopérante, elle n'apportait plus d'information distincte du
   record affiché dans le bloc motivation. */
/* v1.0.17 : espacement vertical entre la barre de filtres du journal et les
   mini-statistiques : la barre en tête de vue porte une marge basse de
   14 px, elle ne reste plus collée aux statistiques. */
/* v1.0.16 : correctif du service worker : l'ouverture de l'application
   recharge la page à jour depuis le réseau (détection de navigation par
   request.mode, le test de chemin ne couvrait pas le sous-dossier Pages),
   garantissant une vue Journal conforme à la version publiée, barre unique. */
/* v1.0.15 : barre de filtres du journal déplacée en tête de la vue (avant
   les mini-statistiques), comme le sélecteur de période du menu Stats :
   unique barre de période du journal, conforme à la charte des sélecteurs. */
/* v1.0.14 : journal doté de filtres de période (7, 30 ou 90 jours, ou tout
   l'historique) : la liste se limite aux consommations des N derniers jours
   (borne incluse), avec un message dédié quand la période est vide. */
/* v1.0.13 : statistiques, seuils de repère OMS présentés dans une tuile
   (carte comparatif) alignée sur les cartes du menu Stats. */
/* v1.0.12 : graphique cumulé retravaillé : échelle en ordonnée adaptée au
   maximum de la courbe (finer gradation), le seuil de repère n'étire plus
   l'échelle ; la ligne de seuil et la ligne d'objectif ne sont tracées que
   lorsqu'elles tiennent dans l'échelle. */
/* v1.0.11 : graphiques des statistiques (cumul et répartition) agrandis
   en hauteur pour une meilleure lisibilité. */
/* v1.0.10 : onglet IA du bandeau affiché uniquement lorsqu'une clé API est
   renseignée dans les Réglages ; le raccourci d'application sans clé
   retombe sur le journal. */
/* v1.0.9 : statistiques complétées d'un graphique de répartition par type
   d'alcool (anneau avec légende) sur la période active, en unités ou
   en euros. */
/* v1.0.8 : bouton Importer une sauvegarde aligné visuellement sur les autres
   boutons de sauvegarde : rangée de type bouton identique aux trois exports,
   champ fichier masqué déclenché par programmation. */
/* v1.0.7 : correction du bouton Importer une sauvegarde : les boîtes de
   dialogue natives (confirm) ne s'affichent pas dans une application
   installée sur certains appareils, l'import était silencieusement
   abandonné ; fenêtre de confirmation interne (import et
   réinitialisation), message explicite en cas de fichier invalide et
   champ fichier réarmé d'emblée pour permettre une seconde sélection. */

const APP = "Suivi consommation alcool";
/* v1.1.13 : bouton d'ajout principal du Journal aligné sur Notion. */
/* v1.1.14 : bloc KPI responsive aligné sur Notion dans le Journal. */
/* v1.1.15 : pleine largeur de toutes les vues alignée sur Notion. */
/* v1.1.16 : tuiles alignées sur les couleurs finales de Notion. */
const APPV = "1.1.16";
const DATA_KEY = "suivi-alcool-v1";
const THEME_KEY = "suivi-alcool-theme";
const GH_KEY = "suivi-alcool-gh";
const IA_KEY = "suivi-alcool-ia";
const FICHIER_DEFAUT = "suivi-alcool.json";

/* ---------- Types d'alcool, contenances, prix moyens ---------- */

/* Prix moyen par litre (EUR) : coût d'une consommation = prix du type x contenance.
   Chaque prix est ajustable dans les Réglages. */
const TYPES = [
  { id: "biere", nom: "Bière", degre: 5, contenances: [25, 33, 50, 75], prix: 12 },
  { id: "vin", nom: "Vin", degre: 12, contenances: [10, 12, 15, 75], prix: 30 },
  { id: "champagne", nom: "Champagne", degre: 12, contenances: [10, 12, 15, 75], prix: 45 },
  { id: "spiritueux", nom: "Spiritueux", degre: 40, contenances: [2, 4, 7, 70], prix: 125 },
  { id: "cidre", nom: "Cidre", degre: 5, contenances: [25, 33, 50], prix: 10 },
  { id: "cocktail", nom: "Cocktail", degre: 20, contenances: [10, 15, 20], prix: 60 },
  { id: "autre", nom: "Autre", degre: 10, contenances: [10, 25, 33, 50], prix: 15 },
];

/* Palette de la répartition par type (v1.0.9) : une couleur par type, dans l'ordre de TYPES. */
const COULEURS_REPART = ["#8b5cf6", "#22c55e", "#d4af37", "#eab308", "#f97316", "#38bdf8", "#f472b6"];

function typeParId(id) {
  for (const t of TYPES) if (t.id === id) return t;
  return TYPES[TYPES.length - 1];
}

/* Présélections usuelles (v1.0.5) : noms courants des contenances
   proposées par type, pour accélérer la saisie. */
const PRESETS = {
  biere: { 25: "Demi", 50: "Pinte" },
  vin: { 12: "Verre", 75: "Bouteille" },
  champagne: { 12: "Flûte", 75: "Bouteille" },
  spiritueux: { 4: "Shot", 70: "Bouteille" },
  cidre: { 25: "Demi", 50: "Pinte" },
  cocktail: { 15: "Verre" },
  autre: {},
};

/* Contextes de consommation (v1.0.20, liste refondue en v1.0.24) :
   étiquette facultative du formulaire, pour repérer les situations
   associées à ses consommations. Les consommations anciennes étiquetées
   Repas (choix retiré en v1.0.24) restent affichées telles quelles. */
const CONTEXTES = { professionnel: "Cadre professionnel", famille: "En famille", soiree: "Entre amis", fete: "Fête", stress: "Stress" };
function libelleContexte(c) { return CONTEXTES[c] || (c === "repas" ? "Repas" : String(c || "")); }

/* Palette des contextes (v1.0.22) : une couleur par contexte, pour
   l'anneau de répartition des statistiques. */
const COULEURS_CONTEXTE = { professionnel: "#38bdf8", famille: "#22c55e", soiree: "#8b5cf6", fete: "#eab308", stress: "#f97316" };

/* Seuils de repère d'alcoolisation (OMS) : unités d'alcool par jour et par
   semaine au-delà desquels la consommation devient à risque. */
const SEUILS = { homme: { jour: 3, semaine: 21 }, femme: { jour: 2, semaine: 14 } };

/* Seuil actif du profil courant (v1.0.6) : repères OMS par défaut, ou
   seuils personnalisés si le profil « perso » est choisi dans les Réglages. */
function seuilActif() {
  if (state.profil === "perso" && state.seuils && state.seuils.jour > 0 && state.seuils.semaine > 0) {
    return { jour: state.seuils.jour, semaine: state.seuils.semaine };
  }
  return SEUILS[state.profil === "femme" ? "femme" : "homme"];
}

/* Premier jour de la semaine paramétrable (v1.0.6) : lundi par défaut. */
const JOURS_SEMAINE = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
function debutSemaineDimanche() { return state.debutSemaine === "dimanche"; }
function entetesSemaine() { return debutSemaineDimanche() ? ["S", "L", "M", "M", "J", "V", "S"] : ["L", "M", "M", "J", "V", "S", "D"]; }

/* Date ISO du premier jour de la semaine civile en cours. */
function debutSemaineIso() {
  const d = new Date();
  const dec = debutSemaineDimanche() ? d.getDay() : (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dec);
  return isoDate(d);
}

/* v1.0.28 : date ISO du premier jour de la semaine civile contenant la
   date donnée (lundi par défaut, dimanche selon le réglage de
   l'application) ; regroupement du journal par semaine. */
function debutSemaineDe(iso) {
  const d = new Date(iso + "T12:00");
  const dec = debutSemaineDimanche() ? d.getDay() : (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dec);
  return isoDate(d);
}

/* Unité d'alcool = 10 g d'alcool pur ; densité de l'éthanol 0,789 g/ml. */
function unitesPour(cl, degre, qte) {
  return (qte || 1) * cl * (degre / 100) * 0.789;
}

/* ---------- État ---------- */

var state = { items: [], prix: {}, profil: "homme", objectif: null, seuils: null, debutSemaine: "lundi", jourSans: [], bilanAuto: true };
let vueActive = "conso";
var editionId = null;
var moisCal = null;
let periodeStats = "mois";
let metriqueStats = "unites";

function prixDefaut() {
  const p = {};
  for (const t of TYPES) p[t.id] = t.prix;
  return p;
}

/* Reconstruction complète de l'état depuis des données sauvegardées,
   locales ou distantes (v1.0.6 : champs étendus, valeurs par défaut sûres). */
function etatDepuis(v) {
  return {
    items: Array.isArray(v.items) ? v.items : [],
    prix: Object.assign(prixDefaut(), v.prix || {}),
    profil: v.profil === "femme" ? "femme" : v.profil === "perso" ? "perso" : "homme",
    objectif: v.objectif > 0 ? v.objectif : null,
    seuils: v.seuils && v.seuils.jour > 0 && v.seuils.semaine > 0 ? { jour: Number(v.seuils.jour), semaine: Number(v.seuils.semaine) } : null,
    debutSemaine: v.debutSemaine === "dimanche" ? "dimanche" : "lundi",
    jourSans: Array.isArray(v.jourSans) ? v.jourSans.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)) : [],
    bilanAuto: v.bilanAuto === false ? false : true,
  };
}

function chargerDonnees() {
  try {
    const v = JSON.parse(localStorage.getItem(DATA_KEY));
    if (v && typeof v === "object" && Array.isArray(v.items)) state = etatDepuis(v);
  } catch (e) { /* stockage illisible : repli silencieux sur l'état vide */ }
}

function sauvegarder() { localStorage.setItem(DATA_KEY, JSON.stringify(state)); }

/* Coût d'une consommation : prix réellement payé si renseigné (v1.0.6),
   sinon prix moyen du litre du type. */
function coutPour(item) {
  if (item && item.prixPaye > 0) return item.prixPaye;
  const p = state.prix[item.type] !== undefined ? state.prix[item.type] : typeParId(item.type).prix;
  return (item.qte || 1) * item.cl / 100 * p;
}

/* ---------- Thème ---------- */

let themeMode = localStorage.getItem(THEME_KEY) || "dark";

function appliquerTheme() {
  const clair = themeMode === "light" || (themeMode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.setAttribute("data-theme", clair ? "light" : "dark");
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute("content", clair ? "#f2f3f8" : "#0b0d14");
  for (const b of document.querySelectorAll("#choix-theme button")) b.classList.toggle("act", b.dataset.themePref === themeMode);
  const rapid = document.getElementById("btn-theme-rapid");
  if (rapid) {
    const label = clair ? "Activer le thème sombre" : "Activer le thème clair";
    rapid.title = label;
    rapid.setAttribute("aria-label", label);
  }
}

/* ---------- Toast ---------- */

function toast(msg) {
  const t = document.getElementById("toast");
  t.innerHTML = "";
  t.textContent = msg;
  t.classList.remove("action");
  t.classList.add("open");
  clearTimeout(toast._h);
  toast._h = setTimeout(() => t.classList.remove("open"), 2600);
}

/* Toast avec action (v1.0.6) : message et bouton (annulation de suppression). */
function toastAnnulable(msg, libelle, action) {
  const t = document.getElementById("toast");
  t.innerHTML = "";
  const s = document.createElement("span");
  s.textContent = msg;
  t.appendChild(s);
  const b = document.createElement("button");
  b.textContent = libelle;
  b.onclick = () => {
    clearTimeout(toast._h);
    t.classList.remove("open");
    t.classList.remove("action");
    t.innerHTML = "";
    action();
  };
  t.appendChild(b);
  t.classList.add("open");
  t.classList.add("action");
  clearTimeout(toast._h);
  toast._h = setTimeout(() => { t.classList.remove("open"); t.classList.remove("action"); t.innerHTML = ""; }, 5000);
}

/* Fenêtre de confirmation interne (v1.0.7) : remplace les boîtes natives,
   muettes dans une application installée sur certains appareils (iOS). */
var confirmResolue = null;

function confirmerInterne(titre, texte) {
  return new Promise((res) => {
    confirmResolue = res;
    document.getElementById("confirm-titre").textContent = titre;
    document.getElementById("confirm-texte").textContent = texte;
    document.getElementById("modal-confirm").classList.add("open");
  });
}

function fermerConfirm(valeur) {
  const m = document.getElementById("modal-confirm");
  if (!m.classList.contains("open")) return;
  m.classList.remove("open");
  if (confirmResolue) { confirmResolue(valeur); confirmResolue = null; }
}

/* ---------- Dates ---------- */

function pad2(n) { return n < 10 ? "0" + n : String(n); }

/* Heure de saisie (v1.0.19) : heure locale mémorisée à la création d'une
   consommation, conservée lors d'une correction, affichée dans le bandeau
   de la carte du journal (les consommations plus anciennes en sont
   dépourvues et n'affichent rien). */
function heureSaisie() { const d = new Date(); return pad2(d.getHours()) + ":" + pad2(d.getMinutes()); }
function heureFr(hm) { const p = String(hm || "").split(":"); return p.length === 2 ? p[0] + " h " + p[1] : String(hm || ""); }

/* Moment de la journée (v1.0.20, moment Midi ajouté en v1.1.8) : matin
   avant 11 h 30, midi de 11 h 30 à 15 h (consommations du déjeuner),
   après-midi jusqu'à 18 h, soirée à partir de 18 h ; null si l'heure
   est absente. */
function momentJour(hm) {
  const p = String(hm || "").split(":");
  const h = Number(p[0]);
  if (!(h >= 0 && h <= 23)) return null;
  const t = h * 60 + Number(p[1] || 0);
  return t < 690 ? "Matin" : t <= 900 ? "Midi" : t < 1080 ? "Après-midi" : "Soirée";
}
function isoDate(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function dateFr(iso) { const p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso || ""); }

/* ---------- Consommations ---------- */

function unitesItem(item) { return unitesPour(item.cl, item.degre, item.qte); }

/* v1.1.9 : valeur exactement telle qu'elle est affichée sur une carte du
   Journal. Les totaux du Journal l'additionnent pour éviter qu'un résumé
   ne semble faux lorsqu'on additionne les lignes affichées. */
function unitesJournal(item) { return Number(unitesItem(item).toFixed(1)); }

function totalItems(filtre, pourJournal) {
  let u = 0, c = 0;
  for (const it of state.items) {
    if (!filtre(it)) continue;
    u += pourJournal ? unitesJournal(it) : unitesItem(it);
    c += coutPour(it);
  }
  return { unites: u, cout: c };
}

function consoDuJour(pourJournal) { const auj = isoDate(new Date()); return totalItems((it) => it.date === auj, pourJournal); }
/* Semaine civile en cours (v1.0.6) : du premier jour de la semaine
   paramétrable à aujourd'hui. */
function consoSemaine(pourJournal) {
  const debut = debutSemaineIso();
  const auj = isoDate(new Date());
  return totalItems((it) => it.date >= debut && it.date <= auj, pourJournal);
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
    document.getElementById("f-prix").value = item.prixPaye > 0 ? String(item.prixPaye) : "";
  } else {
    document.getElementById("f-cl-libre").value = "";
    document.getElementById("f-degre").value = String(TYPES[0].degre);
    document.getElementById("f-qte").value = "1";
    document.getElementById("f-prix").value = "";
  }
  /* v1.0.20 : heure de consommation et contexte facultatifs. */
  document.getElementById("f-heure").value = item && item.heure ? item.heure : "";
  document.getElementById("f-contexte").value = item && item.contexte ? item.contexte : "";
  /* v1.0.29 : déclencheur libre, restitué à la correction. */
  document.getElementById("f-declencheur").value = item && item.declencheur ? item.declencheur : "";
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
  const prixPaye = Number(document.getElementById("f-prix").value);
  /* v1.0.20 : heure de consommation et contexte facultatifs. */
  const heureVal = /^\d{2}:\d{2}$/.test(document.getElementById("f-heure").value) ? document.getElementById("f-heure").value : null;
  const contexteVal = document.getElementById("f-contexte").value && CONTEXTES[document.getElementById("f-contexte").value] ? document.getElementById("f-contexte").value : null;
  /* v1.0.29 : déclencheur libre, texte écourté aux espaces près. */
  const declencheurVal = (document.getElementById("f-declencheur").value || "").trim() ? (document.getElementById("f-declencheur").value || "").trim() : null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast("Choisissez une date valide."); return; }
  if (!(cl > 0 && cl <= 5000)) { toast("Choisissez une contenance valide."); return; }
  if (!(degre > 0 && degre <= 90)) { toast("Choisissez un degré valide (0,5 à 90)."); return; }
  if (!(qte >= 1 && qte <= 50)) { toast("Choisissez une quantité valide."); return; }
  if (prixPaye < 0 || prixPaye > 10000) { toast("Prix payé invalide."); return; }
  if (editionId) {
    const it = state.items.find((x) => x.id === editionId);
    if (it) { it.date = date; it.type = type; it.cl = cl; it.degre = degre; it.qte = qte; it.prixPaye = prixPaye > 0 ? prixPaye : null; it.heure = heureVal; it.contexte = contexteVal; it.declencheur = declencheurVal; }
    toast("Consommation corrigée.");
  } else {
    state.items.push({ id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36), date, type, cl, degre, qte, prixPaye: prixPaye > 0 ? prixPaye : null, heure: heureVal, contexte: contexteVal, declencheur: declencheurVal, saisie: heureSaisie() });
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

/* Suppression avec annulation (v1.0.6) : la consommation est retirée
   immédiatement et rétablissable depuis le toast pendant quelques secondes. */
var derniereSupprimee = null;

function supprimerConso(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  state.items = state.items.filter((x) => x.id !== id);
  if (editionId === id) { editionId = null; remplirFormulaire(null); }
  sauvegarder();
  rendreConso();
  derniereSupprimee = { item: it };
  toastAnnulable("Consommation supprimée.", "Annuler", () => {
    if (!derniereSupprimee) return;
    state.items.push(derniereSupprimee.item);
    derniereSupprimee = null;
    sauvegarder();
    rendreConso();
    toast("Consommation rétablie.");
  });
}

/* Duplication (v1.0.5) : répète une consommation du journal en un seul
   geste, à la date du jour. */
function repeterConso(id) {
  const it = state.items.find((x) => x.id === id);
  if (!it) return;
  state.items.push({ id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36), date: isoDate(new Date()), type: it.type, cl: it.cl, degre: it.degre, qte: it.qte || 1, prixPaye: it.prixPaye > 0 ? it.prixPaye : null, contexte: it.contexte || null, declencheur: it.declencheur || null, saisie: heureSaisie() });
  sauvegarder();
  rendreConso();
  toast("Consommation répétée (aujourd'hui, " + fmt1(unitesPour(it.cl, it.degre, it.qte || 1)) + " unités).");
}

/* ---------- Rendu : journal ---------- */

/* Journée sans alcool déclarée (v1.0.6) : intention marquée pour le jour,
   tenue tant qu'aucune consommation n'est enregistrée ce jour-là. */
function jourSansDeclaree() {
  const auj = isoDate(new Date());
  return state.jourSans.indexOf(auj) >= 0;
}

function declarerJourSans() {
  const auj = isoDate(new Date());
  if (consoDuJour().unites > 0) { toast("Une consommation est déjà enregistrée aujourd'hui."); return; }
  if (state.jourSans.indexOf(auj) >= 0) return;
  state.jourSans.push(auj);
  sauvegarder();
  rendreConso();
  toast("Journée sans alcool déclarée. Continuez ainsi.");
}

/* Journées déclarées et tenues : déclarations sans consommation ce jour-là. */
function jourSansTenues() {
  const avec = datesAvecConso();
  let n = 0;
  for (const d of state.jourSans) if (!avec.has(d)) n++;
  return n;
}

function rendreJourSans() {
  const bloc = document.getElementById("bloc-jour-sans");
  const auj = isoDate(new Date());
  const avecAuj = consoDuJour().unites > 0;
  const declaree = state.jourSans.indexOf(auj) >= 0;
  if (avecAuj && declaree) {
    bloc.className = "comparatif niv-rouge";
    bloc.innerHTML = "<b>Objectif du jour non tenu</b><span>Une consommation est enregistrée aujourd'hui malgré la journée déclarée sans alcool.</span>";
  } else if (declaree) {
    bloc.className = "comparatif niv-vert";
    bloc.innerHTML = "<b>Journée sans alcool déclarée</b><span>Aucune consommation enregistrée aujourd'hui : objectif tenu pour l'instant.</span>";
  } else if (avecAuj) {
    bloc.className = "comparatif cachee";
    bloc.innerHTML = "";
  } else {
    bloc.className = "comparatif niv-neutre";
    bloc.innerHTML = "<b>Objectif du jour</b><span>Marquez votre intention : déclarer une journée sans alcool engage à n'enregistrer aucune consommation aujourd'hui.</span>" +
      '<button id="btn-jour-sans" class="btn-sec" style="margin-top:10px">Déclarer une journée sans alcool</button>';
  }
}

function echapper(t) {
  return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fmt1(n) { return n.toFixed(1).replace(".", ","); }
function fmt2(n) { return n.toFixed(2).replace(".", ","); }

/* Filtres de période du journal (v1.0.14) : "tout" par défaut, sinon le
   nombre de jours affichés (borne du jour inclus, jusqu'à N-1 jours en arrière). */
const PERIODES_JOURNAL = [["tout", "Tout"], ["7", "7 jours"], ["30", "30 jours"], ["90", "90 jours"]];
let journalPeriode = "tout";
let rechercheGlobale = "";
/* v1.0.28 : semaines dépliées du journal (clé = lundi de la semaine en
   date ISO) ; vide au démarrage, tous les groupes sont repliés, l'état
   est conservé d'un rendu à l'autre. */
const semainesOuvertes = new Set();

function majFiltresJournal() {
  const barre = document.getElementById("journal-filtres");
  if (!barre) return;
  barre.innerHTML = PERIODES_JOURNAL.map(([v, lib]) =>
    '<button type="button" data-p="' + v + '" class="' + (journalPeriode === v ? "act" : "") + '">' + lib + "</button>"
  ).join("");
}

function rendreConso() {
  majFiltresJournal();
  const jour = consoDuJour(true);
  const sem = consoSemaine(true);
  const semExacte = consoSemaine();
  document.getElementById("mini-jour").textContent = fmt1(jour.unites) + " unité" + (jour.unites >= 2 ? "s" : "");
  document.getElementById("mini-semaine").textContent = fmt1(sem.unites) + " unité" + (sem.unites >= 2 ? "s" : "");
  document.getElementById("mini-cout").textContent = fmt2(sem.cout) + " €";
  document.getElementById("mini-serie").textContent = String(serieJoursSans());
  const rec = recordJoursSans();
  document.getElementById("mot-record").textContent = "Record : " + rec + (rec > 1 ? " jours" : " jour");
  document.getElementById("mot-7j").textContent = joursSans7() + "/7";
  /* Alerte de seuil (v1.0.6) : bandeau à partir de 80 % du seuil hebdomadaire. */
  const seuils = seuilActif();
  const alerte = document.getElementById("alerte-seuil");
  if (semExacte.unites >= seuils.semaine * 0.8) {
    alerte.className = "alerte " + (semExacte.unites >= seuils.semaine ? "niv-rouge" : "niv-orange");
    alerte.innerHTML = semExacte.unites >= seuils.semaine
      ? "<b>Seuil de repère dépassé</b><span>" + fmt1(semExacte.unites) + " unités cette semaine, seuil à " + fmtAxe(seuils.semaine) + ".</span>"
      : "<b>Attention : seuil proche</b><span>" + fmt1(semExacte.unites) + " unités cette semaine, seuil à " + fmtAxe(seuils.semaine) + ".</span>";
  } else {
    alerte.className = "alerte cachee";
    alerte.innerHTML = "";
  }
  /* Journée sans alcool déclarée (v1.0.6). */
  rendreJourSans();
  const liste = document.getElementById("liste-conso");
  /* v1.0.14 : filtrage de la liste selon la période choisie, aujourd'hui compris. */
  let visibles = state.items;
  if (rechercheGlobale) {
    const q = rechercheGlobale.toLowerCase();
    visibles = visibles.filter((it) => [
      it.date, it.heure || "", typeParId(it.type).nom, it.contexte ? libelleContexte(it.contexte) : "",
      it.declencheur || "", String(it.cl), String(it.degre), String(it.qte || 1)
    ].join(" ").toLowerCase().includes(q));
  }
  if (journalPeriode !== "tout") {
    const borne = new Date();
    borne.setDate(borne.getDate() - (Number(journalPeriode) - 1));
    const limite = isoDate(borne);
    visibles = visibles.filter((it) => it.date >= limite);
  }
  /* v1.0.23 : rangement chronologique automatique. Journées du plus
     récent au plus ancien ; au sein d'une journée, horaire de
     consommation décroissant, l'horodatage de la déclaration (champ
     saisie) faisant foi pour une consommation non horodatée par
     l'utilisateur ; en dernier recours, ordre de création. */
  const cleChrono = (it) => it.heure || it.saisie || "";
  const items = visibles.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    const ta = cleChrono(a), tb = cleChrono(b);
    if (ta !== tb) return ta < tb ? 1 : -1;
    return a.id < b.id ? 1 : -1;
  });
  if (!items.length) {
    liste.innerHTML = rechercheGlobale
      ? '<div class="vue-vide">Aucune consommation ne correspond à la recherche.</div>'
      : journalPeriode === "tout"
        ? '<div class="vue-vide">Aucune consommation enregistrée.<br />Ajoutez-en une avec le bouton Ajouter.</div>'
        : '<div class="vue-vide">Aucune consommation sur les ' + journalPeriode + ' derniers jours.</div>';
    return;
  }
  /* v1.0.28 : regroupement par semaine (lundi à dimanche, ou dimanche à
     samedi selon le réglage), la semaine la plus récente en tête ;
     chaque groupe replié montre son résumé, l'en-tête bascule l'affichage
     des saisies individuelles. Les cartes restent rendues dans le DOM et
     masquées repliées : le dépliage est instantané sans re-rendu et les
     actions déléguées demeurent liées. */
  const groupes = [];
  for (const it of items) {
    const lu = debutSemaineDe(it.date);
    let g = groupes[groupes.length - 1];
    if (!g || g.lundi !== lu) { g = { lundi: lu, items: [], verres: 0, unites: 0, cout: 0 }; groupes.push(g); }
    g.items.push(it);
    g.verres += Number(it.qte || 1);
    g.unites += unitesJournal(it);
    g.cout += coutPour(it);
  }
  liste.innerHTML = groupes.map((g) => {
    const dfin = new Date(g.lundi + "T12:00");
    dfin.setDate(dfin.getDate() + 6);
    const ouvert = semainesOuvertes.has(g.lundi);
    return (
      '<div class="semaine' + (ouvert ? " open" : "") + '" data-lundi="' + g.lundi + '">' +
        '<button type="button" class="semaine-tete" data-action="semaine">' +
          "<b>Semaine du " + dateFr(g.lundi) + " au " + dateFr(isoDate(dfin)) + "</b>" +
          '<span class="semaine-resume">' + g.verres + (g.verres > 1 ? " verres" : " verre") + " · " + fmt1(g.unites) + " unité" + (g.unites >= 2 ? "s" : "") + " · " + fmt2(g.cout) + " €</span>" +
          '<span class="semaine-chevron">' + (ouvert ? "▾" : "▸") + "</span>" +
        "</button>" +
        g.items.map(carteConso).join("") +
      "</div>"
    );
  }).join("");
}

/* v1.0.28 : carte d'une consommation individuelle, rendue dans son groupe
   hebdomadaire (contenu identique à la carte de la 1.0.27). */
function carteConso(it) {
  const t = typeParId(it.type);
  return (
    '<div class="carte conso" data-id="' + it.id + '">' +
      '<div class="conso-tete">' +
        "<b>" + dateFr(it.date) + "</b>" +
        (it.saisie ? '<span class="conso-heure">saisie à ' + heureFr(it.saisie) + "</span>" : "") +
        '<span class="conso-desc">' + echapper(t.nom) + " · " + it.cl + " cl" + (it.qte > 1 ? " × " + it.qte : "") + " · " + fmt1(it.degre) + " %" + (it.heure ? " · à " + heureFr(it.heure) : "") + (it.contexte ? " (" + libelleContexte(it.contexte) + ")" : "") + (it.declencheur ? " · déclencheur : " + echapper(it.declencheur) : "") + "</span>" +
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
}

/* v1.0.28 : bascule d'un groupe hebdomadaire du journal : l'état ouvert
   vit dans semainesOuvertes (conservé d'un rendu à l'autre), la classe
   open du groupe masque ou démasque les cartes par CSS, le chevron
   suit sans re-rendu complet. */
function basculerSemaine(btn) {
  const bloc = btn.closest(".semaine");
  if (!bloc) return;
  const lu = bloc.getAttribute("data-lundi");
  const ouvrir = !bloc.classList.contains("open");
  bloc.classList.toggle("open", ouvrir);
  if (ouvrir) semainesOuvertes.add(lu); else semainesOuvertes.delete(lu);
  const ch = bloc.querySelector(".semaine-chevron");
  if (ch) ch.textContent = ouvrir ? "▾" : "▸";
}

/* ---------- Rendu : statistiques ---------- */

const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MOIS_LONGS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

function seriesPeriode(periode) {
  /* Renvoie { labels, jours, cumulUnites, cumulCout } : valeurs cumulées. */
  const today = new Date();
  const buckets = [];
  if (periode === "semaine") {
    /* Semaine civile (v1.0.6) : du premier jour de la semaine paramétrable
       à aujourd'hui. */
    const d0 = new Date(debutSemaineIso() + "T00:00:00");
    const auj = new Date();
    for (let d = new Date(d0); d <= auj; d.setDate(d.getDate() + 1)) {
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

/* Plafond d'échelle adapté au maximum de la courbe (v1.0.12) : plus fin que
   l'ancien arrondi 1/2/5/10, qui portait par exemple 21 unités à 50. */
function echelleMax(v) {
  if (v <= 1) return 1;
  const p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    if (m * p >= v) return m * p;
  }
  return 10 * p;
}

function fmtAxe(v) {
  /* Libellé d'axe : entier si possible, sinon une décimale à la française. */
  const r = Math.round(v);
  if (Math.abs(v - r) < 0.05) return String(r);
  return v.toFixed(1).replace(".", ",");
}

function graphSvg(cumul, labels, seuil, unite, objectif) {
  const W = 340, H = 220, GX = 40, GY = 16, GB = 30, GD = 14;
  const n = cumul.length;
  /* Échelle adaptée au maximum de la courbe (v1.0.12) : le seuil et
     l'objectif ne participent plus au calcul, ils ne sont tracés que
     s'ils tiennent dans l'échelle. */
  const maxY = echelleMax(Math.max.apply(null, cumul));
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

/* Tendance (v1.0.6) : moyenne des unités des quatre dernières semaines
   civiles complètes, comparée à la semaine en cours. */
function tendanceSemaine() {
  const debut = new Date(debutSemaineIso() + "T00:00:00");
  let somme = 0;
  for (let s = 1; s <= 4; s++) {
    const fin = new Date(debut); fin.setDate(debut.getDate() - 1 - (s - 1) * 7);
    const deb = new Date(debut); deb.setDate(debut.getDate() - s * 7);
    const f = isoDate(fin), d2 = isoDate(deb);
    somme += totalItems((it) => it.date >= d2 && it.date <= f).unites;
  }
  const moyenne = somme / 4;
  const uSem = consoSemaine().unites;
  const ecart = moyenne > 0 ? ((uSem - moyenne) / moyenne) * 100 : (uSem > 0 ? 100 : 0);
  return { moyenne, ecart };
}

/* Jour de la semaine le plus fréquent (v1.0.6), sur tout l'historique. */
function jourPlusFrequent() {
  const compte = new Array(7).fill(0); /* indice 0 = lundi */
  for (const it of state.items) {
    const d = new Date(it.date + "T00:00:00");
    compte[(d.getDay() + 6) % 7] += 1;
  }
  let max = 0, idx = 0;
  for (let i = 0; i < 7; i++) if (compte[i] > max) { max = compte[i]; idx = i; }
  if (max <= 0) return { texte: "aucune consommation enregistrée", jour: null };
  return { texte: JOURS_SEMAINE[idx] + " (" + max + " consommation" + (max > 1 ? "s" : "") + ")", jour: JOURS_SEMAINE[idx] };
}

/* Filtre de dates d'une période (v1.0.20) : semaine civile en cours, mois
   ou année de la date du jour. Partagé par la répartition et les blocs
   moments/contextes des statistiques. */
function filtreDatesPeriode(periode) {
  const auj = isoDate(new Date());
  return periode === "semaine" ? (d) => d >= debutSemaineIso() && d <= auj
    : periode === "mois" ? (d) => d.slice(0, 7) === auj.slice(0, 7)
    : (d) => d.slice(0, 4) === auj.slice(0, 4);
}

/* Répartition par type (v1.0.9) : anneau et légende sur la période active.
   Suit la métrique en cours : unités d'alcool ou euros. */
function repartitionPeriode(periode) {
  const filtre = filtreDatesPeriode(periode);
  const cumul = {};
  for (const it of state.items) if (filtre(it.date))
    cumul[it.type] = (cumul[it.type] || 0) + (metriqueStats === "unites" ? unitesItem(it) : coutPour(it));
  return TYPES.map((t, i) => ({ nom: t.nom, couleur: COULEURS_REPART[i], valeur: cumul[t.id] || 0 }));
}

function repartitionSvg(parts) {
  const total = parts.reduce((a, p) => a + p.valeur, 0);
  const unite = metriqueStats === "unites" ? "unités" : "€";
  const val = (v) => (metriqueStats === "unites" ? fmtAxe(v) : fmt2(v));
  const CX = 84, CY = 110, R = 62, C = 2 * Math.PI * R;
  let s = '<svg viewBox="0 0 340 220" class="graphique" role="img" aria-label="Répartition par type d\'alcool">';
  s += '<text x="10" y="13" class="rep-titre">Répartition par type</text>';
  s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="20" />';
  let offset = 0;
  for (const p of parts) {
    if (p.valeur <= 0 || total <= 0) continue;
    const frac = p.valeur / total;
    s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="' + p.couleur + '" stroke-width="20" stroke-dasharray="' + (frac * C).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-offset * C).toFixed(2) + '" transform="rotate(-90 ' + CX + ' ' + CY + ')" />';
    offset += frac;
  }
  s += '<text x="' + CX + '" y="' + (CY - 2) + '" class="rep-total" text-anchor="middle">' + (total > 0 ? val(total) : "0") + '</text>';
  s += '<text x="' + CX + '" y="' + (CY + 13) + '" class="rep-unite" text-anchor="middle">' + unite + '</text>';
  /* v1.0.26 : légende à une colonne, valeur sous le libellé : un
     libellé long (Cadre professionnel) ne chevauche plus la valeur. */
  let y = 35;
  for (const p of parts) {
    if (p.valeur <= 0 || total <= 0) continue;
    const pct = Math.round((p.valeur / total) * 100);
    s += '<circle cx="176" cy="' + (y - 4) + '" r="5" fill="' + p.couleur + '" />';
    s += '<text x="188" y="' + y + '" class="rep-legende">' + p.nom + '</text>';
    s += '<text x="188" y="' + (y + 12) + '" class="rep-valeur">' + val(p.valeur) + " " + unite + " · " + pct + ' %</text>';
    y += 28;
  }
  if (total <= 0) s += '<text x="176" y="40" class="rep-legende">Aucune consommation sur la période.</text>';
  s += '</svg>';
  return s;
}

/* Anneau de répartition par contexte (v1.0.22) : contextes renseignés sur
   la période active, dans l'ordre de CONTEXTES ; suit la métrique en
   cours (unités ou euros) ; message dédié si aucun contexte. */
function contexteSvg() {
  const filtre = filtreDatesPeriode(periodeStats);
  const cumul = {};
  let total = 0;
  for (const it of state.items) {
    if (!filtre(it.date) || !it.contexte || !CONTEXTES[it.contexte]) continue;
    const v = metriqueStats === "unites" ? unitesItem(it) : coutPour(it);
    cumul[it.contexte] = (cumul[it.contexte] || 0) + v;
    total += v;
  }
  const unite = metriqueStats === "unites" ? "unités" : "€";
  const val = (v) => (metriqueStats === "unites" ? fmtAxe(v) : fmt2(v));
  const CX = 84, CY = 110, R = 62, C = 2 * Math.PI * R;
  let s = '<svg viewBox="0 0 340 220" class="graphique" role="img" aria-label="Répartition par contexte">';
  s += '<text x="10" y="13" class="rep-titre">Répartition par contexte</text>';
  s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="20" />';
  let offset = 0;
  for (const c of Object.keys(CONTEXTES)) {
    const v = cumul[c] || 0;
    if (v <= 0 || total <= 0) continue;
    const frac = v / total;
    s += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="' + COULEURS_CONTEXTE[c] + '" stroke-width="20" stroke-dasharray="' + (frac * C).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-offset * C).toFixed(2) + '" transform="rotate(-90 ' + CX + ' ' + CY + ')" />';
    offset += frac;
  }
  s += '<text x="' + CX + '" y="' + (CY - 2) + '" class="rep-total" text-anchor="middle">' + (total > 0 ? val(total) : "0") + '</text>';
  s += '<text x="' + CX + '" y="' + (CY + 13) + '" class="rep-unite" text-anchor="middle">' + unite + '</text>';
  /* v1.0.26 : légende à une colonne, valeur sous le libellé (même
     correction que l'anneau par type). */
  let y = 35;
  for (const c of Object.keys(CONTEXTES)) {
    const v = cumul[c] || 0;
    if (v <= 0 || total <= 0) continue;
    const pct = Math.round((v / total) * 100);
    s += '<circle cx="176" cy="' + (y - 4) + '" r="5" fill="' + COULEURS_CONTEXTE[c] + '" />';
    s += '<text x="188" y="' + y + '" class="rep-legende">' + libelleContexte(c) + '</text>';
    s += '<text x="188" y="' + (y + 12) + '" class="rep-valeur">' + val(v) + " " + unite + " · " + pct + ' %</text>';
    y += 28;
  }
  if (total <= 0) s += '<text x="176" y="40" class="rep-legende">Aucun contexte renseigné sur la période.</text>';
  s += '</svg>';
  return s;
}

function rendreStats() {
  const s = seriesPeriode(periodeStats);
  for (const b of document.querySelectorAll("[data-periode]")) b.classList.toggle("act", b.dataset.periode === periodeStats);
  for (const b of document.querySelectorAll("[data-metrique]")) b.classList.toggle("act", b.dataset.metrique === metriqueStats);
  const cumul = metriqueStats === "unites" ? s.cumulUnites : s.cumulCout;
  const seuil = periodeStats === "semaine" && metriqueStats === "unites" ? seuilActif().semaine : null;
  const objSem = periodeStats === "semaine" && metriqueStats === "unites" && state.objectif > 0 ? state.objectif : null;
  document.getElementById("graph").innerHTML = graphSvg(cumul, s.labels, seuil, metriqueStats === "unites" ? "unités" : "euros", objSem);
  /* Répartition par type sur la période active (v1.0.9). */
  document.getElementById("repartition").innerHTML = repartitionSvg(repartitionPeriode(periodeStats));
  /* Anneau de répartition par contexte (v1.0.22). */
  document.getElementById("graph-contextes").innerHTML = contexteSvg();
  const totalUnites = s.cumulUnites[s.cumulUnites.length - 1];
  const totalCout = s.cumulCout[s.cumulCout.length - 1];
  document.getElementById("stats-unites").textContent = fmt1(totalUnites) + " unités";
  document.getElementById("stats-cout").textContent = fmt2(totalCout) + " €";
  const seuilSemaine = seuilActif().semaine;
  const sem = seriesPeriode("semaine");
  const uSem = sem.cumulUnites[sem.cumulUnites.length - 1];
  const niv = niveauComparatif(uSem, seuilSemaine);
  const comp = document.getElementById("comparatif");
  comp.className = "comparatif " + niv.cls;
  comp.innerHTML =
    "<b>" + fmt1(uSem) + " unités cette semaine</b>" +
    "<span>Seuil de repère (profil " + (state.profil === "perso" ? "personnalisé" : state.profil) + ") : " + fmtAxe(seuilSemaine) + " unités par semaine, " + fmtAxe(seuilActif().jour) + " par jour.</span>" +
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
  /* Tendance et repères de rythme (v1.0.6). */
  const tendance = tendanceSemaine();
  const jourFreq = jourPlusFrequent();
  document.getElementById("bloc-tendance").className = "comparatif niv-neutre";
  document.getElementById("bloc-tendance").innerHTML =
    "<b>Tendance</b>" +
    "<span>Cette semaine : " + fmt1(uSem) + " unités · Moyenne des 4 dernières semaines : " + fmt1(tendance.moyenne) + " unités (" +
    (tendance.ecart > 10 ? "en hausse" : tendance.ecart < -10 ? "en baisse" : "stable") + ").</span>" +
    "<span>Jour le plus fréquent : " + jourFreq.texte + ".</span>" +
    "<span>Journées sans alcool déclarées et tenues : " + jourSansTenues() + ".</span>";
  /* Moments de la journée et contextes (v1.0.20) : unités cumulées sur la
     période active ; blocs masqués si aucune donnée ne porte l'info. */
  const filtrePer = filtreDatesPeriode(periodeStats);
  const parMoment = {};
  const parContexte = {};
  let totMoment = 0, totContexte = 0;
  for (const it of state.items) {
    if (!filtrePer(it.date)) continue;
    const u = unitesItem(it);
    const m = it.heure ? momentJour(it.heure) : null;
    if (m) { parMoment[m] = (parMoment[m] || 0) + u; totMoment += u; }
    if (it.contexte && CONTEXTES[it.contexte]) { parContexte[it.contexte] = (parContexte[it.contexte] || 0) + u; totContexte += u; }
  }
  const blocMoments = document.getElementById("bloc-moments");
  if (totMoment > 0) {
    let lignes = "";
    for (const m of ["Matin", "Midi", "Après-midi", "Soirée"]) {
      const v = parMoment[m] || 0;
      if (v <= 0) continue;
      lignes += "<span>" + m + " : " + fmt1(v) + " unité" + (v >= 2 ? "s" : "") + " (" + Math.round((v / totMoment) * 100) + " %)</span>";
    }
    let maxM = null, maxV = 0;
    for (const m of ["Matin", "Midi", "Après-midi", "Soirée"]) if ((parMoment[m] || 0) > maxV) { maxV = parMoment[m] || 0; maxM = m; }
    blocMoments.className = "comparatif niv-neutre";
    blocMoments.innerHTML = "<b>Moments de la journée</b>" + lignes + "<span>Moment le plus chargé : " + maxM + ".</span>";
  } else {
    blocMoments.className = "comparatif cachee";
    blocMoments.innerHTML = "";
  }
  const blocContextes = document.getElementById("bloc-contextes");
  if (totContexte > 0) {
    let lignes = "";
    let maxC = null, maxV = 0;
    for (const c of Object.keys(CONTEXTES)) {
      const v = parContexte[c] || 0;
      if (v <= 0) continue;
      lignes += "<span>" + libelleContexte(c) + " : " + fmt1(v) + " unité" + (v >= 2 ? "s" : "") + " (" + Math.round((v / totContexte) * 100) + " %)</span>";
      if (v > maxV) { maxV = v; maxC = c; }
    }
    blocContextes.className = "comparatif niv-neutre";
    blocContextes.innerHTML = "<b>Contextes</b>" + lignes + "<span>Contexte le plus fréquent : " + libelleContexte(maxC) + ".</span>";
  } else {
    blocContextes.className = "comparatif cachee";
    blocContextes.innerHTML = "";
  }
}

/* ---------- Rendu : calendrier ---------- */

/* Niveau d'une journée : 0 rien, 1 sous la moitié du repère quotidien,
   2 sous le repère, 3 au-delà, 4 nettement au-delà. */
function niveauJour(unites) {
  if (unites <= 0) return 0;
  const seuil = seuilActif().jour;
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
  const decal = debutSemaineDimanche() ? new Date(ref.an, ref.mois, 1).getDay() : (new Date(ref.an, ref.mois, 1).getDay() + 6) % 7;
  document.getElementById("cal-entetes").innerHTML = entetesSemaine().map((j) => "<span>" + j + "</span>").join("");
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
    html += '<div class="cal-jour' + (niv > 0 ? " cal-" + niv : sans ? " cal-sans" : "") + '" data-date="' + cle + '" title="' + dateFr(cle) +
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

/* Résumé d'une journée (v1.0.20) : ouvert par un clic sur un jour du
   calendrier ; liste les consommations du jour avec leur heure et leur
   contexte quand ils sont renseignés. */
function ouvrirResumeJour(cle) {
  const t = totalItems((it) => it.date === cle);
  const items = state.items.filter((it) => it.date === cle).slice().sort((a, b) => {
    const ha = a.heure || "", hb = b.heure || "";
    if (ha && hb) return ha < hb ? -1 : ha > hb ? 1 : (a.id < b.id ? -1 : 1);
    if (ha) return -1;
    if (hb) return 1;
    return a.id < b.id ? -1 : 1;
  });
  document.getElementById("jour-titre").textContent = "Résumé du " + dateFr(cle);
  let resume = items.length
    ? items.length + " consommation" + (items.length >= 2 ? "s" : "") + " · " + fmt1(t.unites) + " unité" + (t.unites >= 2 ? "s" : "") + " · " + fmt2(t.cout) + " €"
    : "Aucune consommation ce jour-là.";
  if (t.unites > 0) resume += " Repère quotidien : " + fmtAxe(seuilActif().jour) + " unités.";
  if (state.jourSans.indexOf(cle) >= 0) resume += " Journée sans alcool déclarée.";
  document.getElementById("jour-resume").textContent = resume;
  document.getElementById("jour-liste").innerHTML = items.map((it) => {
    const typ = typeParId(it.type);
    return (
      '<div class="carte conso">' +
        '<div class="conso-tete">' +
          "<b>" + (it.heure ? heureFr(it.heure) : "Heure non renseignée") + "</b>" +
          (it.contexte ? '<span class="conso-heure">' + libelleContexte(it.contexte) + "</span>" : "") +
          '<span class="conso-desc">' + echapper(typ.nom) + " · " + it.cl + " cl" + (it.qte > 1 ? " × " + it.qte : "") + " · " + fmt1(it.degre) + " %" + (it.declencheur ? " · déclencheur : " + echapper(it.declencheur) : "") + "</span>" +
        "</div>" +
        '<div class="conso-chiffres">' +
          "<span>" + fmt1(unitesItem(it)) + " unité" + (unitesItem(it) >= 2 ? "s" : "") + "</span>" +
          "<span>" + fmt2(coutPour(it)) + " €</span>" +
        "</div>" +
      "</div>"
    );
  }).join("");
  document.getElementById("modal-jour").classList.add("open");
}

function fermerResumeJour() {
  document.getElementById("modal-jour").classList.remove("open");
}

/* Vue annuelle (v1.0.6) : douze mini-calendriers colorés selon le repère
   quotidien, pour relire l'année d'un coup d'œil. */
var anneeCal = null;

function rendreAnnee() {
  const auj = new Date();
  const an = anneeCal || auj.getFullYear();
  document.getElementById("an-titre").textContent = String(an);
  const avec = datesAvecConso();
  const aujIso = isoDate(auj);
  const premierIso = avec.size ? Array.from(avec).sort()[0] : null;
  let html = "";
  for (let m = 0; m < 12; m++) {
    const nbJours = new Date(an, m + 1, 0).getDate();
    const decal = debutSemaineDimanche() ? new Date(an, m, 1).getDay() : (new Date(an, m, 1).getDay() + 6) % 7;
    html += '<div class="an-mois"><b>' + MOIS_COURTS[m] + '</b><div class="an-cell-grille">';
    for (let i = 0; i < decal; i++) html += '<i class="an-jour vid"></i>';
    for (let j = 1; j <= nbJours; j++) {
      const cle = an + "-" + pad2(m + 1) + "-" + pad2(j);
      const t = totalItems((it) => it.date === cle);
      const niv = niveauJour(t.unites);
      const sans = t.unites <= 0 && cle <= aujIso && premierIso && cle >= premierIso;
      html += '<i class="an-jour' + (niv > 0 ? " cal-" + niv : sans ? " cal-sans" : "") + '" title="' + dateFr(cle) +
        (t.unites > 0 ? " : " + fmt1(t.unites) + " unités" : sans ? " : sans consommation" : "") + '"></i>';
    }
    html += "</div></div>";
  }
  document.getElementById("an-grille").innerHTML = html;
}

function naviguerAnnee(delta) {
  const auj = new Date();
  anneeCal = (anneeCal || auj.getFullYear()) + delta;
  rendreAnnee();
}

/* ---------- Conseil du jour (v1.0.25) ---------- */

/* Conseils de réduction et bienfaits de la réduction : le conseil du
   jour est choisi de façon déterministe d'après la date (renouvellement
   quotidien) ; le bouton Nouveau conseil en affiche un autre
   immédiatement, sans persistance : au prochain démarrage, le conseil
   du jour reprend. Contenu informatif, sans diagnostic ni avis médical. */
const CONSEILS = [
  { t: "Fixez des jours sans alcool", d: "Choisissez à l'avance deux ou trois jours sans alcool par semaine et marquez-les comme journées sans alcool dans le journal : la série et le record vous aideront à tenir." },
  { t: "Buvez de l'eau entre les verres", d: "Alterner chaque verre d'alcool avec un grand verre d'eau ralentit le rythme, limite la quantité et atténue les effets du lendemain." },
  { t: "Mesurez avant de verser", d: "Chez soi, on verse en moyenne près du double d'un verre standard. Renseignez la contenance exacte au moment de la saisie pour connaître vos vraies unités." },
  { t: "Repérez vos déclencheurs", d: "Stress, soirée entre amis, habitude du soir : notez le contexte de chaque consommation pour repérer les situations à désamorcer autrement." },
  { t: "Prévoyez votre réponse", d: "Préparez une phrase simple pour refuser un verre sans se justifier : plus elle est courte, plus elle est facile à tenir." },
  { t: "Allongez et ralentissez", d: "Une bière plus légère, un vin allongé à l'eau gazeuse ou un cocktail peu alcoolisé : les mêmes gestes, moins d'unités." },
  { t: "Ne buvez jamais à jeun", d: "L'alcool passe plus vite dans le sang à jeun. Mangez avant ou pendant : à quantité égale, l'effet sera moindre." },
  { t: "Méfiez-vous du verre offert", d: "Le verre que l'on n'a pas commandé reste la source la plus fréquente de dépassement. Apprenez à le refuser avec le sourire." },
  { t: "Fixez un budget alcool", d: "Le journal additionne le coût réel de vos consommations. Fixez un plafond mensuel et suivez-le dans les statistiques : l'argent économisé devient visible." },
  { t: "Le sommeil s'améliore vite", d: "L'alcool fragilise le sommeil profond même quand il endort plus vite. Après quelques jours de réduction, le sommeil devient plus réparateur." },
  { t: "Un foie qui récupère vite", d: "Le foie commence à reconstituer ses réserves dès quelques jours sans alcool : la graisse hépatique diminue nettement en quelques semaines." },
  { t: "Un cœur qui vous remercie", d: "Moins d'alcool, c'est une tension artérielle plus basse et un rythme plus régulier : la réduction diminue le risque cardiovasculaire." },
  { t: "Des calories vite économisées", d: "Un demi de bière compte environ 110 kcal, un verre de vin environ 120. Deux verres de moins par jour, c'est près d'un demi-kilo par semaine." },
  { t: "Une peau plus nette", d: "L'alcool déshydrate et dilate les petits vaisseaux. En réduisant, la peau regagne hydratation et teint en quelques semaines." },
  { t: "Plus de lucidité le lendemain", d: "Sans les micro-réveils liés à l'alcool, concentration et humeur du lendemain s'améliorent : beaucoup le ressentent dès la première semaine." },
  { t: "Des défenses plus solides", d: "La consommation répétée affaiblit les défenses immunitaires. Quelques jours de repos suffisent à retrouver une meilleure réponse." },
  { t: "Commencez petit", d: "Plutôt qu'un arrêt brutal, visez un verre de moins par occasion : les petits pas tenus comptent plus que les grandes résolutions." },
  { t: "Gardez une alternative sous la main", d: "Bière sans alcool, tonic, infusion glacée : une boisson plaisir au réfrigérateur évite le choix par défaut." },
  { t: "Servez-vous de l'objectif hebdo", d: "Fixez dans les Réglages un objectif d'unités par semaine sous le repère de votre profil : la progression dans les statistiques montre la distance parcourue." },
  { t: "Chaque jour compte", d: "Ce n'est pas l'exception qui compte, c'est l'habitude. Un jour raté ne remet rien en cause : le calendrier montre la tendance, pas la perfection." },
];
let conseilForce = null; /* index forcé par le bouton, sinon conseil du jour */

function indiceConseilJour() {
  const cle = isoDate(new Date());
  let h = 0;
  for (let i = 0; i < cle.length; i++) h = (h * 31 + cle.charCodeAt(i)) % CONSEILS.length;
  return h;
}

function conseilActif() { return conseilForce !== null ? conseilForce : indiceConseilJour(); }

function rendreConseil() {
  const c = CONSEILS[conseilActif()];
  document.getElementById("conseil-titre").textContent = c.t;
  document.getElementById("conseil-texte").textContent = c.d;
}

function nouveauConseil() {
  const actuel = conseilActif();
  let i = actuel;
  for (let essai = 0; essai < CONSEILS.length * 3 && i === actuel; essai++) i = Math.floor(Math.random() * CONSEILS.length);
  if (i === actuel) i = (actuel + 1) % CONSEILS.length;
  conseilForce = i;
  rendreConseil();
}

/* ---------- Navigation ---------- */

function allerVue(vue) {
  vueActive = vue;
  for (const v of ["conso", "ajouter", "stats", "calendrier", "conseil", "ia"]) {
    document.getElementById("vue-" + v).classList.toggle("cachee", v !== vue);
  }
  for (const b of document.querySelectorAll(".nav button")) b.classList.toggle("act", b.dataset.vue === vue);
  if (vue === "conso") rendreConso();
  if (vue === "stats") rendreStats();
  if (vue === "calendrier") { rendreCalendrier(); rendreAnnee(); }
  if (vue === "conseil") rendreConseil();
  if (vue === "ia") rendreIa();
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
  let data;
  try {
    data = JSON.parse(texte);
  } catch (e) {
    toast("Fichier illisible : ce n'est pas une sauvegarde JSON valide.");
    return;
  }
  const donnees = data && data.donnees !== undefined ? data.donnees : data;
  if (!donnees || typeof donnees !== "object" || !Array.isArray(donnees.items)) { toast("Fichier illisible : aucune consommation trouvée."); return; }
  confirmerInterne("Importer la sauvegarde", "L'import remplace les données actuelles de cet appareil par les " + donnees.items.length + " consommations du fichier. Continuer ?").then((ok) => {
    if (!ok) return;
    state = etatDepuis(donnees);
    sauvegarder();
    rendreConso();
    remplirReglages();
    toast("Sauvegarde importée.");
  });
}

/* ---------- Export CSV et calendrier (.ics) (v1.0.6) ---------- */

function telecharger(contenu, type, nom) {
  const blob = new Blob([contenu], { type: type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nom;
  a.click();
  URL.revokeObjectURL(a.href);
}

function exporterCsv() {
  const items = state.items.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const nl = "\r\n";
  let t = "Date;Type;Contenance (cl);Degré;Verres;Unités;Coût (EUR);Prix payé (EUR)" + nl;
  for (const it of items) {
    t += [it.date, typeParId(it.type).nom, String(it.cl).replace(".", ","), String(it.degre).replace(".", ","),
      String(it.qte || 1), fmt2(unitesItem(it)), fmt2(coutPour(it)), it.prixPaye > 0 ? fmt2(it.prixPaye) : ""].join(";") + nl;
  }
  telecharger(t, "text/csv;charset=utf-8", "suivi-alcool-consommations.csv");
  toast("Export CSV téléchargé.");
}

function icsEchapper(t) {
  return String(t == null ? "" : t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

function exporterIcs() {
  const items = state.items.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const nl = "\r\n";
  let t = "BEGIN:VCALENDAR" + nl + "VERSION:2.0" + nl + "PRODID:-//Suivi consommation alcool//FR" + nl + "CALSCALE:GREGORIAN" + nl;
  for (const it of items) {
    const d = String(it.date).replace(/-/g, "");
    const fin = new Date(it.date + "T00:00:00"); fin.setDate(fin.getDate() + 1);
    const df = fin.getFullYear() + pad2(fin.getMonth() + 1) + pad2(fin.getDate());
    t += "BEGIN:VEVENT" + nl +
      "UID:" + it.id + "@suivi-alcool" + nl +
      "DTSTAMP:" + d + "T000000Z" + nl +
      "DTSTART;VALUE=DATE:" + d + nl +
      "DTEND;VALUE=DATE:" + df + nl +
      "SUMMARY:" + icsEchapper(typeParId(it.type).nom + " : " + fmt1(unitesItem(it)) + " unité" + (unitesItem(it) >= 2 ? "s" : "")) + nl +
      "DESCRIPTION:" + icsEchapper(it.cl + " cl à " + fmt1(it.degre) + " %, " + (it.qte > 1 ? it.qte + " verres, " : "") + fmt2(coutPour(it)) + " EUR") + nl +
      "END:VEVENT" + nl;
  }
  t += "END:VCALENDAR" + nl;
  telecharger(t, "text/calendar;charset=utf-8", "suivi-alcool.ics");
  toast("Calendrier (.ics) téléchargé.");
}

/* ---------- Assistant IA (v1.0.6) ---------- */

function iaConfigDefaut() { return { provider: "mistral", key: "" }; }

function iaConfig() {
  try {
    const v = JSON.parse(localStorage.getItem(IA_KEY));
    return Object.assign(iaConfigDefaut(), v || {});
  } catch (e) { return iaConfigDefaut(); }
}

function iaSauverConfig(c) { localStorage.setItem(IA_KEY, JSON.stringify(c)); }

function remplirChampsIa() {
  const c = iaConfig();
  document.getElementById("ia-fournisseur").value = c.provider === "gemini" ? "gemini" : "mistral";
  document.getElementById("ia-cle").value = c.key || "";
  const st = document.getElementById("ia-statut");
  st.textContent = "";
  st.classList.add("cachee");
}

function lireChampsIa() {
  iaSauverConfig({
    provider: document.getElementById("ia-fournisseur").value === "gemini" ? "gemini" : "mistral",
    key: document.getElementById("ia-cle").value.trim(),
  });
  majMenuIa();
}

/* Onglet IA masqué sans clé (v1.0.10) : le bouton du bandeau n'apparaît
   que si une clé API est renseignée ; renvoie la présence de la clé. */
function majMenuIa() {
  const cleIa = iaConfig().key;
  for (const b of document.querySelectorAll(".nav button")) {
    if (b.dataset.vue === "ia") b.style.display = cleIa ? "" : "none";
  }
  return cleIa;
}

/* Appel du fournisseur choisi : Mistral AI ou Gemini (schéma des autres
   applications du projet). */
async function iaRepondre(c, txt) {
  let r, j;
  if (c.provider === "gemini") {
    r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(c.key), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: txt }] }] }),
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    j = await r.json();
    return ((((j.candidates || [])[0] || {}).content || {}).parts || []).map((p) => p.text || "").join("");
  }
  r = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + c.key },
    body: JSON.stringify({ model: "mistral-small-latest", messages: [{ role: "user", content: txt }] }),
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  j = await r.json();
  return j.choices && j.choices[0] && j.choices[0].message ? j.choices[0].message.content : "";
}

async function iaTester() {
  lireChampsIa();
  const c = iaConfig();
  const st = document.getElementById("ia-statut");
  st.classList.remove("cachee");
  if (!c.key) { st.textContent = "Renseignez la clé API."; return; }
  st.textContent = "Test en cours…";
  try {
    await iaRepondre(c, "ping");
    st.textContent = "Connexion " + (c.provider === "gemini" ? "Gemini" : "Mistral AI") + " réussie.";
  } catch (e) {
    st.textContent = "Échec : " + e.message;
  }
}

/* Contexte envoyé avec chaque question : date, repères et totaux. */
function iaContexte() {
  const seuils = seuilActif();
  const sem = consoSemaine();
  const jour = consoDuJour();
  const mois = totauxMois(new Date().getFullYear(), new Date().getMonth());
  const serie = serieJoursSans();
  const rec = recordJoursSans();
  const tendance = tendanceSemaine();
  const jourFreq = jourPlusFrequent();
  const der = state.items.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 30).map((it) =>
    it.date + " : " + typeParId(it.type).nom + ", " + it.cl + " cl à " + fmt1(it.degre) + " %, " + (it.qte > 1 ? it.qte + " verres, " : "") + fmt1(unitesItem(it)) + " unités"
  );
  return "Date du jour : " + isoDate(new Date()) +
    "\nProfil : " + (state.profil === "perso" ? "personnalisé" : state.profil) + ", repères " + fmtAxe(seuils.jour) + " unité(s) par jour, " + fmtAxe(seuils.semaine) + " par semaine" +
    "\nAujourd'hui : " + fmt1(jour.unites) + " unités, " + fmt2(jour.cout) + " EUR" +
    "\nCette semaine : " + fmt1(sem.unites) + " unités, " + fmt2(sem.cout) + " EUR" +
    "\nCe mois-ci : " + fmt1(mois.unites) + " unités, " + fmt2(mois.cout) + " EUR" +
    "\nSérie de jours sans alcool : " + serie + " jour(s), record : " + rec +
    "\nJours sans sur les 7 derniers jours : " + joursSans7() + "/7" +
    (state.objectif > 0 ? "\nObjectif hebdomadaire : " + fmtAxe(state.objectif) + " unités maximum" : "") +
    "\nMoyenne des 4 dernières semaines : " + fmt1(tendance.moyenne) + " unités" +
    "\nJour le plus fréquent : " + jourFreq.texte +
    "\nJournées sans alcool déclarées et tenues : " + jourSansTenues() +
    "\nConsommations (30 dernières) :\n" + (der.length ? der.join("\n") : "aucune");
}

/* Vue de conversation : question, réponse, suggestions de questions. */
const IA_SUGGESTIONS = [
  "Bilan de ma semaine",
  "Mes jours sans alcool",
  "Où en est mon budget ?",
  "Des conseils pour réduire ?",
];

function rendreIa() {
  const msg = document.getElementById("ia-msg");
  const c = iaConfig();
  msg.classList.toggle("cachee", !!c.key);
  msg.textContent = c.key ? "" : "Renseignez la clé API de l'assistant dans les Réglages.";
  document.getElementById("ia-sugg").innerHTML = IA_SUGGESTIONS.map((s) =>
    '<button type="button" data-sugg="' + echapper(s) + '">' + echapper(s) + "</button>"
  ).join("");
}

async function iaPoser(question) {
  const q = String(question || document.getElementById("ia-input").value || "").trim();
  if (!q) return;
  const c = iaConfig();
  if (!c.key) { rendreIa(); toast("Renseignez la clé API de l'assistant dans les Réglages."); return; }
  if (!question) document.getElementById("ia-input").value = "";
  const bx = document.getElementById("ia-chat");
  const qd = document.createElement("div");
  qd.className = "ia-q";
  qd.textContent = q;
  const ad = document.createElement("div");
  ad.className = "ia-r";
  ad.textContent = "Réflexion…";
  bx.appendChild(qd);
  bx.appendChild(ad);
  document.getElementById("ia-input").disabled = true;
  const sys = "Assistant de suivi de la consommation d'alcool. Réponds en français, brièvement, à partir des données fournies, sans jamais poser de diagnostic ni donner d'avis médical.\n\n" + iaContexte() + "\n\nQuestion : " + q;
  try {
    ad.textContent = await iaRepondre(c, sys) || "(réponse vide)";
  } catch (e) {
    ad.textContent = "Échec : " + e.message;
  }
  document.getElementById("ia-input").disabled = false;
  document.getElementById("ia-input").focus();
}

/* ---------- Bilan hebdomadaire par notification (v1.0.6) ---------- */

const BILAN_KEY = "suivi-alcool-bilan";

/* Total de la semaine civile précédant la semaine en cours. */
function bilanPrecedent() {
  const debut = new Date(debutSemaineIso() + "T00:00:00");
  const fin = new Date(debut); fin.setDate(debut.getDate() - 1);
  const deb = new Date(debut); deb.setDate(debut.getDate() - 7);
  const f = isoDate(fin), d2 = isoDate(deb);
  return totalItems((it) => it.date >= d2 && it.date <= f);
}

function verifierBilanHebdo() {
  if (state.bilanAuto === false) return;
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  const d = new Date();
  const premierJour = debutSemaineDimanche() ? d.getDay() === 0 : d.getDay() === 1;
  if (!premierJour) return;
  const auj = isoDate(d);
  try {
    if (localStorage.getItem(BILAN_KEY) === auj) return;
    localStorage.setItem(BILAN_KEY, auj);
  } catch (e) { return; }
  const p = bilanPrecedent();
  const seuils = seuilActif();
  try {
    new Notification("Bilan " + APP, { body: "Semaine écoulée : " + fmt1(p.unites) + " unités d'alcool (repère : " + fmtAxe(seuils.semaine) + " par semaine)." });
  } catch (e) { /* silencieux */ }
}

function activerBilan() {
  if (typeof Notification === "undefined" || Notification.permission === "granted") return;
  try {
    const p = Notification.requestPermission();
    if (p && p.catch) p.catch(() => {});
  } catch (e) { /* silencieux */ }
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
    state = etatDepuis(d);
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
  remplirChampsIa();
  document.getElementById("profil").value = state.profil;
  document.getElementById("objectif").value = state.objectif > 0 ? String(state.objectif) : "";
  document.getElementById("seuil-jour").value = state.seuils ? String(state.seuils.jour) : "";
  document.getElementById("seuil-semaine").value = state.seuils ? String(state.seuils.semaine) : "";
  document.getElementById("bloc-seuils").classList.toggle("cachee", state.profil !== "perso");
  document.getElementById("debut-semaine").value = debutSemaineDimanche() ? "dimanche" : "lundi";
  document.getElementById("bilan-auto").checked = state.bilanAuto !== false;
  for (const t of TYPES) {
    const el = document.getElementById("prix-" + t.id);
    if (el) el.value = String(state.prix[t.id] !== undefined ? state.prix[t.id] : t.prix);
  }
}

function lireReglages() {
  lireChampsGh();
  lireChampsIa();
  const p = document.getElementById("profil").value;
  state.profil = p === "femme" || p === "perso" ? p : "homme";
  const sj = Number(document.getElementById("seuil-jour").value);
  const ss = Number(document.getElementById("seuil-semaine").value);
  state.seuils = state.profil === "perso" && sj > 0 && ss > 0 ? { jour: sj, semaine: ss } : null;
  const obj = Number(document.getElementById("objectif").value);
  state.objectif = obj > 0 ? obj : null;
  state.debutSemaine = document.getElementById("debut-semaine").value === "dimanche" ? "dimanche" : "lundi";
  state.bilanAuto = document.getElementById("bilan-auto").checked !== false;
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
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.getElementById("modal-confirm").classList.contains("open")) fermerConfirm(false);
    else if (document.getElementById("modal-jour").classList.contains("open")) fermerResumeJour();
    else fermerReglages();
  });

  for (const b of document.querySelectorAll("#choix-theme button")) {
    b.onclick = () => { themeMode = b.dataset.themePref; localStorage.setItem(THEME_KEY, themeMode); appliquerTheme(); };
  }
  /* v1.1.11 : recherche globale du journal et sélecteur rapide de thème. */
  const rechercheGlobaleInput = document.getElementById("global-search");
  rechercheGlobaleInput.addEventListener("input", (e) => {
    rechercheGlobale = e.target.value;
    if (vueActive !== "conso") allerVue("conso"); else rendreConso();
  });
  rechercheGlobaleInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (vueActive !== "conso") allerVue("conso"); else rendreConso();
    } else if (e.key === "Escape") {
      e.target.value = "";
      rechercheGlobale = "";
      rendreConso();
      e.target.blur();
    }
  });
  document.getElementById("btn-theme-rapid").onclick = () => {
    const clair = document.documentElement.getAttribute("data-theme") === "light";
    themeMode = clair ? "dark" : "light";
    localStorage.setItem(THEME_KEY, themeMode);
    appliquerTheme();
  };

  for (const b of document.querySelectorAll(".nav button")) b.onclick = () => allerVue(b.dataset.vue);

  for (const b of document.querySelectorAll("[data-periode]")) b.onclick = () => { periodeStats = b.dataset.periode; rendreStats(); };
  for (const b of document.querySelectorAll("[data-metrique]")) b.onclick = () => { metriqueStats = b.dataset.metrique; rendreStats(); };

  document.getElementById("cal-moins").onclick = () => naviguerMois(-1);
  document.getElementById("cal-plus").onclick = () => naviguerMois(1);

  /* Résumé d'une journée (v1.0.20) : clic sur un jour du calendrier. */
  document.getElementById("cal-grille").addEventListener("click", (e) => {
    const cell = e.target && e.target.closest ? e.target.closest(".cal-jour[data-date]") : null;
    if (!cell) return;
    ouvrirResumeJour(cell.getAttribute("data-date"));
  });
  document.getElementById("btn-fermer-jour").onclick = fermerResumeJour;
  document.getElementById("modal-jour").addEventListener("click", (e) => { if (e.target.id === "modal-jour") fermerResumeJour(); });

  document.getElementById("liste-conso").addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-action]") : null;
    if (!btn) return;
    /* v1.0.28 : en-tête d'un groupe hebdomadaire : bascule avant la
       recherche de la carte, l'en-tête n'est pas une .conso. */
    if (btn.dataset.action === "semaine") { basculerSemaine(btn); return; }
    const carte = btn.closest(".conso");
    if (!carte) return;
    if (btn.dataset.action === "modifier") modifierConso(carte.getAttribute("data-id"));
    else if (btn.dataset.action === "repeter") repeterConso(carte.getAttribute("data-id"));
    else if (btn.dataset.action === "supprimer") supprimerConso(carte.getAttribute("data-id"));
  });

  /* Filtres de période du journal (v1.0.14). */
  document.getElementById("journal-filtres").addEventListener("click", (e) => {
    const v = e.target && e.target.dataset ? e.target.dataset.p : null;
    if (!v) return;
    journalPeriode = v;
    rendreConso();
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
  document.getElementById("btn-export-csv").onclick = exporterCsv;
  document.getElementById("btn-export-ics").onclick = exporterIcs;

  /* Conseil du jour (v1.0.25) : bouton de renouvellement. */
  document.getElementById("btn-conseil").onclick = nouveauConseil;

  /* Assistant IA (v1.0.6). */
  document.getElementById("ia-envoyer").onclick = () => iaPoser();
  document.getElementById("ia-input").addEventListener("keydown", (e) => { if (e.key === "Enter") iaPoser(); });
  document.getElementById("ia-sugg").addEventListener("click", (e) => {
    const s = e.target && e.target.dataset ? e.target.dataset.sugg : null;
    if (s) iaPoser(s);
  });
  document.getElementById("ia-fournisseur").addEventListener("change", lireChampsIa);
  document.getElementById("ia-cle").addEventListener("change", lireChampsIa);
  document.getElementById("btn-ia-tester").onclick = iaTester;

  /* Bilan hebdomadaire (v1.0.6). */
  document.getElementById("bilan-auto").addEventListener("change", () => {
    state.bilanAuto = document.getElementById("bilan-auto").checked !== false;
    sauvegarder();
    if (state.bilanAuto) activerBilan();
  });

  /* Journée sans alcool déclarée (v1.0.6) : délégation sur le bloc du journal. */
  document.getElementById("bloc-jour-sans").addEventListener("click", (e) => {
    if (e.target && e.target.id === "btn-jour-sans") declarerJourSans();
  });

  /* Vue annuelle (v1.0.6). */
  document.getElementById("an-moins").onclick = () => naviguerAnnee(-1);
  document.getElementById("an-plus").onclick = () => naviguerAnnee(1);
  /* Rangée d'import de type bouton (v1.0.8) : déclenche le champ fichier masqué. */
  document.getElementById("btn-import-btn").onclick = () => document.getElementById("btn-import").click();
  document.getElementById("btn-import").addEventListener("change", (ev) => {
    const f = ev.target && ev.target.files && ev.target.files[0];
    if (!f) return;
    ev.target.value = ""; /* réarmé d'emblée : une seconde sélection du même fichier redéclenche l'import */
    const fr = new FileReader();
    fr.onload = () => { importerSauvegarde(String(fr.result)); };
    fr.readAsText(f);
  });

  /* Fenêtre de confirmation interne (v1.0.7). */
  document.getElementById("confirm-ok").onclick = () => fermerConfirm(true);
  document.getElementById("confirm-annuler").onclick = () => fermerConfirm(false);
  document.getElementById("modal-confirm").addEventListener("click", (e) => { if (e.target.id === "modal-confirm") fermerConfirm(false); });

  document.getElementById("btn-raz").onclick = () => {
    confirmerInterne("Effacer toutes les données", "Toutes les données et réglages de cet appareil seront définitivement effacés. Continuer ?").then((ok) => {
      if (!ok) return;
      localStorage.removeItem(DATA_KEY);
      localStorage.removeItem(GH_KEY);
      state = { items: [], prix: prixDefaut(), profil: "homme", objectif: null, seuils: null, debutSemaine: "lundi", jourSans: [], bilanAuto: true };
      editionId = null;
      derniereSupprimee = null;
      sauvegarder();
      remplirFormulaire(null);
      rendreConso();
      toast("Données effacées.");
    });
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
verifierBilanHebdo();
document.getElementById("pied-version").textContent = APP + " · version " + APPV;

/* Vue demandée par l'URL (raccourcis d'application). */
(function () {
  const cleIa = majMenuIa();
  const p = new URLSearchParams(location.search);
  const vue = p.get("vue");
  if (vue === "ajouter" || vue === "stats" || vue === "calendrier" || vue === "conseil" || (vue === "ia" && cleIa)) vueActive = vue;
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
