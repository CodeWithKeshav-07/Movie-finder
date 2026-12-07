import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";

const ShowDetails = ({ watchlist, toggleWatchlist }) => {
  const { id } = useParams();
  const {
    data: show,
    isLoading,
    error,
  } = useFetch(`https://api.tvmaze.com/shows/${id}`);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-10 h-10 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="text-slate-400 text-sm">Loading show details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg p-4">
        {error}
      </p>
    );
  }

  if (!show) return null;

  const isSaved = watchlist.some((item) => item.id === show.id);
  const trailerUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${show.name} official trailer`,
  )}`;
  const cleanSummary =
    show.summary?.replace(/<[^>]*>/g, "") || "No summary available.";

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-block text-sm text-slate-400 hover:text-white transition"
      >
        ← Back to Search
      </Link>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-72 shrink-0 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
          {show.image?.original ? (
            <img
              src={show.image.original}
              alt={show.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm text-slate-500 py-24">No Poster</span>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-bold text-white">{show.name}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white transition"
              >
                ▶ Watch Trailer
              </a>
              <button
                onClick={() => toggleWatchlist(show)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  isSaved
                    ? "bg-rose-600 hover:bg-rose-500 text-white"
                    : "bg-blue-600 hover:bg-blue-500 text-white"
                }`}
              >
                {isSaved ? "Remove from Watchlist" : "+ Add to Watchlist"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            {show.premiered && (
              <span className="bg-slate-800 px-3 py-1 rounded-full">
                {show.premiered.slice(0, 4)}
              </span>
            )}
            {show.rating?.average && (
              <span className="bg-slate-800 px-3 py-1 rounded-full text-amber-400">
                ★ {show.rating.average}
              </span>
            )}
            {show.genres?.map((genre) => (
              <span
                key={genre}
                className="bg-slate-800 px-3 py-1 rounded-full text-slate-300"
              >
                {genre}
              </span>
            ))}
          </div>

          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            {cleanSummary}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShowDetails;
