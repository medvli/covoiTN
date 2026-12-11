# CovoitTN : projet complet (HTML5, CSS3, modules ES)

## Lancement obligatoire via HTTP local
Les modules ES ne fonctionnent pas toujours avec `file://` (double-clic sur index.html).

1. Extraire le ZIP.
2. Ouvrir un terminal **dans le dossier `CovoitTN-complet`**.
3. Exécuter `python -m http.server 8000` (ou `py -m http.server 8000` sous Windows).
4. Visiter `http://localhost:8000`.

Pas de framework, pas de backend, pas de dépendances à installer. Les données sont fictives.

## Vérifications à effectuer avant remise
- Passer chaque HTML sur https://validator.w3.org/nu/.
- Auditer WCAG 2.2 AA : contrastes, clavier, zoom, lecteur d'écran, messages d'erreur.
- Tester les largeurs 320, 650 et 1000 px.
- Tester les formulaires, filtres, menu, thème et le mode mouvement réduit.

Aucune conformité W3C ou WCAG n'est certifiée par cette génération.

## Mode clair/sombre
Le bouton de thème utilise `js/theme.js` (script natif indépendant) et fonctionne même si le site est ouvert en `file://`. Le choix est mémorisé dans `localStorage` si disponible. Pour les autres fonctionnalités utilisant les modules ES, lancer le serveur HTTP indiqué plus haut.
