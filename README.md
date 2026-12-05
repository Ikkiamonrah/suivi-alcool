# Suivi consommation alcool

Application web progressive (PWA) de comptabilisation des consommations d'alcool : journal, unités, coût, statistiques, calendrier et repères de santé. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/suivi-alcool](https://ikkiamonrah.github.io/suivi-alcool/)**

## Fonctionnalités

- Ajout des consommations (date, type, contenance, degré, nombre de verres), correction et suppression
- Types d'alcool : bière, vin, spiritueux, cidre, cocktail, autre ; contenances proposées par type, saisie libre possible
- Présélections de contenances nommées par type (demi, pinte, verre de vin, shot, bouteille) : puces dans le formulaire d'ajout et libellés du sélecteur
- Bouton Répéter sur chaque consommation du journal : la même consommation est ajoutée à la date du jour en un seul geste
- Unité d'alcool (10 g d'alcool pur) calculée automatiquement : unités = cl x degré/100 x 0,789
- Coût calculé à partir d'un prix moyen par litre et par type, ajustable dans les Réglages
- Suivi hebdomadaire, mensuel et annuel : graphique cumulé des unités ou des euros, totaux de la période
- Calendrier mensuel : quantités jour par jour, couleurs selon le seuil de repère quotidien du profil, totaux du mois, navigation entre les mois
- Comparatif aux seuils de repère OMS : 21 unités par semaine (3 par jour) pour un homme, 14 par semaine (2 par jour) pour une femme ; profil sélectionnable dans les Réglages
- Suivi et motivation : série de jours sans alcool avec record personnel, jours sans sur les 7 derniers jours, jours sans cochés dans le calendrier, objectif hebdomadaire personnalisé avec progression dans les statistiques
- Réglages : thème, profil et prix moyens, objectif hebdomadaire, export et import JSON, synchronisation GitHub, réinitialisation
- Application installable, fonctionne hors connexion, raccourcis d'application (Ajouter, Statistiques, Calendrier)

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.0.5 : saisie accélérée : présélections de contenances nommées par type (demi, pinte, verre de vin, shot) et bouton Répéter pour dupliquer une consommation du journal en un geste
- 1.0.4 : suivi et motivation : série de jours sans alcool avec record personnel, objectif hebdomadaire personnalisé, jours sans sur 7 jours glissants, jours sans cochés dans le calendrier

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Sauvegarde des données

- Export et import JSON depuis les Réglages ; le fichier exporté (`sauvegarde-suivi-alcool.json`) peut être déposé sur Google Drive ou tout autre stockage via l'app Fichiers.
- Synchronisation GitHub : envoi et récupération manuels, sauvegarde automatique toutes les 5 minutes, jeton stocké uniquement sur l'appareil.
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : page unique de l'application (en-tête, journal, formulaire, statistiques, calendrier, réglages)
- `css/style.css` : charte graphique commune
- `js/app.js` : logique de l'application (données, rendu, graphiques SVG, GitHub, export/import)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest` : manifeste PWA (installation, icônes, raccourcis)
- `icon.svg`, `icon-192.png`, `icon-512.png` : icônes de l'application
- `scripts/icones.js` et `.github/workflows/icones.yml` : génération et publication automatiques des icônes PNG

## Confidentialité

- Vos données (consommations, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf au service que vous configurez : GitHub (synchronisation des sauvegardes).

## Avertissement

Les seuils affichés sont des repères de santé publique indicatifs et ne constituent pas un avis médical.
