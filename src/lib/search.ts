import { Movie } from "./types";

export function filterMovies(movies: Movie[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return movies;

  return movies.filter((m) => m.title.toLowerCase().includes(q));
}
