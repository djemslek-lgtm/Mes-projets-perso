# Site vitrine — Ô Onze

## Images locales (à remplacer facilement)

Toutes les images du site sont dans `public/images/`. Le site ne charge plus ses photos depuis Unsplash.

Pour changer une photo :
1. Ouvrez le dossier `public/images/`.
2. Remplacez le fichier souhaité par votre photo.
3. Gardez exactement le même nom de fichier et l'extension `.jpg`.
4. Rechargez le site.

Vous pouvez utiliser vos propres photos JPG. Si votre photo est en PNG ou WEBP, convertissez-la en JPG avant de la déposer, ou demandez une adaptation du chemin dans `style.css`.

### Correspondance des images

| Fichier | Emplacement sur le site |
|---|---|
| `hero.jpg` | Grande photo de couverture en haut de page |
| `restaurant.jpg` | Photo de présentation du restaurant |
| `bar.jpg` | Photo de la section bar |
| `reception.jpg` | Photo de la salle de réception |
| `galerie-restaurant.jpg` | Première photo de la galerie |
| `galerie-bar.jpg` | Deuxième photo de la galerie |
| `galerie-reception.jpg` | Troisième photo de la galerie |

Les fichiers JPG fournis sont des visuels temporaires qui indiquent où placer vos propres photos.

## Identité intégrée
- Nom : Ô Onze
- Activités : Bar · Restaurant · Réceptions · Épicerie de proximité
- Adresse : 11 place de l’Église, 72500 Chenu (Sarthe)

## Technologie
Site statique HTML / CSS / JavaScript. Aucun serveur ni base de données.

## Avant la mise en ligne
1. Dans `index.html`, remplacer `VOTRE-EMAIL@EXEMPLE.FR` par l'adresse qui doit recevoir les demandes.
2. Remplacer « Téléphone à renseigner » par le numéro de téléphone d’Ô Onze.
3. Ajouter les horaires, le menu, les tarifs, les photos réelles et la capacité de la salle.
4. Compléter les mentions légales et la politique de confidentialité.

## Formulaires
Le formulaire utilise FormSubmit. Au premier envoi, il faut confirmer l'adresse de réception via l'e-mail envoyé par le service. Les demandes ne sont pas automatiquement confirmées comme réservations.

## Hébergement
Le site peut être publié sur GitHub Pages ou Cloudflare Pages. Aucune commande de build n'est nécessaire.
