# Mes abonnements

App web, pour mobile et ordinateur, qui permet de suivre ses abonnements mensuels, en CHF.

- Total payé, total du mois (payé et à venir)
- Portefeuille avec ajout hebdomadaire, ajouts ponctuels et solde estimé en fin de mois et d'année
- Calendrier mensuel avec une icône par abonnement le jour du paiement, sur un bloc à spirale dont la page se tourne vers le haut

La mise en page s’adapte à la largeur : version ordinateur dès 860 px. Les flèches ← et → changent de mois.

## Lancer l'app

Aucune installation ni compilation. Depuis ce dossier :

```sh
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>. Ouvrir `index.html` directement fonctionne aussi, mais l'effet de page peut y être simplifié.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Interface, styles et logique |
| `local.js` | Enregistrement des données dans le navigateur |

## Données

Les données restent dans le navigateur (`localStorage`). Elles ne sont ni envoyées ni partagées entre appareils, et vider les données du site les efface. Aucun prix ni solde ne figure dans ce dépôt.

Les logos des services ne sont pas inclus : dans l’app, touche un abonnement puis importe une image pour remplacer son icône.
