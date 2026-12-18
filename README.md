# Portfolio — Mohamed Dougaya TOURÉ

Portfolio personnel responsive, bilingue (français / anglais), avec thème clair et sombre. Le site est réalisé en HTML, CSS et JavaScript sans étape de compilation ni dépendance npm.

## Contenu

- Présentation et profil
- Expérience et projets récents
- Catalogue de projets Data, Machine Learning et IA
- Compétences, formations et langues
- Contact et liens professionnels

Le contenu français et anglais, les liens et les chemins des médias sont centralisés dans `js/data.js`. `js/main.js` gère le rendu et les interactions ; `css/style.css` contient les styles et règles responsive.

## Structure

```text
Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── main.js
│   └── tech-icons.js
├── assets/
│   ├── image_port-Picsart-BackgroundRemover.png
│   ├── avatar-placeholder.svg
│   ├── icons/
│   └── projects/
└── README.md
```

## Lancer le site en local

Le site est statique : aucun `npm install` ni build n’est nécessaire. Depuis le dossier du projet, lance un petit serveur local :

```powershell
py -m http.server 8000
```

Puis ouvre [http://localhost:8000](http://localhost:8000). Tu peux aussi utiliser l’extension **Live Server** de VS Code sur `index.html`.

## Modifier le contenu

Édite `js/data.js` :

- `config` : nom, email, photo, CV, réseaux sociaux et technologies du hero ;
- `fr` et `en` : textes et contenus dans chaque langue ;
- projets : titre, description, période, technologies, image, lien et libellé du lien ;
- formations et compétences : listes affichées dans leurs sections respectives.

Les images des projets sont référencées par leur chemin dans `assets/projects/`. Vérifie que chaque fichier référencé existe et que son nom correspond exactement (majuscules/minuscules comprises sur certains hébergeurs).

### Photo et CV

- La photo utilisée actuellement est `assets/image_port-Picsart-BackgroundRemover.png`. Son chemin est défini par `config.photoPath` ; une image de secours est prévue avec `config.photoFallback`.
- Le bouton de téléchargement du CV pointe vers `assets/CV.pdf` (`config.cvPath`). Ajoute ce fichier pour activer le téléchargement, ou modifie le chemin si le CV porte un autre nom.

### Liens de projets et notebooks

Renseigne `link` et `linkLabel` sur chaque projet dans `js/data.js` pour afficher son lien vers une démo, un dépôt ou un notebook. Les notebooks ne sont pas encore renseignés dans les données actuelles ; ajoute-les quand les URL seront prêtes.

## Formulaire de contact

Par défaut, l’envoi prépare un message `mailto:` à l’adresse de contact. Pour envoyer le formulaire sans ouvrir l’application e-mail, crée un formulaire Formspree puis renseigne son endpoint dans `config.formspreeEndpoint` dans `js/data.js` :

```js
formspreeEndpoint: "https://formspree.io/f/xxxxxxxx",
```

Laisse la valeur vide pour conserver le comportement `mailto:`.

## Publication

Le projet peut être publié sur un hébergeur de sites statiques (par exemple GitHub Pages ou Vercel) : déploie le dossier du site sans commande de build. Avant publication, vérifie les chemins des images et du CV, les liens externes, les deux langues et les affichages mobile/tablette.

Pour personnaliser l’aperçu de partage, ajoute une image `assets/og-image.png` (format conseillé : 1200 × 630 px) et mets à jour les métadonnées Open Graph dans `index.html`. Remplace aussi les valeurs provisoires d’URL de partage par l’adresse publique du site, une fois celle-ci connue.
