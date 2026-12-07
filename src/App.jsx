import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ShowDetails from "./pages/ShowDetails";
import Watchlist from "./pages/WatchList";

function App() {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const toggleWatchlist = (show) => {
    setWatchlist((prev) =>
      prev.some((item) => item.id === show.id)
        ? prev.filter((item) => item.id !== show.id)
        : [...prev, show],
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <nav className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur border-b border-slate-800 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link
              to="/"
              className="text-xl font-bold text-white tracking-tight"
            >
              MovieFinder
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link
                to="/"
                className="text-slate-300 hover:text-white transition"
              >
                Search
              </Link>
              <Link
                to="/watchlist"
                className="text-slate-300 hover:text-white transition"
              >
                Watchlist ({watchlist.length})
              </Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-6 py-8">
          <Routes>
            <Route
              path="/"
              element={
                <Home watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
              }
            />
            <Route
              path="/watchlist"
              element={
                <Watchlist
                  watchlist={watchlist}
                  toggleWatchlist={toggleWatchlist}
                />
              }
            />
            <Route
              path="/show/:id"
              element={
                <ShowDetails
                  watchlist={watchlist}
                  toggleWatchlist={toggleWatchlist}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
