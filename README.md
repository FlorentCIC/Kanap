# Kanap – Projet 5

Application e-commerce de vente de canapés réalisée dans le cadre du parcours **Développeur Web d'OpenClassrooms**.

## Démonstration en ligne

L'application est accessible directement depuis un navigateur :

**[Découvrir l'application Kanap](https://kanap-frontend-1qk4.onrender.com/html/index.html)**

Le frontend et le backend sont hébergés séparément sur Render. Le frontend communique avec le backend grâce à une API REST.

- **Frontend :** [Accéder au site Kanap](https://kanap-frontend-1qk4.onrender.com/html/index.html)
- **Backend :** [Accéder à l'API Kanap](https://kanap-backend-c3dt.onrender.com/api/products)

## Présentation

Kanap est une application web permettant de consulter un catalogue de canapés, de choisir un produit et sa couleur, de gérer un panier et de simuler une commande.

Le projet est composé de deux parties :

- **Frontend :** interface utilisateur développée en HTML, CSS et JavaScript.
- **Backend :** serveur développé avec Node.js et Express, qui fournit les données des produits et traite les commandes.

## Fonctionnalités

- Affichage du catalogue des canapés.
- Consultation des fiches produits.
- Sélection d'une couleur et d'une quantité.
- Ajout des produits au panier.
- Modification des quantités et suppression des articles.
- Validation des coordonnées du client.
- Envoi d'une commande au backend.
- Affichage du numéro de confirmation de commande.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- API REST
- Git et GitHub
- Render pour l'hébergement du frontend et du backend.

## Prérequis

Pour exécuter le projet en local, les logiciels suivants doivent être installés :

- Node.js
- npm
- Un navigateur web
- Visual Studio Code (recommandé)
- L'extension Live Server de Visual Studio Code (pour le frontend)

## Installation et lancement en local

### 1. Récupération du projet

Cloner le dépôt GitHub :

```bash
git clone https://github.com/FlorentCIC/Kanap.git
cd Kanap
```

### 2. Installation du backend

Ouvrir un terminal dans le dossier `back` :

```bash
cd back
npm install
```

### 3. Démarrage du serveur

Depuis le dossier `back`, exécuter :

```bash
npm start
```

Le serveur démarre sur le port 3000 par défaut.

Adresse locale de l'API :

```text
http://localhost:3000/api/products
```

### 4. Lancement du frontend

Ouvrir le dossier du projet dans Visual Studio Code.

Lancer le fichier `front/index.html` avec l'extension Live Server.

Cette page redirige vers l'interface principale située dans `front/html/index.html`.

Le frontend communique alors avec le backend local sur le port 3000.

## Structure du projet

```text
Cicek_Florent_1_code_052022/
│
├── back/
│   ├── controllers/
│   ├── images/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── front/
│   ├── css/
│   ├── html/
│   │   ├── index.html
│   │   ├── product.html
│   │   ├── cart.html
│   │   └── confirmation.html
│   ├── images/
│   ├── js/
│   │   ├── config.js
│   │   ├── script.js
│   │   ├── product.js
│   │   ├── cart.js
│   │   └── confirmation.js
│   └── index.html
│
├── .gitignore
├── back.code-workspace
└── README.md
```

## API

Les principales routes disponibles sont :

| Méthode | Route                 | Description                       |
| ------- | --------------------- | --------------------------------- |
| GET     | `/api/products`       | Récupération de tous les produits |
| GET     | `/api/products/:id`   | Récupération d'un produit         |
| POST    | `/api/products/order` | Traitement d'une commande         |

## Données et stockage

Les produits sont définis dans le fichier `back/models/Product.js`.

Le projet utilise un tableau de données côté backend et ne repose pas sur une base de données persistante.

Les commandes sont simulées : leur identifiant est généré lors du traitement, sans enregistrement permanent dans une base de données.

## Hébergement

Le projet est déployé sur la plateforme Render :

- Le frontend est publié sous forme de site statique.
- Le backend fonctionne comme un service web Node.js.
- Le frontend utilise une configuration JavaScript (`front/js/config.js`) pour communiquer avec le serveur local en développement et avec le backend hébergé en production.

## Auteur

Projet réalisé par **Florent Cicek** dans le cadre du parcours Développeur Web d'OpenClassrooms.

[Consulter le dépôt GitHub](https://github.com/FlorentCIC/Kanap)
