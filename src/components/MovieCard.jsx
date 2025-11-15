import { Link } from "react-router-dom";

// Expect a prop `movie` (use: <MovieCard movie={movie} /> or <MovieCard {...movie} />)
export default function MovieCard({ movie }) {
  if (!movie) return null;

  const { id, poster_path, title, release_date } = movie;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Link to={`/movie/${id}`}>
        {poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${poster_path}`}
            alt={title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-500">
            Image non disponible
          </div>
        )}
      </Link>
      <Link to={`/movie/${id}`}>
        <div className="p-4">
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="text-gray-600">{release_date}</p>
        </div>
      </Link>
    </div>
  );
}
