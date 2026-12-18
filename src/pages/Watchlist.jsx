import { useState } from "react";
import { Link } from "react-router-dom";
import { getWatchlist, saveWatchlist } from "../utils/watchlist";

function Watchlist() {
  const [movies, setMovies] = useState(getWatchlist);

  function removeMovie(id) {
    const updatedMovies = movies.filter((movie) => movie.id !== id);

    setMovies(updatedMovies);
    saveWatchlist(updatedMovies);
  }

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-8 text-white md:px-12">
      <nav className="mb-10 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-violet-400">
          CineScope.
        </Link>

        <Link to="/" className="text-zinc-300 hover:text-white">
          ← Browse Movies
        </Link>
      </nav>

      <h1 className="mb-2 text-3xl font-bold">My Watchlist</h1>

      <p className="mb-8 text-zinc-400">
        Your favorite movies, all in one place.
      </p>

      {movies.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 p-10 text-center">
          <p className="text-xl font-semibold">Your watchlist is empty</p>

          <p className="mt-2 text-zinc-400">
            Browse movies and add your favorites!
          </p>

          <Link
            to="/"
            className="mt-5 inline-block rounded-lg bg-violet-600 px-5 py-3 hover:bg-violet-500"
          >
            Explore Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <article
              key={movie.id}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
            >
              <Link to={`/movie/${movie.id}`}>
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full object-cover transition hover:opacity-80"
                  />
                ) : (
                  <div className="flex aspect-[2/3] items-center justify-center text-zinc-500">
                    No poster
                  </div>
                )}

                <div className="p-3">
                  <h2 className="font-semibold">{movie.title}</h2>

                  <p className="mt-2 text-sm text-yellow-400">
                    ★ {movie.vote_average?.toFixed(1) ?? "N/A"}
                  </p>
                </div>
              </Link>

              <div className="px-3 pb-3">
                <button
                  onClick={() => removeMovie(movie.id)}
                  className="w-full rounded-lg bg-red-600/20 px-3 py-2 text-sm text-red-300 hover:bg-red-600/40"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
