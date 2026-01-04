import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/movie/${id}`, API_OPTIONS);
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (isLoading) return <p className="text-center text-white">Loading...</p>;
  if (!movie || movie.success === false) {
    return (
      <p className="text-center text-red-500">
        Movie not found or failed to load.
      </p>
    );
  }

  return (
    <div className="details-page text-white">
      {/* Hero Section */}
      <div
        className="relative h-[90vh] bg-cover bg-center flex items-end"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original/${
            movie.backdrop_path || movie.poster_path
          })`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
        <div className="relative z-10 p-8 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2">
            {movie.title}
          </h1>
          {movie.tagline && (
            <p className="italic text-lg text-gray-300 mb-4">
              “{movie.tagline}”
            </p>
          )}
          <p className="text-gray-300 max-w-2xl">{movie.overview}</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 py-10 max-w-5xl mx-auto space-y-8">
        {/* Quick Facts */}
        <div className="grid md:grid-cols-2 gap-6 text-lg text-gray-300">
          <div>
            <p>
              <span className="font-semibold text-white">Release Date:</span>{" "}
              {movie.release_date || "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Runtime:</span>{" "}
              {movie.runtime ? `${movie.runtime} minutes` : "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Language:</span>{" "}
              {movie.spoken_languages
                ?.map((lang) => lang.english_name)
                .join(", ") || "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Rating:</span>{" "}
              {movie.vote_average
                ? `${movie.vote_average.toFixed(1)} / 10 (${
                    movie.vote_count
                  } votes)`
                : "N/A"}
            </p>
          </div>
          <div>
            <p>
              <span className="font-semibold text-white">Genres:</span>{" "}
              {movie.genres?.map((g) => g.name).join(", ") || "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Budget:</span>{" "}
              {movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Revenue:</span>{" "}
              {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A"}
            </p>
            <p>
              <span className="font-semibold text-white">Status:</span>{" "}
              {movie.status || "N/A"}
            </p>
          </div>
        </div>

        {/* Production Companies */}
        {movie.production_companies?.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-3">Production Companies</h2>
            <div className="flex flex-wrap gap-6">
              {movie.production_companies.map((company) => (
                <div
                  key={company.id}
                  className="flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-lg"
                >
                  {company.logo_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                      alt={company.name}
                      className="h-10 object-contain"
                    />
                  )}
                  <span>{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        <div className="flex gap-4 mt-6">
          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
            >
              Official Site
            </a>
          )}
          {movie.imdb_id && (
            <a
              href={`https://www.imdb.com/title/${movie.imdb_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 rounded-lg font-semibold transition"
            >
              View on IMDb
            </a>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-10">
          <Link
            to="/"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
