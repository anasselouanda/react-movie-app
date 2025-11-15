import { useParams } from "react-router-dom";
import useFetch from "../components/useFetch";
import { MovieInfo } from "../components/MovieInfo";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieDetails = () => {
  //  TOUTE la logique doit être À L'INTÉRIEUR du composant
  const { id } = useParams();
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=fr-FR`;
  const imageUrlBase = "https://image.tmdb.org/t/p/w500"; // Pour l'image

  const { data: movie, error, loading } = useFetch(url);

  if (loading) {
    return <h1 className="text-black text-3xl text-center p-10">Loading...</h1>;
  }
  if (error) {
    return <h1 className="text-red-500 text-3xl text-center p-10">{error}</h1>;
  }

  return (
    <div className="p-10">
      {movie && <MovieInfo movie={movie} imageUrlBase={imageUrlBase} />}
    </div>
  );
};

export default MovieDetails;
