import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si l'URL est vide, ne rien faire
    if (!url) return;

    const fetchData = async () => {
      setLoading(true); // Redémarrer le loading à chaque nouvelle URL
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Erreur réseau");
        }
        const jsonData = await response.json();
        setData(jsonData);
        setError(null);
      } catch (error) {
        console.error("Erreur lors de la récupération:", error);
        setError("Erreur lors de la récupération des données.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Le hook DOIT dépendre de l'URL !
  }, [url]);

  return { loading, error, data };
};

export default useFetch;
