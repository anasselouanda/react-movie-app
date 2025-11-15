import MovieCard from "../components/MovieCard";
import useFetch from "../components/useFetch";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR`;
const Home = () => {
  const { data, loading, error } = useFetch(url);
  if (loading) {
    return <h1 className="text-black text-3xl text-center p-10">Loading...</h1>;
  }
  if (error) {
    return <h1 className="text-red-500 text-3xl text-center p-10">{error}</h1>;
  }
  // 3. C'EST LA LIGNE LA PLUS IMPORTANTE !
  // On vérifie que 'data' existe avant de chercher 'data.results'.
  const movies = data ? data.results : [];
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
