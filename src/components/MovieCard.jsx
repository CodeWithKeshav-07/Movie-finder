import { Link } from "react-router-dom";

const MovieCard = ({ movie, isSaved, onToggleWatchlist }) => {
  const poster = movie.image?.medium;
  const year = movie.premiered?.slice(0, 4) || "N/A";
  const genre = movie.genres?.[0] || "Show";

  return (
    <>
      <div className="relative bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col hover:border-slate-600 transition group">
        {/* Watchlist / Favorite Icon Button */}
        <button
          type="button"
          onClick={() => onToggleWatchlist(movie)}
          aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
          className={`absolute top-2 right-2 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur transition cursor-pointer ${
            isSaved
              ? "bg-rose-600 text-white hover:bg-rose-500"
              : "bg-slate-950/70 text-slate-300 hover:bg-slate-900 hover:text-white"
          }`}
        >
          {isSaved ? "♥" : "♡"}
        </button>
        <Link
          to={`/show/${movie.id}`}
          className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col hover:border-slate-600 transition group"
        >
          <div className="hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 duration-200">
            <div className="bg-slate-950 h-64 flex items-center justify-center overflow-hidden">
              {poster ? (
                <img
                  src={poster}
                  alt={movie.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              ) : (
                <span className="text-xs text-slate-500">No Poster</span>
              )}
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <h2 className="text-sm font-semibold text-white line-clamp-2">
                {movie.name}
              </h2>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{genre}</span>
                <span>{year}</span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
};

export default MovieCard;
