# Suivi consommation alcool

Application web de comptabilisation des consommations d'alcool, construite sur la trame commune du projet (voir `Ikkiamonrah/modele-appli`). Publiée sur GitHub Pages : https://ikkiamonrah.github.io/suivi-alcool/

## Fonctionnalités

- Ajout des consommations (date, type, contenance, degré, nombre de verres) avec bouton dédié, correction (Modifier) et suppression.
- Types d'alcool : bière, vin, spiritueux, cidre, cocktail, autre. Contenances proposées par type (bière : 25, 33, 50, 75 cl, etc.) avec saisie libre possible.
- Présélections de contenances nommées par type (demi, pinte, verre de vin, shot, bouteille) : puces dans le formulaire d'ajout et libellés du sélecteur, pour accélérer la saisie.
- Duplication : bouton Répéter sur chaque consommation du journal, ajoute la même consommation à la date du jour en un seul geste.
- Unité d'alcool (10 g d'alcool pur) calculée automatiquement : unités = cl x degré/100 x 0,789.
- Coût calculé à partir d'un prix moyen par litre et par type, ajustable dans les Réglages.
- Suivi hebdomadaire, mensuel et annuel : graphique cumulé des unités ou des euros, totaux de la période.
- Calendrier mensuel : quantités consommées visibles jour par jour, couleurs selon le seuil de repère quotidien du profil, totaux du mois, navigation entre les mois.
- Comparatif aux seuils de repère OMS : 21 unités par semaine (3 par jour) pour un homme, 14 par semaine (2 par jour) pour une femme ; profil sélectionnable dans les Réglages.
- Suivi et motivation : série de jours sans alcool avec record personnel, indicateur des jours sans sur les 7 derniers jours, jours sans consommation cochés dans le calendrier, objectif hebdomadaire personnalisé (unités max) avec barre de progression dans les statistiques.
- Réglages standard du projet : thème sombre/clair/système, export et import JSON, synchronisation GitHub (envoi et récupération, sauvegarde automatique toutes les 5 minutes), indicateur hors ligne, carte de mise à jour.
- Pied de page standard du projet : numéro de version en fin de contenu.
- Raccourcis d'application : Nouvelle consommation (`?vue=ajouter`), Statistiques (`?vue=stats`), Calendrier (`?vue=calendrier`).

## Structure

- `index.html` : page unique (en-tête, journal, formulaire, statistiques, calendrier, bandeau, réglages).
- `css/style.css` : charte graphique commune (thème sombre, accents violets).
- `js/app.js` : logique (données en `localStorage` clé `suivi-alcool-v1`, rendu, graphiques SVG, GitHub, export/import).
- `sw.js` : service worker unifié (cache `suivi-alcool-<version>`), notes de version dans `NOTES`.
- `manifest.webmanifest` : installation PWA, icônes PNG 192/512, raccourcis.
- `icon.svg` : icône vectorielle.
- `scripts/icones.js` : génération des icônes PNG (Node, sans dépendance).
- `.github/workflows/icones.yml` : régénère et publie les icônes PNG à chaque modification du script.

## Sauvegarde des données

- GitHub : Réglages > Synchronisation GitHub. Jeton fine-grained (Contents : Read and write) stocké sur l'appareil, envoi et récupération manuels, sauvegarde automatique toutes les 5 minutes.
- Google Drive et tout autre stockage : Réglages > Export et import. Le fichier JSON exporté (`sauvegarde-suivi-alcool.json`) peut être déposé sur Drive via l'app Fichiers ; l'import restaure les données.

## Conventions

- Version au format X.Y.Z : `APPV` dans `js/app.js`, `CACHE` dans `sw.js` et pied de page avancent ensemble ; chaque version porte un commentaire dans `js/app.js` et une `NOTES` dans `sw.js`.
- Messages de commit : « Version X.Y.Z : ... ».

## Historique des mises à jour

- 1.0.5 : saisie accélérée : présélections de contenances nommées par type (demi, pinte, verre de vin, shot) et bouton Répéter pour dupliquer une consommation du journal en un geste
- 1.0.4 : suivi et motivation : série de jours sans alcool avec record personnel, jours sans cochés dans le calendrier, objectif hebdomadaire personnalisé avec progression dans les statistiques, jours sans sur 7 jours glissants
- 1.0.3 : graphiques affinés (aire en dégradé, grille à quatre niveaux, point du jour en vedette), application renommée « Suivi consommation alcool », icônes PNG générées automatiquement : installation en application depuis GitHub Pages
- 1.0.2 : boutons du bandeau réparés (élément nav conforme au sélecteur), les vues Journal, Ajouter, Stats et Calendrier répondent de nouveau au toucher et au clic
- 1.0.1 : pied de page standardisé (numéro de version) et vue Calendrier : quantités jour par jour, couleurs selon le seuil de repère, navigation entre les mois
- 1.0.0 : création de l'application : journal, ajout et correction des consommations, types d'alcool, unités et coût, statistiques, seuils OMS, synchronisation GitHub et export/import JSON

## Installation en application

Depuis https://ikkiamonrah.github.io/suivi-alcool/, le navigateur propose d'installer l'application : Android et ordinateur (« Installer l'application » dans le menu), iOS (Partager puis « Sur l'écran d'accueil »). Les icônes PNG `icon-192.png` et `icon-512.png` requises par le manifeste sont générées automatiquement dans le dépôt par GitHub Actions via `scripts/icones.js` : aucune manipulation n'est nécessaire.

## Avertissement

Les seuils affichés sont des repères de santé publique indicatifs et ne constituent pas un avis médical.
