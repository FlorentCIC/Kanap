# Kanap – Projet 5

Application e-commerce de vente de canapés réalisée dans le cadre du parcours Développeur Web d'OpenClassrooms.

## Présentation

Kanap est une application web permettant de consulter un catalogue de canapés, de choisir un produit et sa couleur, de gérer un panier et de simuler une commande.

Le projet est composé de deux parties :

- **Frontend** : interface utilisateur développée en HTML, CSS et JavaScript.
- **Backend** : serveur développé avec Node.js et Express, qui fournit les données des produits et traite les commandes.

## Prérequis

Pour exécuter le projet, les logiciels suivants doivent être installés :

- Node.js
- npm
- Un navigateur web
- Visual Studio Code (recommandé)

## Installation

### 1. Backend

Ouvrir un terminal dans le dossier `back` :

```bash
cd back
npm install
```

### 2. Démarrage du serveur

Depuis le dossier `back`, exécuter :

```bash
npm start
```

Le serveur démarre sur le port 3000 par défaut.

Adresse de l'API :

```text
http://localhost:3000/api/products
```

### 3. Frontend

Ouvrir le dossier `front` dans Visual Studio Code.

Lancer la page `html/index.html` avec l'extension Live Server.

L'application est alors accessible dans le navigateur.

## Fonctionnalités

- Affichage du catalogue des canapés.
- Consultation des fiches produits.
- Sélection d'une couleur et d'une quantité.
- Ajout des produits au panier.
- Modification des quantités et suppression des articles.
- Validation des coordonnées du client.
- Envoi d'une commande au backend.
- Affichage du numéro de confirmation de commande.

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
│   ├── images/
│   └── js/
│
└── README.md
```

## API

Les principales routes disponibles sont :

| Méthode | Route                 | Description                       |
| ------- | --------------------- | --------------------------------- |
| GET     | `/api/products`       | Récupération de tous les produits |
| GET     | `/api/products/:id`   | Récupération d'un produit         |
| POST    | `/api/products/order` | Traitement d'une commande         |

## Remarque

Les produits sont définis dans le fichier `back/models/Product.js`.

Le projet utilise un tableau de données côté backend et ne repose pas sur une base de données persistante. Les commandes sont simulées : leur identifiant est généré lors du traitement, sans enregistrement permanent dans une base de données.
