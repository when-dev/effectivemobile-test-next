import { Movie } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

if (!API_URL) {
	throw new Error('API URL not found')
}

export async function getAllMovies(): Promise<Movie[]> {
  const res = await fetch(`${API_URL}/movies`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch movies (${res.status})`);
  return res.json();
}