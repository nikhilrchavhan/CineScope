import { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MovieDetails from "./pages/MovieDetails";
import { getWatchlist, saveWatchlist } from "./utils/watchlist";
import Watchlist from "./pages/Watchlist";

function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchlist, setWatchlist] = useState(getWatchlist);

  function toggleWatchlist(movie) {
    const alreadySaved = watchlist.some(
      (savedMovie) => savedMovie.id === movie.id,
    );

    const updatedWatchlist = alreadySaved
      ? watchlist.filter((savedMovie) => savedMovie.id !== movie.id)
      : [...watchlist, movie];

    setWatchlist(updatedWatchlist);
    saveWatchlist(updatedWatchlist);
  }

  useEffect(() => {
    async function getMovies() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular",
          {
            params: {
              api_key: import.meta.env.VITE_TMDB_API_KEY,
            },
          },
        );

        setMovies(response.data.results);
      } catch (err) {
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getMovies();
  }, []);

  async function handleSearch(event) {
    const value = event.target.value;
    setSearch(value);
    setLoading(true);

    try {
      setError("");

      const endpoint = value.trim()
        ? "https://api.themoviedb.org/3/search/movie"
        : "https://api.themoviedb.org/3/movie/popular";

      const response = await axios.get(endpoint, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          ...(value.trim() ? { query: value } : {}),
        },
      });

      setMovies(response.data.results);
    } catch (err) {
      setError("Movie search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between gap-4 border-b border-zinc-800 px-6 py-5 md:px-12">
        <Link to="/" className="text-2xl font-bold text-violet-400">
          CineScope.
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/watchlist"
            className="rounded-lg border border-violet-500 px-3 py-2 text-sm font-medium text-violet-300 transition hover:bg-violet-600 hover:text-white"
          >
            ♡ My Watchlist ({watchlist.length})
          </Link>

          <a
            href="#movies"
            className="hidden text-sm text-zinc-300 transition hover:text-violet-400 sm:block"
          >
            Explore Movies
          </a>
        </div>
      </nav>

      {/* Hero section */}
      <header className="px-6 py-16 text-center md:py-24">
        <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-violet-400">
          Your movie universe
        </p>

        <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
          Find your next
          <span className="text-violet-400"> favourite movie.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-zinc-400">
          Discover movies, explore stories, and build your personal watchlist.
        </p>

        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search movies..."
          className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
        />
      </header>

      {/* Movies section */}
      <main id="movies" className="px-6 pb-16 md:px-12">
        <h3 className="mb-6 text-2xl font-bold">
          {search ? "Search Results" : "Popular Movies"}
        </h3>

        {loading && (
          <p className="py-12 text-center text-zinc-400">Loading movies...</p>
        )}

        {!loading && error && (
          <p className="py-12 text-center text-red-400">{error}</p>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className="py-12 text-center text-zinc-400">
            No movies found. Try another title.
          </p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {movies.map((movie) => {
              const isSaved = watchlist.some(
                (savedMovie) => savedMovie.id === movie.id,
              );

              return (
                <article
                  key={movie.id}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-zinc-900 transition duration-300 hover:-translate-y-1 hover:border-purple-500/60 hover:shadow-xl hover:shadow-purple-950/30"
                >
                  <Link to={`/movie/${movie.id}`} className="block">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex aspect-[2/3] items-center justify-center text-zinc-500">
                        No poster available
                      </div>
                    )}
                  </Link>

                  <div className="p-4">
                    <Link to={`/movie/${movie.id}`}>
                      <h4 className="truncate font-semibold transition hover:text-violet-400">
                        {movie.title}
                      </h4>
                    </Link>

                    <div className="mt-2 flex items-center justify-between gap-2 text-sm text-zinc-400">
                      <span>
                        {movie.release_date?.slice(0, 4) || "Year unknown"}
                      </span>

                      <span className="text-yellow-400">
                        ★ {movie.vote_average?.toFixed(1) ?? "N/A"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleWatchlist(movie)}
                      className={`mt-4 w-full rounded-lg px-3 py-2.5 text-sm font-semibold transition duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                        isSaved
                          ? "border border-violet-500 bg-violet-500/10 text-violet-300 hover:bg-red-500/10 hover:text-red-300"
                          : "bg-violet-600 text-white hover:bg-violet-500"
                      }`}
                    >
                      {isSaved
                        ? "♥ Remove from Watchlist"
                        : "♡ Add to Watchlist"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-6 text-center text-sm text-zinc-500">
        CineScope © {new Date().getFullYear()} · Discover your next favourite
        movie.
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/watchlist" element={<Watchlist />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
