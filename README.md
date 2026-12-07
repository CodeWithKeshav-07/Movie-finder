# MovieFinder

A TV show discovery web app built with **React**, **Tailwind CSS**, and the **TVMaze API**.

**Live Demo:** [https://movie-finder-five-ivory.vercel.app](https://movie-finder-five-ivory.vercel.app)

## Features
- **Top-Rated Feed & Debounced Search:** Browse top-rated shows on load or search live with optimized API requests (`useDebounce` + `useFetch` with `AbortController`).
- **Show Details & Trailers:** View full show summaries, ratings, genres, and open official YouTube trailers.
- **Persistent Watchlist:** Save and remove shows from any card or details page, synced with `localStorage`.

## Tech Stack
- React (Vite)
- React Router
- Tailwind CSS
- TVMaze API
