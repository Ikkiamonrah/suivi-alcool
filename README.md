# Suivi consommation alcool

Application web progressive (PWA) de comptabilisation des consommations d'alcool : journal, unités, coût, statistiques, calendrier et repères de santé. Sans serveur ni dépendance : toutes les données restent sur votre appareil.

**Accès à l'application : [ikkiamonrah.github.io/suivi-alcool](https://ikkiamonrah.github.io/suivi-alcool/)**

## Fonctionnalités

- Ajout des consommations (date, type, contenance, degré, nombre de verres), heure de consommation, contexte et déclencheur libres facultatifs (cadre professionnel, en famille, entre amis, fête, stress ; ce qui a mené à la consommation, en toutes lettres) affichés dans le bandeau du journal, heure de saisie mémorisée, correction et suppression avec annulation immédiate depuis le toast ; journal rangé dans l'ordre chronologique, une consommation non horodatée suivant l'heure de sa déclaration ; journal regroupé par semaine : chaque groupe replié affiche un en-tête sur deux lignes nettes, le titre puis le résumé (nombre de verres, unités, coût) occupant toute la largeur de la tuile, et se déplie d'un geste pour lire les saisies individuelles ; espacements verticaux harmonisés entre les tuiles et totaux du Journal alignés sur les unités affichées sur les cartes ; fenêtre de confirmation interne pour l'import et la réinitialisation (aucune boîte de dialogue native)
- Types d'alcool : bière, vin, champagne, spiritueux, cidre, cocktail, autre ; degré usuel pré-rempli par type ; contenances proposées par type, saisie libre possible
- Présélections de contenances nommées par type (demi, pinte, verre de vin, flûte de champagne, shot, bouteille) : puces dans le formulaire d'ajout et libellés du sélecteur
- Bouton Répéter sur chaque consommation du journal : la même consommation est ajoutée à la date du jour en un seul geste
- Prix réellement payé, facultatif : il remplace le prix moyen du litre dans le calcul du coût
- Unité d'alcool (10 g d'alcool pur) calculée automatiquement : unités = cl x degré/100 x 0,789
- Suivi hebdomadaire, mensuel et annuel : graphique cumulé des unités ou des euros, répartition par type d'alcool et par contexte en anneaux, répartition par moment de la journée (matin, midi de 11 h 30 à 15 h, après-midi, soirée) et par contexte, totaux de la période, tendance par rapport à la moyenne des quatre dernières semaines, jour de la semaine le plus fréquent
- Calendrier mensuel : quantités jour par jour, couleurs selon le seuil de repère quotidien du profil, totaux du mois, navigation entre les mois ; un clic sur un jour ouvre le résumé détaillé de la journée (consommations, heures, contextes, coût) ; vue annuelle des douze mois d'un coup d'œil
- Seuils de repère OMS par profil (21 unités par semaine pour un homme, 14 pour une femme) ou seuils personnalisés ; alerte dans le journal dès que la semaine atteint 80 % du seuil ; premier jour de la semaine paramétrable (lundi ou dimanche)
- Suivi et motivation : série de jours sans alcool avec record personnel, jours sans sur les 7 derniers jours, objectif hebdomadaire personnalisé avec progression dans les statistiques
- Journées sans alcool déclarées d'un geste dans le journal : l'intention du jour est marquée, tenue tant qu'aucune consommation n'est enregistrée, et comptée dans les statistiques
- Bilan hebdomadaire par notification locale : récapitulatif de la semaine écoulée à la première ouverture du premier jour de la semaine
- Menu Conseil : un conseil pour réduire sa consommation d'alcool ou découvrir un bienfait de la réduction, renouvelé chaque jour, avec un bouton pour en afficher un autre immédiatement
- Assistant IA (Mistral AI ou Google Gemini) : questions sur vos consommations et votre budget, réponses générées à partir de vos données locales, suggestions de questions rapides ; l'onglet IA n'apparaît dans le bandeau que si une clé API est renseignée dans les Réglages
- Réglages : thème (sombre par défaut au premier lancement), profil et prix moyens, seuils personnalisés, premier jour de la semaine, objectif, notifications, assistant IA, export et import JSON, export CSV et calendrier (.ics), synchronisation GitHub, réinitialisation
- Interface : barre supérieure avec recherche globale dans le journal et sélecteur rapide de thème, rail latéral aligné sur Notion et Planning Famille à partir de 761 px et cartes modernisées
- Application installable, fonctionne hors connexion, interface adaptative smartphone, tablette et ordinateur, notifications et confirmations internes, carte de mise à jour avec bouton Recharger, fermeture des fenêtres par la touche Échap, raccourcis d'application (Ajouter, Statistiques, Calendrier, IA)

## Historique des mises à jour

Seules les deux dernières mises à jour sont conservées ici pour simplifier la lecture.

- 1.1.12 : barre latérale alignée sur Notion et Planning Famille en mode paysage sur PC : rail de 76 px à partir de 761 px, boutons de 48 px, icônes de 20 px et libellés masqués
- 1.1.11 : interface alignée sur la maquette Notion : recherche globale, thème rapide, navigation latérale élargie et cartes modernisées

## Installation

1. Ouvrez l'adresse de l'application dans votre navigateur.
2. Ajoutez-la à votre écran d'accueil : elle s'installe comme une application et fonctionne hors connexion.

## Sauvegarde des données

- Les données sont enregistrées dans le stockage local du navigateur, par appareil ; l'application fonctionne intégralement hors ligne.
- Export et import JSON depuis les Réglages ; le fichier exporté (`sauvegarde-suivi-alcool.json`) peut être déposé sur Google Drive ou tout autre stockage via l'app Fichiers ; export en CSV (tableur des consommations) et en calendrier (.ics, un événement par consommation).
- Synchronisation GitHub : envoi et récupération manuels, récupération automatique à l'ouverture, sauvegarde automatique toutes les 5 minutes, jeton stocké uniquement sur l'appareil.
- Pensez à exporter régulièrement une sauvegarde JSON depuis les Réglages.

## Structure du dépôt

- `index.html` : page unique de l'application (en-tête, journal, formulaire, statistiques, calendrier, assistant IA, réglages)
- `css/style.css` : charte graphique commune
- `js/app.js` : logique de l'application (données, rendu, graphiques SVG, assistant IA, GitHub, export/import)
- `sw.js` : service worker assurant le cache et le fonctionnement hors connexion
- `manifest.webmanifest` : manifeste PWA (installation, icônes, raccourcis)
- `icon.svg`, `icon-192.png`, `icon-512.png` : icônes de l'application
- `scripts/icones.js` et `.github/workflows/icones.yml` : génération et publication automatiques des icônes PNG

## Confidentialité

- Vos données (consommations, réglages) sont enregistrées dans le stockage local de votre navigateur et ne quittent jamais votre appareil.
- Aucune donnée n'est envoyée à un serveur tiers, sauf aux services que vous configurez : API Mistral AI ou Gemini (assistant), et GitHub (synchronisation des sauvegardes).

## Avertissement

Les seuils affichés sont des repères de santé publique indicatifs et ne constituent pas un avis médical ; les réponses de l'assistant IA sont générées automatiquement et ne remplacent pas un professionnel de santé.
