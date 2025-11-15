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
