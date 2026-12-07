import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";

const Watchlist = ({ watchlist, toggleWatchlist }) => {
  if (watchlist.length === 0) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-slate-400">Your watchlist is empty.</p>
        <Link
          to="/"
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition"
        >
          Browse Shows
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">
        My Watchlist ({watchlist.length})
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {watchlist.map((show) => (
          <MovieCard
            key={show.id}
            movie={show}
            isSaved={true}
            onToggleWatchlist={toggleWatchlist}
          />
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
