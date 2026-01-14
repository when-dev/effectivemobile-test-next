'use client'

import { Header } from '@/components/layout/header/Header'
import { MovieDetails } from '@/components/movies/MovieDetails'
import { MovieGrid } from '@/components/movies/MovieGrid'
import { getAllMovies } from '@/lib/api'
import { filterMovies } from '@/lib/search'
import { Movie } from '@/lib/types'
import { useEffect, useMemo, useState } from 'react'

export default function Home() {
	const [query, setQuery] = useState('')
	const [allMovies, setAllMovies] = useState<Movie[]>([])
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<Error | null>(null)

	const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

	useEffect(() => {
		let mounted = true

		async function load() {
			setIsLoading(true)
			setError(null)

			try {
				const data = await getAllMovies()
				if (!mounted) return
				setAllMovies(data)
			} catch (e) {
				if (!mounted) return
				setError(e as Error)
				setAllMovies([])
			} finally {
				if (!mounted) return
				setIsLoading(false)
			}
		}

		load()

		return () => {
			mounted = false
		}
	}, [])

	const movies = useMemo(
		() => filterMovies(allMovies, query),
		[allMovies, query]
	)

	// useEffect(() => {
	//   console.log(`Query: ${query}`)
	// }, [query])

	return (
		<div className='min-h-screen bg-white'>
			<Header query={query} onQueryChange={setQuery} />

			<main className='mx-auto max-w-5xl px-4 py-6'>
				{isLoading && <p className='text-sm text-neutral-600'>Загрузка...</p>}

				{!isLoading && error && (
					<div className='rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700'>
						Ошибка: {error.message}
					</div>
				)}

				{!isLoading && !error && movies.length === 0 && (
					<p className='text-sm text-neutral-600'>Ничего не найдено.</p>
				)}

				{!isLoading && !error && movies.length > 0 && (
					<MovieGrid movies={movies} onMovieClick={setSelectedMovie} />
				)}

				<MovieDetails
					movie={selectedMovie}
					onClose={() => setSelectedMovie(null)}
				/>
			</main>
		</div>
	)
}
