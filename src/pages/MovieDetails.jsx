import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovie() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}`,
          {
            params: {
              api_key: import.meta.env.VITE_TMDB_API_KEY,
            },
          },
        );

        setMovie(response.data);
      } catch (err) {
        setError("Unable to load movie details.");
      } finally {
        setLoading(false);
      }
    }

    getMovie();
  }, [id]);

  if (loading) {
    return <p className="p-10 text-center text-white">Loading movie...</p>;
  }

  if (error || !movie) {
    return (
      <div className="p-10 text-center text-white">
        <p>{error || "Movie not found."}</p>
        <Link to="/" className="mt-4 inline-block text-violet-400">
          Back to CineScope
        </Link>
      </div>
    );
  }

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <nav className="border-b border-zinc-800 px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-bold text-violet-400">
          CineScope.
        </Link>
      </nav>

      {backdrop && (
        <div className="relative h-64 md:h-96">
          <img
            src={backdrop}
            alt=""
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>
      )}

      <main className="relative mx-auto -mt-16 max-w-6xl px-6 pb-16 md:-mt-24">
        <div className="flex flex-col gap-8 sm:flex-row">
          {poster && (
            <img
              src={poster}
              alt={movie.title}
              className="w-48 self-start rounded-xl shadow-2xl md:w-64"
            />
          )}

          <section className="flex-1">
            <h1 className="text-3xl font-bold md:text-5xl">{movie.title}</h1>

            <p className="mt-3 text-zinc-400">
              {movie.release_date || "Release date unavailable"}
              {" · "}
              {movie.runtime ? `${movie.runtime} min` : "Runtime unavailable"}
            </p>

            <p className="mt-4 text-yellow-400">
              ★ {movie.vote_average?.toFixed(1) ?? "N/A"} / 10
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-violet-500/50 px-3 py-1 text-sm text-violet-300"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <h2 className="mt-8 text-xl font-semibold">Overview</h2>
            <p className="mt-3 leading-7 text-zinc-300">
              {movie.overview || "No overview available."}
            </p>

            <Link
              to="/"
              className="mt-8 inline-block rounded-lg bg-violet-600 px-5 py-3 font-medium hover:bg-violet-500"
            >
              ← Back to Movies
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}

export default MovieDetails;
