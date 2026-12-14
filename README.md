# Suivi des colis

Application web de suivi de colis, réalisée avec Angular dans le cadre du cours « Framework front-end Angular » (Licence 3 GLDA, IPEA, Libreville).

Auteur : DIRAMBE DI MBOUMBE Guy M.

## Prérequis

- Node.js en version LTS (v20 ou plus récent)
- npm (installé avec Node.js)
- Angular CLI

Pour vérifier :

```bash
node -v
npm -v
ng version
```

Si le CLI Angular n'est pas installé :

```bash
npm install -g @angular/cli
```

## Installation

```bash
git clone https://github.com/dirambedimboumbeguymbouess2001-hue/td_l3_angular_suivi-colis.git
cd td_l3_angular_suivi-colis
npm install
```

## Lancer le projet

```bash
ng serve -o
```

L'application s'ouvre sur http://localhost:4200. Elle se recharge automatiquement à chaque enregistrement d'un fichier.

## Autres commandes utiles

| Commande | Effet |
|---|---|
| `ng test` | Lance les tests unitaires |
| `ng build` | Construit la version de production dans `dist/` |
| `ng g c dossier/nom` | Génère un composant |

## Fonctionnalités

- Liste des colis chargée depuis une API (json-server)
- Création, modification et suppression d'un colis
- Recherche de colis
- Page de détail d'un colis
- Formulaire avec validation du numéro de téléphone gabonais
- Liste d'étapes du trajet
- Zone d'administration en chargement différé