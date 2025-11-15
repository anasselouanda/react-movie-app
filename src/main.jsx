import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom"; // <-- on importe les outils du routeur
import App from "./App.jsx"; // <-- importe notre "cadre photo"
import "./index.css"; // <-- importe le CSS de Tailwind

// 1. On importe les "photos" (nos pages)
import Home from "./pages/Home.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";

// 2. On crée les instructions (les routes)
const router = createBrowserRouter([
  {
    path: "/", // Quand l'URL est "http://localhost/"
    element: <App />, // Affiche le "cadre photo" (App.jsx)
    children: [
      // Et dans le <Outlet /> du cadre, mets ceci :
      {
        index: true, // Si c'est EXACTEMENT "/",
        element: <Home />, // mets la "photo A" (Home.jsx)
      },
      {
        path: "/movie/:id", // Si l'URL est "/movie/n-importe-quoi"
        element: <MovieDetails />, // mets la "photo B" (MovieDetails.jsx)
      },
    ],
  },
]);

// 3. On lance l'application avec nos instructions
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />{" "}
    {/* <-- On dit à React d'utiliser nos instructions */}
  </React.StrictMode>
);
