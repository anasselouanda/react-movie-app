export const MovieInfo = ({ movie, imageUrlBase }) => {
  if (!movie) return null;
  const { id, poster_path, title, release_date, overview, vote_average } =
    movie;

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <img
        src={`${imageUrlBase}${poster_path}`}
        alt={title}
        className="rounded-lg shadow-lg w-full md:w-1/3"
      />
      <div className="flex-1">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-lg text-gray-700 mb-4">{overview}</p>
        <p className="text-md">
          <strong>Date de sortie :</strong> {release_date}
        </p>
        <p className="text-md">
          <strong>Note :</strong> {vote_average?.toFixed(1)} / 10
        </p>
        <p className="text-md">
          <strong>ID (juste pour info) :</strong> {id}
        </p>
      </div>
    </div>
  );
};
