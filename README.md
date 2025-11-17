# My Movie App 🍿

Une application web responsive de découverte de films, créée avec React.js, React Router, et Tailwind CSS.

Ce projet utilise une architecture de composants modernes, incluant un hook personnalisé `useFetch` pour gérer les appels à l'API de TheMovieDB (TMDB).

---

## ✨ Fonctionnalités

Basé sur la structure du projet :

- **Accueil (`Home.jsx`) :** Affiche une grille des films populaires (`MovieCard.jsx`).
- **Détails du Film (`MovieDetails.jsx`) :** Affiche une page dédiée avec les informations détaillées d'un film (`MovieInfo.jsx`).
- **Navigation (`App.jsx`) :** Utilise **React Router** (`<Outlet />`) pour une navigation fluide entre les pages, avec un `Header` et `Footer` persistants.
- **Data Fetching (`useFetch.js`) :** Utilise un hook (Hook) personnalisé et réutilisable pour gérer les états de chargement (loading), les erreurs et la récupération des données de l'API.
- **Responsive Design :** Construit avec **Tailwind CSS** pour une adaptabilité parfaite sur mobile, tablette et bureau.

---

## 🛠️ Stack Technique

- **Framework :** React.js (Hooks)
- **Routage :** React Router DOM
- **Styling :** Tailwind CSS
- **Données :** API REST de TheMovieDB (TMDB)
- **Outils (Build) :** Vite.js

---

## 🚀 Comment l'installer et le lancer localement

Suivez ces étapes pour faire fonctionner le projet sur votre machine.

### 1. Prérequis

Assurez-vous d'avoir [Node.js](https://nodejs.org/) (version 16+) installé.

### 2. Cloner le Dépôt

### 3. Installer les Dépendances

Ce projet utilise npm. Exécutez la commande suivante pour installer tous les packages nécessaires (React, React Router, Tailwind, etc.).

### 4. Obtenir une Clé API (Obligatoire)

Ce projet utilise l'API de pour récupérer les données des films.

Créez un compte gratuit sur le site de TMDB.

Dans vos paramètres de compte, allez à la section "API" et copiez votre "Clé API (v3 auth)".

À la racine de votre projet, créez un fichier nommé .env

Ajoutez votre clé API dans ce fichier comme ceci :

(Note importante : Puisque vous utilisez Vite.js (et non Create React App), la variable doit commencer par VITE\_ pour être accessible dans votre code.)

### 5. Lancer le Projet

Une fois les dépendances installées et le fichier .env créé, vous pouvez lancer le serveur de développement :

L'application sera alors disponible sur http://localhost:5173/ (ou un port similaire que Vite vous indiquera).
