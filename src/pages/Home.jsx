import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useFetch } from "../hooks/useFetch";
import MovieCard from "../components/MovieCard";

const Home = ({ watchlist, toggleWatchlist }) => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 500);
  const isSearching = Boolean(debouncedQuery.trim());

  const url = isSearching
    ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(
        debouncedQuery.trim(),
      )}`
    : "https://api.tvmaze.com/shows?page=0";

  const { data: showData, isLoading, error } = useFetch(url);

  const shows = Array.isArray(showData)
    ? showData
        .map((item) => item.show || item)
        .sort((a, b) =>
          isSearching ? 0 : (b.rating?.average || 0) - (a.rating?.average || 0),
        )
        .slice(0, 50)
    : [];

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="max-w-xl mx-auto">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a TV show (e.g., Stranger Things, Breaking Bad)..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Section Heading */}
      {!isLoading && !error && shows.length > 0 && (
        <h2 className="text-xl font-bold text-white">
          {isSearching ? `Results for "${debouncedQuery}"` : "Top Rated Shows"}
        </h2>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-10 h-10 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm">
            {isSearching ? "Searching shows..." : "Loading top shows..."}
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg p-4">
          {error}
        </p>
      )}

      {/* No Results */}
      {!isLoading && !error && isSearching && shows.length === 0 && (
        <p className="text-center text-slate-400 py-16">
          No shows found for "{debouncedQuery}".
        </p>
      )}

      {/* Results / Trending Grid */}
      {!isLoading && !error && shows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {shows.map((show) => (
            <MovieCard
              key={show.id}
              movie={show}
              isSaved={watchlist.some((saved) => saved.id === show.id)}
              onToggleWatchlist={toggleWatchlist}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
